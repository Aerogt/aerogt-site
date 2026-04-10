import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import PrecisionMachiningPage from './pages/PrecisionMachiningPage.tsx';
import AviationToolingPage from './pages/AviationToolingPage.tsx';
import GSEPage from './pages/GSEPage.tsx';
import MaintenancePage from './pages/MaintenancePage.tsx';
import ATA100Page from './pages/ATA100Page.tsx';
import ScrollToTop from './components/ScrollToTop.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/machining" element={<PrecisionMachiningPage />} />
        <Route path="/tooling" element={<AviationToolingPage />} />
        <Route path="/gse" element={<GSEPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/ata100" element={<ATA100Page />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
