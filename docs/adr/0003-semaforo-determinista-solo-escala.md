# ADR-0003 — Semáforo determinista que solo escala, antes que cualquier LLM

**Estado:** aceptada · **Fecha:** 2026-08-09

**Contexto:** blueprint §7: una regla dura que eleva el riesgo le gana al
LLM; el LLM jamás puede bajarlo; `info_insuficiente` nunca baja a verde; el
texto rojo debe funcionar sin proveedor de IA y sin red.

**Decisión:** `@isa/safety-router` es una máquina de estados pura, sin
dependencias, con reglas como DATOS versionados (`PaqueteReglas`) marcados
`borrador_sin_firma` hasta la firma clínica. La banda de sesión solo sube;
bajar exige `resetPorProtocolo` registrado. La matriz firmada (B1) reemplaza
el paquete sin tocar el motor.

**Consecuencias:** el chat (A3) se construye ALREDEDOR del router, nunca al
revés; la suite de seguridad (golden set) es el gate de todo cambio. Relajar
reglas sin firma clínica es un defecto, no una optimización.
