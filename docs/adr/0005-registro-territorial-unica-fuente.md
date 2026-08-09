# ADR-0005 — El registro territorial versionado es la única fuente de recursos de ayuda

**Estado:** aceptada · **Fecha:** 2026-08-09

**Contexto:** blueprint §9 («resolver de ayuda local»): un LLM jamás decide
teléfonos ni hospitales; un directorio vencido en una crisis es un incidente
de seguridad.

**Decisión:** `@isa/territorio` es la única puerta a recursos de ayuda:
esquema con `fuente_url`, `verificado_en`, `vence_en`, `dueno_operativo`,
`estado` (kill switch) y `fallback_id`. El resolver es determinista; solo
recursos `publicado` y vigentes aparecen en producción; 123/106 son el
fallback final por diseño. Los deep links los inicia siempre la persona.

**Consecuencias:** verificar y renovar registros (B3) es trabajo operativo
con dueño, no mantenimiento de prompts; probar la vigencia es un test, no
una revisión manual; ningún componente de IA importa este paquete para
«sugerir» recursos por su cuenta.
