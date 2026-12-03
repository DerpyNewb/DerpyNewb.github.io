import { hydrateRoot } from 'react-dom/client';
import './styles/fonts.js';
import ModsPage from './pages/ModsPage.jsx';

hydrateRoot(document.getElementById('root'), <ModsPage />);
