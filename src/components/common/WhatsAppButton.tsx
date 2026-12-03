import React from 'react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Botón fijo de WhatsApp. Queda debajo del menú y de las ventanas (z-40). */
export const WhatsAppButton: React.FC = () => (
  <a
    href={buildWhatsAppUrl()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escribir a ESSENYA por WhatsApp"
    data-track="contacto_whatsapp"
    data-track-label="boton flotante"
    className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#0B7A43] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B7A43]"
  >
    <WhatsAppIcon className="h-7 w-7" />
  </a>
);
