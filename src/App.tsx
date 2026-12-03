import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BookingModal } from './components/modals/BookingModal';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { SeoHead } from './components/common/SeoHead';
import { RouteTracker } from './components/common/RouteTracker';
import { abrirReserva } from './utils/booking';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CoveragePage } from './pages/CoveragePage';
import { AboutPage } from './pages/AboutPage';
import { GiftCardsPage } from './pages/GiftCardsPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminPortalPage } from './pages/AdminPortalPage';

// Scroll to top helper on navigation
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
}

/** Contenido sin router: el navegador usa BrowserRouter y la compilación usa StaticRouter. */
export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <SeoHead />
      <RouteTracker />
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E2923] font-sans antialiased">
        <Navbar onOpenBookingModal={() => abrirReserva()} />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/cobertura" element={<CoveragePage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/regalos" element={<GiftCardsPage />} />
            <Route path="/preguntas" element={<FAQPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>

        <Footer />

        <WhatsAppButton />

        {/* Único modal de reserva del sitio: lo abre cualquier botón "Reservar" */}
        <BookingModal />
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
