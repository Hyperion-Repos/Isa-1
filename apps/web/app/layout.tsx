import type { Metadata, Viewport } from 'next';
import RegistrarSW from '../components/registrar-sw';
import './globals.css';

export const metadata: Metadata = {
  title: 'ISA',
  description: 'Un espacio para volver a ti y pedir apoyo cuando lo necesites.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#4A2545',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <RegistrarSW />
        {children}
      </body>
    </html>
  );
}
