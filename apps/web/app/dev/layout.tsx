import { notFound } from 'next/navigation';

/**
 * Gate de las herramientas internas (/dev/*).
 *
 * Staging es una URL pública: sin esto, cualquiera llega al banco de reglas
 * con lenguaje clínico y avisos de «BORRADOR SIN FIRMA CLÍNICA». En builds
 * de producción se apagan salvo PERMITIR_DEV_CHAT=1 — la misma variable que
 * ya gobierna /api/dev-chat, para que página y ruta se enciendan juntas.
 */
export const metadata = { robots: { index: false, follow: false } };

export default function DevLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === 'production' && process.env.PERMITIR_DEV_CHAT !== '1') {
    notFound();
  }
  return <>{children}</>;
}
