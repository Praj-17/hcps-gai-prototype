import { BrowserRouter, useRoutes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { appRoutes } from './routes';
import './styles/tokens.css';
import './styles/global.css';
import './styles/a11y.css';

function AppRoutes() {
  return useRoutes(appRoutes);
}

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppStateProvider>
  );
}
