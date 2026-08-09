# ADR-0002 — Supabase: un proyecto, dos esquemas (identidad / bóveda), con camino a dos proyectos

**Estado:** aceptada · **Fecha:** 2026-08-09

**Contexto:** el acta §6 exige separar identidad y bóveda de bienestar,
«proyectos (o como mínimo esquemas) separados». Dos proyectos Supabase con
auth cruzada exigen JWT personalizados — complejidad alta para la fase actual
sin datos reales.

**Decisión:** en desarrollo, UN proyecto con DOS esquemas (`identidad`,
`boveda`), RLS en todas las tablas, unión exclusivamente por
`wellbeing_user_id`, sin correo ni nombre en `boveda.*`, tabla de
consentimientos append-only (sin UPDATE/DELETE).

**Consecuencias:** el carril 3 puede construir ya con garantías reales de
separación lógica. **Compromiso firmado:** antes de cualquier piloto con
personas reales se reevalúa la separación física a dos proyectos; ese ítem
vive en la cola de arquitectura (arquitectura.md §7) y en el gate G5.
