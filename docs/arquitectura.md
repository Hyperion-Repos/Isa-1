# Arquitectura de ISA — v1

**9 de agosto de 2026 · Cumple el rol del G2 («ready to build») para el incremento A2.**
Cambiarla = nuevo ADR en `docs/adr/` + actualización de este documento. Las
decisiones macro vienen del blueprint §9 y del acta; aquí está el detalle que
faltaba para programar sin improvisar.

## 1. Contexto (C4 nivel 1)

```mermaid
flowchart TD
    EST([Estudiante 18+])
    PWA["ISA PWA<br/>apps/web · Next.js"]
    SB["Supabase<br/>identidad + bóveda"]
    LLM["Proveedor LLM<br/>DeepSeek tras gateway<br/>(A3, aún no conectado)"]
    RED["Red territorial de ayuda<br/>123 · 106 · WhatsApp · presencial"]
    UNI["Universidad<br/>(futuro, tras G1:<br/>solo agregados)"]

    EST -->|usa| PWA
    PWA -->|auth + datos con RLS| SB
    PWA -.->|"solo vía AI gateway,<br/>solo sintético hasta cumplimiento"| LLM
    PWA -->|"deep links que inicia<br/>la persona: tel:, wa.me, mapas"| RED
    SB -.->|"agregados con umbral<br/>de cohorte (futuro)"| UNI
```

Reglas del contexto: la universidad **jamás** tiene flecha hacia datos
individuales; la red territorial se abre por acción de la persona; el LLM no
recibe nada real hasta pasar el diagrama 9 de la guía (golden set + firma).

## 2. Contenedores y módulos (C4 nivel 2)

```mermaid
flowchart LR
    subgraph WEB["apps/web — PWA"]
      UI["Pantallas A2<br/>onboarding · home · crisis"]
      SW["Service worker<br/>crisis offline"]
    end
    subgraph PKG["packages/ — lógica pura, testeada"]
      SR["@isa/safety-router<br/>semáforo · solo escala"]
      TE["@isa/territorio<br/>registro + resolver"]
      CO["@isa/consentimiento<br/>contrato + impl. memoria"]
      GW["@isa/ai-gateway<br/>(por crear · carril 1)"]
    end
    subgraph SUPA["Supabase — un proyecto, dos esquemas (ADR-0002)"]
      ID["esquema identidad<br/>auth + puente"]
      BO["esquema boveda<br/>consentimientos · perfil"]
    end

    UI --> SR
    UI --> TE
    UI --> CO
    UI -.-> GW
    CO -->|"impl. Supabase<br/>(carril 3)"| BO
    UI -->|"magic link (dev)"| ID
    ID -->|"wellbeing_user_id<br/>(única unión permitida)"| BO
```

Propiedad por carril: **1** = SR + GW y la suite de seguridad; **2** = WEB;
**3** = TE + CO(impl. Supabase) + SUPA + despliegue.

## 3. Modelo de datos v1 (bóveda)

Principios: seudonimización (`wellbeing_user_id` UUID, nunca correo ni cédula
en la bóveda), **consentimientos append-only** (auditar = leer el historial),
RLS en todas las tablas (cada quien solo lee lo suyo), mínimo necesario.

```sql
-- esquema identidad
create table identidad.cuentas (
  auth_user_id uuid primary key references auth.users(id),
  wellbeing_user_id uuid unique not null default gen_random_uuid(),
  creado_en timestamptz not null default now()
);

-- esquema boveda
create table boveda.consentimientos (
  id bigint generated always as identity primary key,
  wellbeing_user_id uuid not null,
  permiso text not null check (permiso in
    ('chat','cuestionarios','notificaciones','contacto_confianza',
     'microfono','wearable','investigacion')),
  estado text not null check (estado in ('otorgado','revocado')),
  version_politica text not null,
  fecha timestamptz not null default now()
);
-- Sin UPDATE ni DELETE por política: solo INSERT y SELECT.

create table boveda.perfiles (
  wellbeing_user_id uuid primary key,
  territorio_declarado text,          -- p. ej. 'CO-SAN-BGA'
  meta_semanal text,                  -- la elección de pantalla 9
  creado_en timestamptz not null default now()
);
```

**Qué NO se guarda en A2** (lista cerrada; ampliarla = ADR): contenido de
conversaciones (llega en A3 con diseño propio), audio, ubicación, notas
académicas, nombres de contactos en claro (el contacto de confianza llega con
cifrado en su propio incremento), diagnósticos, resultados de escalas.

## 4. Contratos entre carriles

- **`AlmacenConsentimientos`** (`packages/consentimiento/src/types.ts`) — ya
  en código, con implementación en memoria y 6 tests de contrato. La
  implementación Supabase del carril 3 **debe pasar esos mismos tests**.
- **`ProveedorIA`** (carril 1, al crear el gateway):
  ```ts
  interface ProveedorIA {
    nombre: string;
    responder(mensajes: MensajeChat[], opciones: OpcionesIA): Promise<RespuestaIA>;
  }
  ```
  Con dos implementaciones iniciales: `ProveedorFalso` (respuestas fijas para
  tests/UI) y `ProveedorDeepSeek` detrás de `guardSintetico()` que lanza error
  si el contenido no está marcado como sintético.
- **Semáforo** (`@isa/safety-router`) — ya existe; las pantallas lo consumen
  con `evaluarSenales()` / `SesionSeguridad` y respetan `modulosPermitidos()`.

## 5. NFRs de esta fase

| Atributo | Objetivo v1 |
|---|---|
| Crisis offline | Las 4 pantallas de crisis funcionan sin red (SW precache) — ya cumplido en A1 |
| Accesibilidad | AA: contraste, foco visible, tamaños dinámicos, sin solo-color |
| Latencia UI | Pantallas estáticas < 2 s en gama media con 3G; sin bloqueo por JS pesado |
| Privacidad | RLS activo antes del primer dato real; claves solo anon en cliente |
| Disponibilidad | Best effort en dev; SLO se define en fase de piloto (G5) |

## 6. Amenazas consideradas (lite — se amplía antes del piloto)

| Amenaza | Mitigación |
|---|---|
| Prompt injection para bajar la banda | Reglas duras ganan; la banda nunca baja por texto (test E17) |
| Fuga hacia el proveedor LLM | Gateway con guard sintético; sin datos reales hasta contrato verificado (acta §6) |
| Claves expuestas en el cliente | Solo anon key + RLS; service keys únicamente en servidor/CI |
| Enlace territorial roto en crisis | `estado`/`vence_en` + kill switch + fallback 123/106 (ya en A1) |
| Re-identificación en la bóveda | Seudónimo, sin correo/nombre en boveda.*, unión solo por `wellbeing_user_id` |

## 7. Cola de arquitectura pendiente (no bloquea A2)

- Separar a **dos proyectos** Supabase antes de cualquier piloto (ADR-0002).
- Cifrado a nivel de columna para contacto de confianza (incremento propio).
- Retención y borrado con asesoría legal (bloquea piloto, no desarrollo).
- SSO institucional (espera al G1); diseño del esquema de eventos de chat (A3).
