import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { preloadFrenchAudio } from './lib/speech';

import './index.css';
import App from './App.jsx';

// Liste des phrases françaises enregistrées (voix neuronale) : chargée une fois, en arrière-plan.
preloadFrenchAudio();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
