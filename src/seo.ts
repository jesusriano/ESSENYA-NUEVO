/** SEO de cada página. Una sola fuente para el navegador y para el HTML que se genera al compilar. */
import { FAQS, MASSAGE_SERVICES, COVERAGE_ZONES, WHATSAPP_NUMBER } from './constants/data';

export const SITE_URL = 'https://www.essenyamexico.com';

export interface PageSeo {
  title: string;
  description: string;
  /** false = no debe aparecer en buscadores. */
  index: boolean;
}

export const PAGES: Record<string, PageSeo> = {
  '/': {
    title: 'Masajes a Domicilio en CDMX | ESSENYA Spa de Lujo',
    description: 'Masajes profesionales a domicilio en CDMX: relajante, descontracturante, piedras volcánicas y más. Llevamos camilla, toallas y aceites. Reserva en línea.',
    index: true,
  },
  '/servicios': {
    title: 'Masajes a Domicilio: Tipos y Precios en CDMX | ESSENYA',
    description: 'Conoce nuestros masajes a domicilio en CDMX y sus precios: sueco, relajante, descontracturante, prenatal, deportivo, tailandés, en pareja y más.',
    index: true,
  },
  '/cobertura': {
    title: 'Masajes a Domicilio en Polanco, Lomas y Santa Fe | ESSENYA',
    description: 'Zonas donde damos masajes a domicilio: Polanco, Lomas, Condesa, Roma, Santa Fe, Interlomas, Coyoacán, San Ángel, Pedregal y Atizapán.',
    index: true,
  },
  '/nosotros': {
    title: 'Nosotros: Spa a Domicilio en CDMX | ESSENYA',
    description: 'Conoce ESSENYA: nuestra filosofía, nuestras terapeutas y cómo llevamos la experiencia de un spa a tu casa en la Ciudad de México.',
    index: true,
  },
  '/regalos': {
    title: 'Tarjetas de Regalo de Masaje en CDMX | ESSENYA',
    description: 'Regala un masaje a domicilio en la Ciudad de México. Tarjetas de regalo ESSENYA válidas durante 12 meses para cualquier masaje.',
    index: true,
  },
  '/preguntas': {
    title: 'Preguntas Frecuentes sobre Masajes a Domicilio | ESSENYA',
    description: 'Resuelve tus dudas sobre el masaje a domicilio: qué preparar, con cuánto tiempo reservar, formas de pago, cancelaciones y seguridad.',
    index: true,
  },
  '/contacto': {
    title: 'Contacto y Reservas de Masajes en CDMX | ESSENYA',
    description: 'Contacta a ESSENYA para reservar un masaje a domicilio en CDMX, resolver dudas o pedir servicio para grupos y eventos corporativos.',
    index: true,
  },
  '/admin': { title: 'Administración | ESSENYA', description: '', index: false },
};

export const NOT_FOUND: PageSeo = { title: 'Página no encontrada | ESSENYA', description: '', index: false };

export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
export const getSeo = (path: string): PageSeo => PAGES[normalizePath(path)] ?? NOT_FOUND;
export const canonicalOf = (path: string) => SITE_URL + (normalizePath(path) === '/' ? '/' : normalizePath(path));

/** Datos estructurados (schema.org). Solo hechos que el sitio ya muestra. */
export function getJsonLd(path: string): object[] {
  const p = normalizePath(path);
  if (!getSeo(p).index) return [];
  const out: object[] = [];
  if (p === '/') {
    out.push(
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'ESSENYA', url: `${SITE_URL}/`, inLanguage: 'es-MX' },
      {
        '@context': 'https://schema.org',
        '@type': 'HealthAndBeautyBusiness',
        '@id': `${SITE_URL}/#negocio`,
        name: 'ESSENYA',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-image.jpg`,
        description: PAGES['/'].description,
        telephone: `+${WHATSAPP_NUMBER}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Ciudad de México', addressCountry: 'MX' },
        areaServed: COVERAGE_ZONES.map((z) => ({ '@type': 'Place', name: z.name })),
        makesOffer: MASSAGE_SERVICES.map((s) => ({
          '@type': 'Offer',
          priceCurrency: 'MXN',
          price: Math.min(...s.prices.map((x) => x.priceMXN)),
          itemOffered: { '@type': 'Service', name: `${s.title} a domicilio`, description: s.shortDescription },
        })),
        potentialAction: { '@type': 'ReserveAction', target: 'https://www.essenya.app/cliente' },
      },
    );
  } else {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: getSeo(p).title.split(' | ')[0], item: canonicalOf(p) },
      ],
    });
  }
  if (p === '/preguntas') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return out;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Etiquetas <head> de una página, marcadas con data-seo para poder cambiarlas al navegar. */
export function renderHead(path: string): string {
  const seo = getSeo(path);
  const title = `<title>${esc(seo.title)}</title>`;
  if (!seo.index) return `${title}\n    <meta data-seo name="robots" content="noindex" />`;
  const url = canonicalOf(path);
  return [
    title,
    `<meta data-seo name="description" content="${esc(seo.description)}" />`,
    '<meta data-seo name="robots" content="index, follow, max-image-preview:large" />',
    `<link data-seo rel="canonical" href="${url}" />`,
    '<meta data-seo property="og:type" content="website" />',
    '<meta data-seo property="og:site_name" content="ESSENYA" />',
    '<meta data-seo property="og:locale" content="es_MX" />',
    `<meta data-seo property="og:url" content="${url}" />`,
    `<meta data-seo property="og:title" content="${esc(seo.title)}" />`,
    `<meta data-seo property="og:description" content="${esc(seo.description)}" />`,
    `<meta data-seo property="og:image" content="${SITE_URL}/og-image.jpg" />`,
    '<meta data-seo name="twitter:card" content="summary_large_image" />',
    ...getJsonLd(path).map(
      (d) => `<script data-seo type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`,
    ),
  ].join('\n    ');
}

/** Actualiza el <head> al navegar dentro del sitio. */
export function applyHead(path: string): void {
  const tpl = document.createElement('template');
  tpl.innerHTML = renderHead(path);
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  document.title = getSeo(path).title;
  document.head.append(...Array.from(tpl.content.querySelectorAll('[data-seo]')));
}
