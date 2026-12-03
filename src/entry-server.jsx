import { renderToString } from 'react-dom/server';
import HomePage from './pages/HomePage.jsx';
import ModsPage from './pages/ModsPage.jsx';

export function render(page) {
  return renderToString(page === 'mods' ? <ModsPage /> : <HomePage />);
}
