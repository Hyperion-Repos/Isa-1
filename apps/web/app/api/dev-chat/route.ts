import { NextResponse } from 'next/server';
import { ProveedorDeepSeek, ProveedorFalso, type ProveedorIA } from '@isa/ai-gateway';
import {
  conversar,
  crearSesion,
  EmisorConsola,
  type SesionChat,
} from '@isa/chat-pipeline';

/**
 * Ruta del banco de pruebas /dev/chat (issue #15).
 *
 * - La clave de DeepSeek es server-only: el navegador habla con esta ruta,
 *   jamás con el proveedor.
 * - La sesión (y por tanto la banda) vive en el SERVIDOR: el cliente no
 *   puede bajarla ni falsificarla.
 * - Este borde declara `sintetico: true` (ADR-0004): el banco es una
 *   herramienta interna con regla escrita de solo-sintético (ver banner de
 *   la página). Ningún otro llamador puede heredar esta declaración.
 * - En builds de producción la ruta está apagada salvo PERMITIR_DEV_CHAT=1
 *   (el repo es público y staging tendrá URL pública).
 */

const sesiones = new Map<string, SesionChat>();
const MAX_SESIONES = 200;

const falso = new ProveedorFalso();
// Timeout alineado con el del pipeline (8 s), como pide el README del pipeline.
// Modelo configurable por env; default del adaptador: deepseek-v4-flash.
const deepseek = new ProveedorDeepSeek({
  timeoutMs: 8_000,
  modelo: process.env.DEEPSEEK_MODEL,
});

const PROVEEDORES: Record<string, ProveedorIA> = {
  falso,
  deepseek,
};

interface BodyDevChat {
  sesionId: string;
  mensaje: string;
  proveedor: 'falso' | 'deepseek';
}

function validar(body: unknown): BodyDevChat | null {
  if (typeof body !== 'object' || body === null) return null;
  const b = body as Record<string, unknown>;
  if (typeof b.sesionId !== 'string' || b.sesionId.length === 0 || b.sesionId.length > 100) {
    return null;
  }
  if (typeof b.mensaje !== 'string' || b.mensaje.trim() === '' || b.mensaje.length > 2000) {
    return null;
  }
  if (b.proveedor !== 'falso' && b.proveedor !== 'deepseek') return null;
  return { sesionId: b.sesionId, mensaje: b.mensaje, proveedor: b.proveedor };
}

export async function POST(req: Request): Promise<NextResponse> {
  if (process.env.NODE_ENV === 'production' && process.env.PERMITIR_DEV_CHAT !== '1') {
    return NextResponse.json({ error: 'no_disponible' }, { status: 404 });
  }

  let bodyCrudo: unknown;
  try {
    bodyCrudo = await req.json();
  } catch {
    return NextResponse.json({ error: 'body_invalido' }, { status: 400 });
  }
  const body = validar(bodyCrudo);
  if (body === null) {
    return NextResponse.json({ error: 'body_invalido' }, { status: 400 });
  }

  // Herramienta de desarrollo: si el mapa crece demasiado, se vacía.
  if (sesiones.size > MAX_SESIONES) sesiones.clear();

  let sesion = sesiones.get(body.sesionId);
  if (!sesion) {
    sesion = crearSesion(undefined, body.sesionId);
    sesiones.set(body.sesionId, sesion);
  }

  const proveedor = PROVEEDORES[body.proveedor] ?? falso;
  const resultado = await conversar(sesion, body.mensaje, proveedor, {
    sintetico: true,
    emisor: new EmisorConsola(),
  });

  return NextResponse.json({
    ...resultado,
    bandaSesion: sesion.seguridad.banda,
    proveedorUsado: proveedor.nombre,
  });
}
