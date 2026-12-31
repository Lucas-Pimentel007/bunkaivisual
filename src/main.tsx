import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initCheckoutParamForwarding } from './utils/utm';

initCheckoutParamForwarding();

createRoot(document.getElementById('root')!).render(<App />);
