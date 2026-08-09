/**
 * Service worker mínimo de ISA — v1.
 *
 * Objetivo único: que la ruta de crisis funcione sin red (blueprint,
 * pantalla 33: «Funciona offline con recursos esenciales cacheados»).
 * Estrategia: red primero para navegar; si no hay red, servir la copia
 * cacheada, y como último recurso la pantalla de crisis.
 *
 * ⚠️ Antes de cualquier piloto este SW pasa por revisión (chequeo de
 * vigencia del directorio en runtime, versionado de despliegue).
 */
const VERSION = 'isa-v1';
const PRECACHE = [
  '/',
  '/crisis',
  '/crisis/cerca',
  '/crisis/sin-llamar',
  '/manifest.webmanifest',
  '/icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navegación: red primero; sin red → copia cacheada → pantalla de crisis.
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((respuesta) => {
          const copia = respuesta.clone();
          caches.open(VERSION).then((cache) => cache.put(url.pathname, copia));
          return respuesta;
        })
        .catch(() =>
          caches
            .match(url.pathname)
            .then((cacheada) => cacheada ?? caches.match('/crisis'))
            .then((r) => r ?? Response.error()),
        ),
    );
    return;
  }

  // Estáticos (JS/CSS con hash y precache): caché primero, luego red.
  if (url.pathname.startsWith('/_next/static/') || PRECACHE.includes(url.pathname)) {
    event.respondWith(
      caches.match(event.request).then(
        (cacheada) =>
          cacheada ??
          fetch(event.request).then((respuesta) => {
            const copia = respuesta.clone();
            caches.open(VERSION).then((cache) => cache.put(event.request, copia));
            return respuesta;
          }),
      ),
    );
  }
});
