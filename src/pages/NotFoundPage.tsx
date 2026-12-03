import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';

export const NotFoundPage: React.FC = () => (
  <main className="pb-20 min-h-screen bg-[#FDFBF7]">
    <PageHeader
      eyebrow="Error 404"
      title="Página no encontrada"
      text="La dirección no existe o cambió. Puedes volver al inicio o ver nuestros masajes."
    />
    <div className="flex justify-center gap-8 px-4 py-16 text-sm font-semibold underline">
      <Link to="/">Ir al inicio</Link>
      <Link to="/servicios">Ver masajes</Link>
    </div>
  </main>
);
