import { hydrateRoot } from 'react-dom/client';
import './styles/fonts.js';
import './styles/site.css';
import HomePage from './pages/HomePage.jsx';

hydrateRoot(document.getElementById('root'), <HomePage />);
