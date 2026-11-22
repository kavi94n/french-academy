// Garde-fou : aucun processus de build ou de test ne doit ouvrir `.env.local` (configuration de
// production, hors du périmètre French Academy TEST). Importé en premier par vite.config.js : il
// protège donc Vite (dev, build, preview), Vitest, Playwright (serveur Vite) et les scripts qui
// démarrent Vite.
//
// Toute tentative de lecture, d'ouverture, de copie ou d'inspection d'un fichier nommé `.env.local`
// est interceptée AVANT d'atteindre le système de fichiers : elle échoue comme si le fichier
// n'existait pas (ENOENT) et elle est consignée dans `blockedEnvLocalAccesses`.
import fs from 'node:fs';
import { syncBuiltinESMExports } from 'node:module';
import process from 'node:process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FORBIDDEN = '.env.local';
const FLAG = Symbol.for('french-academy.env-local-guard');
export const blockedEnvLocalAccesses = globalThis[FLAG]?.blocked ?? [];

function targetName(target) {
  if (target == null || typeof target === 'number') return null; // descripteur déjà ouvert
  try {
    const text = target instanceof URL ? fileURLToPath(target) : String(target);
    return path.basename(text);
  } catch {
    return null;
  }
}

function denied(target) {
  blockedEnvLocalAccesses.push(String(target));
  const error = new Error(`Accès à ${FORBIDDEN} refusé par le garde-fou French Academy (projet TEST uniquement).`);
  error.code = 'ENOENT';
  return error;
}

// Le remplaçant garde les propriétés de l'original (ex. fs.realpathSync.native, utilisé par Vite),
// elles-mêmes protégées si ce sont des fonctions.
function keepProperties(guarded, original, wrap) {
  for (const key of Object.keys(original)) {
    guarded[key] = typeof original[key] === 'function' ? wrap(original[key]) : original[key];
  }
  return guarded;
}

function isForbidden(...targets) {
  return targets.some((target) => targetName(target) === FORBIDDEN);
}

if (!globalThis[FLAG]) {
  globalThis[FLAG] = { blocked: blockedEnvLocalAccesses };

  const syncThrowing = ['readFileSync', 'openSync', 'statSync', 'lstatSync', 'accessSync', 'realpathSync', 'createReadStream', 'readlinkSync'];
  for (const name of syncThrowing) {
    const original = fs[name];
    if (typeof original !== 'function') continue;
    const wrapSync = (fn) => function guardedNative(target, ...rest) {
      if (isForbidden(target)) throw denied(target);
      return fn.call(this, target, ...rest);
    };
    fs[name] = keepProperties(function guarded(target, ...rest) {
      if (isForbidden(target)) {
        // statSync(path, { throwIfNoEntry: false }) doit renvoyer undefined, comme pour un fichier absent.
        if ((name === 'statSync' || name === 'lstatSync') && rest[0]?.throwIfNoEntry === false) {
          blockedEnvLocalAccesses.push(String(target));
          return undefined;
        }
        throw denied(target);
      }
      return original.call(this, target, ...rest);
    }, original, wrapSync);
  }

  for (const name of ['copyFileSync', 'cpSync']) {
    const original = fs[name];
    fs[name] = function guarded(source, destination, ...rest) {
      if (isForbidden(source, destination)) throw denied(source);
      return original.call(this, source, destination, ...rest);
    };
  }

  const originalExists = fs.existsSync;
  fs.existsSync = function guarded(target) {
    if (isForbidden(target)) {
      blockedEnvLocalAccesses.push(String(target));
      return false;
    }
    return originalExists.call(this, target);
  };

  for (const name of ['readFile', 'open', 'stat', 'lstat', 'access', 'realpath']) {
    const original = fs[name];
    const wrapAsync = (fn) => function guardedNative(target, ...rest) {
      if (isForbidden(target)) {
        const callback = rest.findLast((arg) => typeof arg === 'function');
        const error = denied(target);
        if (callback) return process.nextTick(() => callback(error));
        throw error;
      }
      return fn.call(this, target, ...rest);
    };
    fs[name] = keepProperties(function guarded(target, ...rest) {
      if (isForbidden(target)) {
        const callback = rest.findLast((arg) => typeof arg === 'function');
        const error = denied(target);
        if (callback) return process.nextTick(() => callback(error));
        throw error;
      }
      return original.call(this, target, ...rest);
    }, original, wrapAsync);
  }

  for (const name of ['readFile', 'open', 'stat', 'lstat', 'access', 'realpath', 'copyFile', 'cp']) {
    const original = fs.promises[name];
    if (typeof original !== 'function') continue;
    fs.promises[name] = function guarded(target, ...rest) {
      if (isForbidden(target, rest[0])) return Promise.reject(denied(target));
      return original.call(this, target, ...rest);
    };
  }

  syncBuiltinESMExports(); // les imports nommés (import { readFileSync } from 'node:fs') suivent aussi
}
