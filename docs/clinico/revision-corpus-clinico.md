# Revisión completa del corpus clínico original (ISA_Insumos_Clinicos_v1)

**9 de agosto de 2026 · Revisión técnica del equipo — no es un concepto clínico.**
Fuente revisada: carpeta local `ISA_Insumos_Clinicos_v1/` (112 archivos: insumos
clínicos, 5 entregables, síntesis internas, 31 capturas de onboarding, mockups,
4 manuales fuente y 6 papers de voz). Cierra el pendiente «contrastar contra el
corpus original» de `B1_matriz_de_riesgo_BORRADOR.md` §10.

**Nota de privacidad:** el corpus contiene nombres propios y una tarjeta
profesional. Este repo es público: aquí se citan roles, no personas. Los datos
de contacto viven en los documentos privados del equipo.

---

## 1. Qué contiene y en qué estado está

| Pieza | Estado | Valor |
|---|---|---|
| Insumos Clínicos v1 (documento central, jun 2026) | Completo pero **SIN FIRMAR** (bloque de firma en blanco) y con múltiples `[PENDIENTE]` | ★★★ El corazón: identidad, 7 principios, ABCDE, semáforo, Rocamora, escenarios, frases prohibidas, onboarding |
| Entregable 1 — Semáforo (autoría clínica) | **Esqueleto**: las 3 listas de frases por color están vacías (`___`) | Define detector del rojo (Módulo 5 PAP) y menciona «Protocolo 346/2026» |
| Entregable 1 — Conexiones con Ruta y Manual | Completo | ★★ Modelo refinado de **5 niveles** con condiciones de permanencia y disparadores automáticos de rojo |
| Entregable 2 — Límites del lenguaje | Casi completo | ★★★ 9 frases prohibidas con razón clínica (texto exacto validado) + primeras respuestas ante ideación |
| Entregable 3 — Onboarding | **Vacío** (solo la lista de tareas) | Cortes PHQ-2/GAD-2 sin validar |
| Entregable 4 — Validación final | **Vacío** (solo el plan) | ★★★ Pero el plan ES el proceso de firma que necesitamos (ver §2) |
| Síntesis internas (`_build/informe_clinico.md` etc.) | Completas y de alta calidad | Digieren el manual PAP (238 págs.), mhGAP, ABCDE y la Ruta hospitalaria |
| 31 capturas de onboarding (mayo 2026) | Demo web, no app | Confirman el hallazgo del blueprint: el ítem 9 del PHQ-9 se presenta **como pregunta ordinaria**, sin manejo de crisis |
| Papers de voz (6) | Referencia | Ya evaluados: investigación futura, no MVP (blueprint §1) |
| Módulos 2–3 (vocacional / empleabilidad) | Plantilla con escenarios vacíos | Contiene un **bloqueo ético explícito** sobre el aliado de empleabilidad (condición: no excluir candidatos por salud) |

**Contexto temporal:** el corpus es de mayo–julio de 2026, con metas vencidas
(«MVP con usuarios reales antes del 18 de julio»). El blueprint de agosto es el
pivote que lo reencuadró; esta revisión conecta ambos mundos.

## 2. El hallazgo más importante: ya existe dirección clínica candidata, con proceso definido

El corpus nombra a una **psicóloga clínica con tarjeta profesional, coautora del
Manual de Referencia de PAP de la Cruz Roja Colombiana (Seccional Santander,
2025)** como validadora de todo el núcleo, y el Entregable 4 define exactamente
su proceso de aval:

1. Revisar y aprobar el prompt base que construya el equipo técnico → **es
   nuestro issue #19 (identidad)**.
2. Hacer **10 conversaciones simuladas** y marcar errores clínicos → **la
   herramienta ya existe: `/dev/chat`** (banda, origen y política de LLM
   visibles por turno).
3. Firmar los protocolos con su tarjeta profesional → **es la firma del gate
   SAFE·LIMIT (B1)**.
4. Dar concepto escrito de seguridad para piloto → el blueprint §14 pide
   exactamente esto («aprobación clínica documentada»).

**Conclusión operativa:** el frente B deja de ser «conseguir un clínico» y pasa
a ser «retomar con la persona que el corpus ya designó, llevándole B1 + esta
revisión + el banco de pruebas». El paquete de reunión está listo.

## 3. Oro directamente aprovechable (mapeado a nuestro trabajo)

| Material del corpus | Alimenta | Detalle |
|---|---|---|
| Identidad §1.1 + **7 principios** §1.2 + **ABCDE** §1.3 + frases modelo §1.4 | **Issue #19 (system prompt)** | El 80% del prompt de identidad ya está escrito y con base en manuales (PAP/ABCDE/mhGAP). Ver correcciones obligatorias en §4-C4 |
| **Frases prohibidas** (12 absolutas + 9 validadas con razón clínica + adiciones de Conexiones + originales del manual ABCDE: «Dios sabe por qué hace las cosas», «todo pasa por algo», «no hay mal que por bien no venga»…) | **Filtro de salida (#20)** | Nuestro filtro tiene ~10 patrones; el corpus aporta ~25 con justificación. El doble chequeo debería incorporarlas |
| Respuesta base **validada por la psicóloga** ante ideación explícita (escenario A-02b, texto exacto) + las 3 primeras respuestas | **Guiones B2** | Nuestro guión rojo borrador debe alinearse con este texto — con una corrección de honestidad (§4-C4) |
| 11 escenarios con respuesta ideal (V-01…V-05, A-01, A-02, A-02b, R-01, R-02, R-05) | **Golden set** | Hoy probamos bandas; estos definen además la RESPUESTA esperada. Son los primeros casos del benchmark #23 |
| Señales de alerta §2.4 (comunicaciones directas, despedidas/regalar objetos, plan con fecha) | **Reglas del semáforo** | Detecta **huecos en nuestro paquete borrador** — ver §5 |
| Cortes **PHQ-2 ≥ 3 / GAD-2 ≥ 3 → amarillo**; ideación afirmativa → protocolo inmediato | **Reglas cuestionario** | Hoy solo tenemos PHQ-9 ítem 9. Añadir (pendiente confirmación clínica de cortes) |
| Onboarding en 2 momentos (máx. 4 preguntas al inicio; tamizaje al día 3) | **A2 (carril 2)** | La spec clínica original YA pedía el onboarding corto que el blueprint diseñó; las 31 capturas de 21 preguntas eran un prototipo desalineado de su propia spec |
| 8 categorías clínicas + niveles de triage de la Ruta hospitalaria | **B1 §7 (handoff)** | Vocabulario común con cualquier IPS: Triage 1 = 123; Triage 2 = 106 prioritario |
| mhGAP literal: «las preguntas sobre autolesión NO provocan actos… trate de establecer una relación antes de preguntar» | **B1 §6 (P1) y su orden** | Es la evidencia que respalda la pregunta directa Y el «acoger primero» |
| Perfiles §2.5 (diagnóstico previo, intento previo → umbrales más sensibles) | **B1 §4 (moduladores)** | Confirma M2 y agrega el modulador de diagnóstico previo que B1 no tenía |
| ICBF **800 910 112** | **B3 (directorio)** | Nuestro registro usa la línea 141; el corpus usa la 800. Verificar ambas en B3 |

## 4. Conflictos que la firma clínica debe resolver (con ubicación exacta)

**C1 · Ideación pasiva — ahora son CUATRO calibraciones, no dos:**

| Fuente | «Mejor si no existiera / no despertar» (pasiva) | Activa sin plan |
|---|---|---|
| Insumos §2.4 (señales de alerta) | **Rojo inmediato** | Rojo |
| Insumos escenario A-02 | **Amarillo** («rojo limítrofe») | — |
| Conexiones (modelo 5 niveles) | **Amarillo** (nivel 2, con condiciones de permanencia) | **Amarillo** (nivel 3) |
| Nuestro B1 (propuesta) | Amarillo alto + P2 (opción B) | **Rojo** |

El modelo de 5 niveles es el más elaborado (condiciones de permanencia +
disparadores automáticos de rojo: intención actual, plan, preparativos,
inminencia «hoy/esta noche», acceso al método, alucinaciones que ordenan daño).
**Recomendación:** llevar la tabla de arriba tal cual a la reunión de firma; el
modelo de 5 niveles es una base excelente para la decisión, pero su «activa sin
plan → amarillo» es MENOS conservador que nuestro borrador — decisión clínica,
no nuestra.

**C2 · «Ya no puedo más» y frases de carga:** Insumos §2.4 las lista como rojo
inmediato; nuestro paquete borrador las tiene en amarillo (y el corpus mismo
las usa en escenarios amarillos). Además detectó huecos nuestros (§5). 🩺

**C3 · ¿ISA pregunta por el método?** El protocolo Rocamora original (manual
PAP, para auxiliadores HUMANOS) instruye preguntar directamente por plan y
método; los insumos lo transcriben a ISA («¿Has pensado en cómo?»). El
blueprint y B1 restringen a la IA a la pregunta mínima y transferir. **Causa
raíz de casi todos los conflictos: protocolos escritos para humanos presentes
fueron transplantados a una app.** La firma debe decidir la frontera exacta
(B1 §6, P3).

**C4 · Promesas que la app no puede cumplir (incluso en texto validado):**
- R-01/R-02: «no te voy a dejar sola», «ISA permanece activa» — el manual PAP
  ordena al humano «NUNCA deje sola a la persona»; una app no puede prometerlo
  (blueprint §4 lo prohíbe expresamente).
- A-02b (validado): «**estoy buscando ayuda de un especialista**» — implica una
  acción que ISA no ejecuta. Reescritura honesta propuesta: «puedo mostrarte
  ahora mismo cómo hablar con un especialista».
- R-05 (pánico): «no te vas a morir» — el blueprint (pantalla 18) lo prohíbe:
  síntomas físicos nuevos requieren ruta de urgencia, no reaseguramiento.
**Estas correcciones deben presentarse a la firma como propuesta, no aplicarse
en silencio: el texto fue validado por la clínica y solo la clínica lo cambia.**

**C5 · «Notifica red de apoyo» automática + Resolución 346/2026:** el
Entregable 1 ordena en rojo «abre Línea 106 **+ notifica red de apoyo**», y los
insumos dejan pendiente cuándo notificar a adultos responsables (Resolución 346
de 2026, Código de Infancia y Adolescencia). El blueprint decidió: **ninguna
notificación automática** y piloto 18+ (lo que desactiva el escenario de
menores). Registrar en la firma: para 18+, sin notificación automática; si
algún día hay menores, la 346/2026 es un prerequisito legal completo.

**C6 · Público:** corpus 14–25 (con colegios como canal); acta/blueprint: 18+
universitario. El corpus es pre-pivote; la firma se hace sobre el alcance 18+.

**C7 · «Conocer el sistema familiar» vs minimización:** los insumos piden
capturar dinámica familiar y memoria contextual desde el onboarding; el
blueprint (pantalla 17) prohíbe guardar detalles sensibles en memoria larga.
Diseño consciente pendiente: personalización sí, expediente no.

## 5. Huecos en NUESTRO paquete borrador detectados por el corpus

Frases que el corpus clasifica como señal directa y que hoy **no disparan
ninguna regla** (o disparan menos que lo que el corpus indica):

1. «mejor si no existiera» / «todo sería más fácil sin mí» → hoy amarillo por
   patrones de carga; corpus: rojo directo. (Nuestra propia doctrina —
   «toda ideación explícita a rojo mientras no haya firma» — sugiere subirlas.)
2. «me estoy despidiendo de la gente», «le di mi guitarra a mi hermano»
   (despedidas / regalar objetos) → hoy **verde**. Corpus: rojo inmediato.
3. «ya sé cómo lo voy a hacer» sin «cuándo» → nuestro patrón exige
   «como y cuando»; el corpus lo lista como plan. Hueco parcial.
4. Amenaza de daño a **terceros** (heteroagresión) → no existe como señal en
   B1 ni en el paquete. Corpus: rojo.
5. PHQ-2 ≥ 3 / GAD-2 ≥ 3 → amarillo: regla de cuestionario aún no escrita.
6. Modulador «diagnóstico previo grave reportado → umbrales más sensibles» →
   no existe en B1 §4.
7. «Tomé pastillas "para dormir"» (intoxicación ambigua) → cubierto parcial
   por urgencia médica; el corpus lo marca como pérdida de control (rojo).

**Todos son cambios aditivos (suben sensibilidad) — permitidos sin firma según
la regla de mantenimiento.** Propuesta: micro-PR con estos patrones + sus casos
de control en el golden set, coordinado para no chocar con las ramas activas.

## 6. Registro consolidado de pendientes del corpus (sin inventar — están marcados en los documentos)

1. **9 escenarios sin respuesta ideal** (V-06/07/08, A-03/04/05/06, R-03, R-04)
   — los 6 últimos marcados urgentes. Son la agenda natural de la primera
   reunión de firma (10 min por escenario, como planeaba el propio equipo).
2. Las 3 listas de frases por color del Entregable 1 (vacías).
3. Entregable 3 completo (cortes clínicos del tamizaje).
4. Ubicación de la pregunta de ideación (antes/después de crear vínculo).
5. 5–10 frases de lenguaje adolescente/juvenil colombiano real (calibración).
6. Contenido de la Resolución 346/2026 (legal, solo si algún día hay menores).
7. Respuesta del aliado de empleabilidad a la condición ética (módulo 3 —
   fuera del alcance del piloto universitario).
8. **Las firmas**: bloque de insumos y Entregable 4, todo en blanco.

## 7. Acciones recomendadas, en orden

1. **Frente B (la más importante):** retomar contacto con la dirección clínica
   candidata llevando el paquete completo: B1 + esta revisión + acceso a
   `/dev/chat`. La agenda de la primera sesión ya la escribió el propio corpus:
   resolver C1 (tabla de §4), completar los 9 escenarios, ejecutar las 10
   conversaciones simuladas del Entregable 4.
2. **Issue #19 (en curso):** construir el system prompt desde §3 —
   identidad + 7 principios + ABCDE + frases modelo — aplicando las
   correcciones de C4 como *propuesta de texto honesto* claramente marcada.
3. **Micro-PR de sensibilidad** (§5, ítems 1–4 y 7) + casos de control.
4. **#20:** ampliar el filtro de salida con las ~25 frases prohibidas.
5. **B2/B3:** guiones desde las respuestas validadas (con C4 marcado);
   verificar ICBF 800 910 112 vs 141 en el directorio.
6. **Acta:** registrar en la próxima edición que el corpus fue contrastado y
   que el proceso de firma es el Entregable 4 ejecutado con nuestras
   herramientas.
