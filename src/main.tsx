import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initTrackingIfConsented} from './utils/tracking.ts';

initTrackingIfConsented(false);

createRoot(document.getElementById('root')!).render(<App />);
