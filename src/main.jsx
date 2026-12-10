import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/style.css';
import './styles/colors.css';

const root = document.getElementById('root');
// O HTML já vem pré-renderizado no build (carrega rápido e o Google lê o conteúdo).
// hydrateRoot "liga" o React nesse HTML; se estiver vazio (modo de desenvolvimento), renderiza do zero.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
