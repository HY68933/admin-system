// src/App.tsx
import { BrowserRouter } from 'react-router-dom';
import RoutesConfig from './routes';
import { LayoutProvider } from './context/LayoutContext';

function App() {
  return (
    <LayoutProvider>
      <BrowserRouter>
        <RoutesConfig />
      </BrowserRouter>
    </LayoutProvider>
  );
}

export default App;