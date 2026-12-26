import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource/nunito/latin-400.css';
import '@fontsource/nunito/latin-600.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/latin-800.css';
import { Aplicacion, LimiteErrores } from './app/Aplicacion';
import { Proveedor } from './app/Contexto';
import './estilos/global.css';
import './estilos/paginas.css';
import './estilos/juegos.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LimiteErrores>
      <Proveedor>
        <HashRouter>
          <Aplicacion />
        </HashRouter>
      </Proveedor>
    </LimiteErrores>
  </React.StrictMode>,
);
