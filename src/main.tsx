import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../docs/02_Identidad/assets/tokens.css';
import './styles/fonts.css';
import './styles/app.css';
import { App } from './app/App';
import { ProjectService } from './application/ProjectService';
import { isTauriRuntime, tauriSqlClient } from './infrastructure/tauri/tauriSqlClient';
import { TauriProjectStore } from './infrastructure/tauri/TauriProjectStore';

const service = isTauriRuntime()
  ? new ProjectService({ store: new TauriProjectStore(), sql: tauriSqlClient })
  : null;

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('No se encontró el contenedor #root');
}

createRoot(rootElement).render(
  <StrictMode>
    <App service={service} />
  </StrictMode>,
);
