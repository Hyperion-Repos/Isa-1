# ISA — Acta de gates y hoja de ruta

**Versión 1.1 — 9 de agosto de 2026**
**Estado: aprobada por el equipo · A1, B1 (borrador) y C1 entregados.**
**Repositorio: [github.com/MEDINAX-JUAN/Isa](https://github.com/MEDINAX-JUAN/Isa) (público · main protegida: PR + CI obligatorios; el review cruzado es práctica del equipo, no bloqueo técnico — decisión del 2026-08-09).**

Este documento aplica la [Guía de desarrollo Hyperion](../GuiaDesarrollo/guia-desarrollo-hyperion.md) al proyecto ISA, cuya especificación de producto es el [Blueprint universitario](./ISA_Blueprint_Universitario_Producto_y_Flujo.md). Registra qué gates están pasados, qué decisiones quedaron tomadas y en qué orden se trabaja. Ante discrepancia entre este documento y la guía, manda la guía; ante discrepancia de producto, manda el blueprint.

---

## 1. Decisiones registradas — sesión del 9 de agosto de 2026

| Tema | Decisión | Nota |
|---|---|---|
| Naturaleza del proyecto | Producto propio de Hyperion, desarrollo continuo **sin fecha de piloto comprometida**. | Se construye por hitos y calidad de evidencia, no por calendario. |
| Equipo | 3 desarrolladores. Los roles de la guía (PM, Tech Lead, UX, Arquitecto) se ejercen **por rol, sin nombres fijos**. | Ver §4: desviación aceptada mientras no haya compromisos externos. |
| Universidad design partner | Ninguna todavía. | El frente comercial (G1) arranca de cero. |
| Aval clínico | Contactos sin compromiso formal. | Conseguir el firmante del gate SAFE·LIMIT es **bloqueante para cualquier piloto**. |
| Especificación de producto | **Blueprint aprobado tal cual** como artefacto de la fase 2. | Quedan congeladas sus decisiones duras: 18+, texto primero, sin biomarcadores de voz, sin foto de comida, Bucaramanga como primer territorio, solo agregados para la universidad. Cambiarlas exige volver por la fase 2, como manda la guía. |
| Stack de app | **PWA con React/Next.js.** | Instalable, offline para la ruta de crisis, sin tiendas de apps. |
| Backend y datos | **Supabase (Postgres).** | Con las condiciones de separación y RLS del §6 — sin ellas, esta elección contradice el blueprint. |
| Proveedor de IA | **DeepSeek como primer proveedor, siempre detrás del AI gateway.** | Con la condición de cumplimiento del §6: en desarrollo solo datos sintéticos; nada de datos reales sin contrato de tratamiento verificado. |
| Primer incremento | **Fundación de seguridad** (ver A1 en §5). | El corazón determinista primero; el LLM se conecta después. |

---

## 2. Estado de gates

| Gate | Pregunta | Estado | Firma (por rol) | Qué falta |
|---|---|---|---|---|
| **G0** | ¿Vale la pena investigarlo? | ✅ Aprobado y registrado en esta acta | PM | Nada. El corpus clínico, el blueprint y la inversión ya hecha son la evidencia. |
| **G1** | ¿Problema validado? | ⛔ Pendiente | PM | Evidencia del checklist de §3. Sin universidad que pague o firme intención, no está pasado. |
| **SAFE · LIMIT** | ¿Riesgo aceptable y límite de decisión de la IA definido? | ⛔ Pendiente — **bloquea todo uso con estudiantes reales** | Tech Lead + responsable clínico | El borrador B1 ya existe (`docs/clinico/`); falta el profesional clínico que lo revise y firme. Mientras tanto, el código conserva la calibración más conservadora. |
| **GH** | ¿Se puede construir lo comprometido a ese precio y plazo? | Inactivo | PM + Tech Lead | Se activa cuando exista propuesta de piloto a una universidad. |
| **G-UX** | ¿El cliente aprueba flujos y prototipo? | Inactivo | PM + Sponsor | Se activa cuando exista design partner; se firma sobre la app/prototipo antes de personalizar nada para ese campus. |
| **G2** | ¿Ready to build? | Se adapta | Arquitecto + Tech Lead | En desarrollo continuo se aplica por incremento: arquitectura del incremento revisada antes de programarlo. |
| **G3 / DoD** | ¿El incremento cumple DoD? | Activo desde A1 | PM + Tech Lead | Cada incremento cierra con los 4 carriles del 2c de la guía. |
| **G5** | Gate de producción (13 chequeos) | Inactivo — **se conserva íntegro** | Tech Lead + DevOps; cumplimiento, PM | Es la puerta del día del piloto. Incluye base legal y acta de encargo (Ley 1581). |

---

## 3. Checklist de evidencia para el G1

La "Fase 0" del blueprint (§13) es el Discovery de la fase 1 de la guía. El G1 se firma cuando exista:

- [ ] Entrevistas con estudiantes (primer semestre, semanas de parciales como contexto ideal).
- [ ] Entrevistas con 10+ profesionales de psicología / bienestar universitario.
- [ ] Entrevistas con 5+ compradores universitarios (bienestar, rectoría, éxito estudiantil).
- [ ] Shadowing del proceso real de pedir ayuda y reservar atención en al menos un campus.
- [ ] Carta de intención o piloto pagado con una universidad design partner, con responsables operativos nombrados.

> Ventana natural sin compromiso de fecha: los parciales de septiembre–noviembre de 2026 son el mejor momento para entrevistar, porque el dolor está concentrado.

**Salidas del G1 según la guía:** ✅ → fase 2 cerrada y fase 3 (estimación del piloto). ❌ → más entrevistas, cambiar hipótesis o replantear segmento; no seguir construyendo features nuevas.

---

## 4. Reglas adaptadas — equipo de 3, sin cliente todavía

**Lo que se conserva sí o sí, desde hoy:**

1. **DoR y DoD por historia** (diagramas 2b y 2c de la guía) y main verde con línea detenida.
2. **SAFE · LIMIT:** ninguna versión de ISA conversa con un estudiante real sin la matriz de riesgo firmada. Ni en "beta con amigos". Los datos de desarrollo y pruebas son sintéticos.
3. **Gate de producción completo** (13 chequeos, diagrama 6) antes de cualquier piloto.
4. **Regla de datos del blueprint (§8):** nada de chats, audios, escalas o datos de estudiantes para entrenar o mejorar modelos; ningún dato individual a la universidad.

**Lo que se difiere sin culpa:**

- Los gates comerciales (GH, G4, GB) se activan cuando aparezca universidad y propuesta.
- Los nombres en los gates: desviación consciente de la regla "todo firmante por escrito" de la guía, aceptada mientras el trabajo sea interno. **Antes de firmar cualquier compromiso externo (propuesta, LOI, piloto), cada gate debe tener titular y suplente con nombre.** Cuando un gate se firme, se anota en esta acta quién firmó.

**La regla de oro del desarrollo continuo:**

> Se puede construir todo lo determinista sin esperar a nadie. No se puede poner a ISA frente a un estudiante real sin tres cosas: (a) matriz de riesgo firmada, (b) universidad con acta y base legal, (c) gate de producción en verde.

---

## 5. Hoja de ruta por frentes — sin fechas, por hitos

Tres frentes en paralelo. El frente A avanza libre con datos sintéticos; el B produce los papeles que desbloquean el piloto; el C produce la evidencia del G1.

### Frente A — Producto (código, desarrollo continuo)

- **A1 · Fundación de seguridad** — ✅ **entregada el 9 de agosto de 2026** (commit `e56c59d`; 29 tests, CI en verde)
  - Monorepo (Next.js PWA + Supabase) con CI desde el día 1.
  - **Safety router determinista:** máquina de estados del semáforo (verde / amarillo / rojo / información insuficiente) con reglas duras; el LLM no participa todavía. Una regla que sube el riesgo siempre gana; nada baja el riesgo automáticamente.
  - **Ruta de crisis offline:** pantallas 33 / 33A / 33B / 33C del blueprint con guiones estáticos y deep links `tel:` / WhatsApp iniciados por la persona.
  - **Directorio territorial versionado** con el esquema completo del blueprint (`jurisdicción, categoría, canal, teléfono_o_url, horario, elegibilidad, place_id, coordenadas, fuente_url, verificado_en, vence_en, dueño_operativo, revisor_clínico, fallback, estado`). Semilla de Bucaramanga (123, 106, Espérame, rutas por tipo) cargada con estado `sin_verificar`: no se muestra como verificada hasta que el frente B la confirme. Kill switch por recurso.
- **A2 · Onboarding y home:** pantallas 1–14 — bienvenida, promesa de privacidad, alcance y límites, consentimiento granular versionado, motivo de hoy, meta de 7 días, Tiny Habits, primer plan, home "tu siguiente paso".
- **A3 · Chat de texto con semáforo:** AI gateway (proveedor intercambiable; DeepSeek primero bajo las condiciones del §6), detector antes y después del LLM, filtro de salida, fallbacks estáticos, sin streaming sin autorización del control de seguridad.
- **A4 · Recuperación diaria:** sueño percibido, movimiento mínimo, ritual de cierre, revisión semanal (pantallas 20–27).
- **A5 · Navegación a cuidado:** directorio de apoyo humano, solicitud de cita, progreso privado y centro de datos (pantallas 31–32, 35–36); panel agregado mínimo (39) al final.

Cada incremento cierra con DoD (2c) y hace crecer la suite de seguridad. El orden A2/A3 puede invertirse si el frente B entrega antes el golden set.

### Frente B — Clínico-operativo (papel; alimenta al A y desbloquea el piloto)

- **B1 · Matriz de riesgo única** — ✅ **borrador entregado** (`docs/clinico/B1_matriz_de_riesgo_BORRADOR.md`, commit `8692563`) → en gestión: conseguir al profesional que la revise y **firme**.
- **B2 · Golden set + guiones de crisis:** banco de escenarios en español colombiano (incluye negación, ambivalencia, jerga, prompt injection) y guiones estáticos por categoría.
- **B3 · Directorio Bucaramanga verificado:** confirmar cada recurso con fuente, responsable, `verificado_en` y `vence_en`; pasa la semilla de A1 de `sin_verificar` a `publicado`.
- **B4 · Protocolo de derivación humana y política de voz** (la voz es fase 2 del producto, pero su política se escribe antes).
- **Hito del frente:** profesional clínico comprometido que asuma la autoridad de bloqueo y firme B1. Convertir los "contactos sin compromiso" actuales en ese rol es la gestión más urgente del frente.

### Frente C — Comercial (evidencia del G1)

- **C1 · Kit de validación:** ✅ **entregado** (`docs/comercial/`, commit `da39d09`) — guiones de entrevista, shadowing, plantilla de evidencia, one-pager y propuesta de piloto → **en ejecución: salir a entrevistar.**
- **C2 · Entrevistas y shadowing** durante parciales 2026-2 (ventana natural, sin compromiso de fecha).
- **C3 · Design partner:** carta de intención o piloto pagado → **G1 ✅** → recién entonces fase 3 (alcance y estimación del piloto), GH y G-UX con ese sponsor.

---

## 6. Condiciones técnicas de cumplimiento (la letra pequeña de las decisiones)

**Supabase.** La elección vale solo con esta disciplina, porque el blueprint exige separar identidad, bóveda y analítica:

- Proyectos (o como mínimo esquemas) **separados** para identidad SSO y bóveda de bienestar, unidos solo por un `wellbeing_user_id` seudónimo.
- RLS activo en todas las tablas; ninguna clave de servicio en el cliente; MFA para el equipo.
- Analítica de producto sin texto, audio ni puntajes; los agregados institucionales se calculan con umbrales de cohorte.
- Exportación y borrado verificables desde el diseño del esquema, no como parche posterior.

**DeepSeek.** Detrás del AI gateway (proveedor intercambiable, como exige el blueprint §8) y con dos reglas:

1. **En desarrollo y evaluación: solo datos sintéticos** del golden set. Ningún dato de una persona real viaja al proveedor.
2. **Antes de cualquier piloto:** verificar términos vigentes de tratamiento de datos, no-entrenamiento contractual y residencia/jurisdicción de la API. Si la API directa no puede garantizarlo para datos sensibles de salud bajo la Ley 1581, las alternativas son servir los pesos abiertos de DeepSeek desde un proveedor con contrato adecuado, o cambiar de modelo vía gateway. La elección definitiva de proveedor sale del benchmark con la suite clínica, no de esta acta.

**Prohibiciones vigentes de la especificación** (recordatorio, blueprint §9): nada de predicción de depresión/suicidio/abandono desde señales pasivas, ningún score único de salud mental, ninguna consola con estudiantes individuales para la universidad, sin integración de notas/LMS para clasificar riesgo.

---

## 7. Próximo paso inmediato

*(Actualizado tras entregar A1, B1-borrador y C1.)* Los tres frentes cambian de «producir» a «ejecutar»:

1. **Frente C — a la calle:** kickoff interno para repartir carriles y arrancar entrevistas de bienestar/psicología esta misma semana (la ventana de parciales sept–nov ya empieza).
2. **Frente B — gestión de firma:** enviar el borrador B1 a los contactos clínicos; meta: un profesional revisándolo en las próximas 2 semanas.
3. **Frente A — siguiente incremento:** **A2 (onboarding + consentimiento + home)**, porque el golden set de B2 aún no existe para alimentar A3, y las pantallas 1–14 fortalecen además las demos a universidades.
4. **Ritual semanal:** 30 minutos contra esta acta — contador de entrevistas por hipótesis, estado de la firma, DoD de incrementos.

*Esta acta se actualiza cada vez que un gate cambie de estado o una decisión de la tabla del §1 se revise.*
