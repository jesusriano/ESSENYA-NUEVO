import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { applyHead } from '../../seo';

/** Mantiene título, canonical y demás etiquetas al día. Va antes de RouteTracker para medir el título correcto. */
export function SeoHead() {
  const { pathname } = useLocation();
  useEffect(() => applyHead(pathname), [pathname]);
  return null;
}
