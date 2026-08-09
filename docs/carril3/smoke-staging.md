# Smoke staging (issue #9)

Probar en un celular real contra la URL de staging (README → Staging).

1. Abrir la URL en Chrome/Safari; comprobar `manifest.webmanifest` (Añadir a pantalla de inicio).
2. Confirmar que el service worker registra (DevTools → Application → Service Workers, o en móvil: instalar y abrir offline).
3. Con red: navegar Home → `/crisis` → `/crisis/cerca` → `/crisis/sin-llamar`.
4. Activar modo avión; reabrir la app instalada; las rutas de crisis deben seguir respondiendo (precache A1).
5. Anotar fecha y dispositivo en el PR o comentario de #9.

La validación con auth/consentimientos Supabase se completa cuando #7+#8 estén en `main`.
