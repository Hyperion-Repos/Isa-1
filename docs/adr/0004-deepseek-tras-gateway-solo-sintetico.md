# ADR-0004 — DeepSeek como primer proveedor, detrás de un gateway, solo con datos sintéticos

**Estado:** aceptada · **Fecha:** 2026-08-09

**Contexto:** decisión de equipo (acta §1). El blueprint §8 exige proveedor
intercambiable, elegido por benchmark con la suite clínica y con privacidad
contractual — que para datos sensibles de salud bajo la Ley 1581 la API
directa de DeepSeek probablemente no satisface hoy.

**Decisión:** todo acceso a LLM pasa por `@isa/ai-gateway` (interfaz
`ProveedorIA`). Implementaciones: `ProveedorFalso` (desarrollo/tests) y
`ProveedorDeepSeek` protegido por `guardSintetico()` — error si el contenido
no está marcado como sintético. Ningún dato de una persona real viaja a
ningún proveedor hasta verificar términos, no-entrenamiento y residencia.

**Consecuencias:** el equipo desarrolla y evalúa ya; cambiar de proveedor es
una implementación nueva de la interfaz; la decisión definitiva la dará el
golden set + revisión de cumplimiento antes del piloto (gate G5).
