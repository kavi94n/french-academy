# Notebooks Google Colab — bancs d'essai de la voix (French Academy)

Ces notebooks **mesurent** des modèles sur GPU. Ils ne font pas partie du site.

- Le site ne les appelle jamais.
- Ils ne contiennent aucune clé.
- Ils ne tournent jamais comme serveur.

Le plan complet est dans le document du projet « audit-colab-voix ».

| Notebook | Question | GPU | Unités de calcul (estimation) |
|---|---|---|---|
| `E1_reconnaissance_vocale.ipynb` | faster-whisper comprend-il mieux les apprenants que Chrome ? En combien de temps ? Invente-t-il du texte sur un silence ? | L4 | ~10 |
| `E2_voix_francaise.ipynb` | Kokoro / Piper (voix FR libres) face à Denise : écoute à l'aveugle, vitesse sur GPU et sur CPU | T4 + CPU | ~7 |
| `E3_indicf5_tamoul.ipynb` | IndicF5 face à Pallavi (**recherche seulement** : licence non commerciale) | L4 | ~9 |
| `E4_prononciation.ipynb` | Repérer les sons difficiles (u/ou, é/è, nasales, r) avec un modèle de phonèmes | L4 | ~17 |

Total : environ 45 unités de calcul, plus une réserve pour les coupures. Il en reste plus de 100 sur les 200 du mois. Les taux varient : regardez le compteur dans Colab (Ressources).

## Utilisation
1. Dans Colab : **Fichier > Importer un notebook**, puis choisissez le fichier `.ipynb` dans ce dossier.
2. **Exécution > Modifier le type d'exécution** : prenez le GPU indiqué en haut du notebook. Ne prenez jamais un A100 par défaut.
3. Mettez vos fichiers dans Google Drive, sous `MyDrive/FrenchAcademy-Colab/donnees/…`. Le notebook indique quoi mettre.
4. Lancez les cellules dans l'ordre.
   - Si la session est coupée, relancez tout : ce qui est déjà fait est sauté, car les résultats sont sur Drive.
   - La **dernière cellule arrête le GPU**.
5. Envoyez-moi seulement les fichiers CSV du dossier `resultats/`. N'envoyez ni les fichiers audio, ni les clés.

## Règles
- **Jamais d'enregistrement d'élève réel.** Utilisez seulement votre voix et celle de volontaires qui ont donné leur accord écrit.
- Aucune clé Anthropic, Azure ou Supabase dans Colab.
- Le jeton Hugging Face (E3) se tape dans la fenêtre de connexion de Colab. Il ne se colle jamais dans une discussion.
- Rien n'est intégré au site sans résultats mesurés **et** votre accord sur le coût.

## Régénérer les notebooks
`python colab/build_notebooks.py` : les notebooks sont produits par ce script, à modifier en premier.
