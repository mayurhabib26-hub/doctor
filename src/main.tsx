import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { DoctorPhotoProvider } from './context/DoctorPhotoContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DoctorPhotoProvider>
      <App />
    </DoctorPhotoProvider>
  </StrictMode>,
);
