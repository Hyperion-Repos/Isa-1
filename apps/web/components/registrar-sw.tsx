'use client';

import { useEffect } from 'react';

/**
 * Registra el service worker que deja la ruta de crisis disponible offline.
 * Solo en producción: en desarrollo el SW cachea páginas viejas y confunde.
 */
export default function RegistrarSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Sin SW la app sigue funcionando online; el fallo no debe romper nada.
    });
  }, []);
  return null;
}
