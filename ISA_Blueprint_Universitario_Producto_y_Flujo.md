# ISA para universidades: producto, flujo y tesis de negocio

**Versión de trabajo — 9 de agosto de 2026**  
**Alcance recomendado: estudiantes universitarios mayores de 18 años, Colombia, piloto de un semestre.**

## Conclusión en una frase

ISA no debe nacer como “una superapp que diagnostica depresión, mide voz, sueño, comida y productividad”. Debe nacer como **la puerta privada y segura que ayuda a un estudiante sobrepasado a hacer una acción útil ahora y a llegar a apoyo humano real cuando lo necesita**. El mejor desempeño académico y la permanencia son consecuencias que se deben medir con rigor; no una presión ni una promesa clínica.

La propuesta que sí puede convertirse en una empresa grande es:

> **ISA es la infraestructura de bienestar y continuidad estudiantil de una universidad: una experiencia privada para el estudiante, una ruta operativa de cuidado para Bienestar y evidencia agregada para rectoría.**

No es una app de meditación. No es un chatbot disfrazado de psicólogo. No es un sistema de vigilancia académica. Es una capa de acceso temprano, hábitos de recuperación y navegación hacia la ayuda correcta.

---

## 1. Qué encontré en el material de ISA

El corpus ya contiene mucho más que una idea: un system prompt clínico, un semáforo verde/amarillo/rojo, rutas colombianas, límites de lenguaje, escenarios de prueba, un onboarding de 31 pantallas, módulos de autoconocimiento y vocación, seis papers de voz, mockups, un deck, una arquitectura de MVP y una evaluación de venture. Esa base debe conservarse, pero no confundirse con validación de mercado ni con evidencia de eficacia clínica.

### Activos reales que hay que conservar

1. **El principio clínico correcto.** Los insumos insisten en escuchar, validar, no diagnosticar, no prometer, no minimizar y derivar cuando corresponde. Es la parte más valiosa de ISA.
2. **El semáforo como motor de seguridad.** Verde, amarillo y rojo ya están definidos y son mejores que dejar que un LLM improvise una respuesta en una crisis.
3. **El diseño visual ya tiene una identidad.** La crema, ciruela, coral, salvia y serif cálida comunican cercanía y no se sienten como un hospital ni como una app infantil.
4. **El onboarding detecta problemas importantes.** Las escalas WHO-5, GAD-7 y PHQ-9 están identificadas; el documento además reconoce la necesidad de mover a PHQ-2/GAD-2 al inicio y de interrumpir el flujo ante el ítem de autolesión.
5. **El equipo ya ve sus riesgos.** El Venture Assessment reconoce que la distribución, los compradores, el pricing y la retención aún están rojos. Esa honestidad es una ventaja.

### Las contradicciones que hay que resolver antes de construir más

| Tema | Lo que hoy aparece | Decisión recomendada |
|---|---|---|
| Público | ISA se diseñó para jóvenes de 14 a 25 años; ahora se busca B2B universitario. | Lanzar primero para estudiantes **18+**. Menores requieren flujos de acudiente, protección reforzada, rutas especiales y una operación distinta. No mezclarlo en el piloto universitario. |
| Promesa | El deck habla de detección temprana y acompañamiento 24/7. | La app puede estar disponible 24/7; una persona o servicio clínico no puede prometerse 24/7 si no existe una guardia contratada. “Detección” sin respuesta humana puede aumentar responsabilidad. |
| Rol de IA | En algunos textos ISA “permanece”, “busca un especialista” o “no deja sola” a la persona. | Cambiar el copy: la IA está presente en la pantalla, pero **no vigila, no llama por sí sola y no sustituye una emergencia**. Sólo puede ofrecer acciones, recursos y una ruta previamente acordada. |
| Salud vs. rendimiento | La hipótesis nueva conecta ansiedad/depresión con productividad y dinero universitario. | Salud y dignidad son el fin para el estudiante. La permanencia, satisfacción y desempeño son beneficios institucionales posteriores y medibles de forma agregada. |
| Voz | Los papers sugieren señales acústicas de ansiedad/depresión. | La voz entra primero como **modalidad de conversación y accesibilidad**, no como biomarcador, diagnóstico ni semáforo clínico. |
| “Todo en uno” | Psicólogo, médico, nutricionista, wearables, comida, vocación y empleabilidad. | Un solo guía de bienestar con IA + servicios humanos reales. Los módulos especializados son fases posteriores, no cuatro agentes autónomos. |

---

## 2. La crítica franca de la tesis

### La parte buena de la hipótesis

Hay una relación plausible entre malestar emocional, sueño pobre, aislamiento, sobrecarga y dificultad para estudiar. Una universidad también tiene un problema operativo: sus estudiantes suelen pedir ayuda tarde, los servicios de bienestar son poco visibles o están saturados, y rectoría descubre el abandono cuando ya ocurrió. El campus concentra población, contexto y canales de distribución; por eso es un mercado más lógico que intentar crecer como una app B2C genérica.

La cadena que vale la pena probar es:

```mermaid
flowchart LR
    A[Estudiante se siente bloqueado] --> B[ISA ofrece un paso privado y concreto]
    B --> C[Microacción de recuperación o conexión humana]
    C --> D[Mayor acceso oportuno al apoyo]
    D --> E[Más continuidad, participación y capacidad de aprender]
    E --> F[Mejor experiencia y permanencia estudiantil]
```

Es una hipótesis de producto, no una afirmación causal ya demostrada.

### La parte que no compraría un rector serio

“Vamos a mejorar depresión y ansiedad para que los estudiantes sean más productivos y la universidad gane más dinero” es una mala frase por tres razones:

1. **Pone a la persona al servicio del KPI.** Un estudiante percibirá con razón que la universidad quiere optimizarlo, no cuidarlo. Eso destruye adopción y sinceridad.
2. **Promete causalidad antes de tener evidencia.** La mejora de notas depende de docencia, finanzas, sueño, familia, carga académica, acceso a salud y muchos factores más. Una app no puede adjudicarse ese efecto sin un estudio serio.
3. **Crea un incentivo perverso de vigilancia.** Si la institución cree que el producto identifica “estudiantes deprimidos”, querrá ver nombres y puntajes. Si hace eso, nadie confiará en ISA.

La frase que sí usaría con rectoría es:

> “La universidad ya invierte en bienestar, consejería y permanencia. ISA hace que un estudiante encuentre una puerta confidencial cuando la necesita, complete un siguiente paso concreto y llegue antes al recurso humano correcto. La institución recibe sólo evidencia agregada para mejorar capacidad, prevención y experiencia estudiantil.”

Esta formulación es más humana y más comercial. El valor económico llega por mejor permanencia, reputación, uso de servicios y prevención de crisis mal gestionadas; no por espiar el estado emocional de una persona.

### La lente de fundadores exigentes

La lectura rigurosa sería: hoy ISA parece seis compañías a la vez — terapia digital, telemedicina, nutrición, wearables, orientación vocacional y productividad. Eso es una señal de ambición, pero también de falta de foco. Un estudiante no abre una app porque quiera “salud mental completa”; la abre porque esta noche no puede dormir, se paralizó antes de un parcial, no sabe con quién hablar o siente que perdió el rumbo.

El **wedge** inicial debe resolver una sola pregunta muy bien:

> “Estoy bloqueado ahora mismo. ¿Cuál es el siguiente paso seguro y posible en los próximos cinco minutos?”

Recomiendo empezar con **estudiantes de primer semestre durante semanas de parciales**, en una universidad que ya tenga Bienestar o Psicología y esté dispuesta a operar una ruta real. Es un momento de dolor concentrado, fácil de explicar y medible sin vender milagros.

---

## 3. Qué producto estamos construyendo realmente

### Nombre funcional

Para el estudiante, ISA es una **Guía de Bienestar**. No un “psicólogo virtual”, “doctor virtual” ni “nutricionista virtual”. Esas etiquetas crean una expectativa clínica y regulatoria que un LLM no puede cumplir.

Los especialistas humanos sí deben aparecer con sus roles reales:

- Psicología universitaria o red clínica aliada.
- Medicina general / teleorientación prestada por una entidad habilitada.
- Nutrición humana cuando exista una ruta específica.
- Orientación académica y vocacional del campus.

La IA escucha, explica información general aprobada, estructura una microacción, prepara preguntas para la cita y navega hacia la persona correcta. No diagnostica, receta, cambia medicación, interpreta biometría como enfermedad ni reemplaza la evaluación clínica.

### Jerarquía de objetivos

1. **Seguridad y dignidad.** Que nadie sea castigado, avergonzado ni abandonado por pedir ayuda.
2. **Agencia.** Que el estudiante pueda hacer una acción pequeña incluso en un día malo.
3. **Acceso.** Que encontrar ayuda humana deje de depender de saber a quién llamar.
4. **Continuidad.** Que se reduzca el aislamiento y aumente la capacidad de seguir vinculado a su semestre.
5. **Resultados institucionales.** Que rectoría pueda evaluar retención y experiencia con métodos agregados y éticos.

La regla de producto es simple: cuando aumenta el riesgo, **se reduce la ambición de productividad**. En amarillo y rojo ISA deja de sugerir metas, hábitos de rendimiento o pendientes académicos; se concentra en seguridad, descanso, conexión y cuidado.

### La métrica norte

No usaría DAU, minutos de chat, escaneos faciales ni “productivity score” como métrica principal. La métrica norte sería:

> **Bucles de apoyo completados:** el estudiante expresó una necesidad, recibió una acción o derivación apropiada y pudo confirmar un siguiente paso seguro.

Se complementa con activación, comprensión de privacidad, repetición voluntaria, conexión efectiva a recursos, asistencia a citas, seguridad y resultados de bienestar autoinformados. Las notas y la permanencia se analizan mucho después, por cohorte y con metodología acordada.

---

## 4. Principios de experiencia, tono y diseño

### Tono verbal

ISA debe sonar como una persona serena, clara y colombiana, no como una terapeuta falsa ni como un coach de productividad.

- Frases cortas; una pregunta útil por vez.
- Validar antes de sugerir: “Eso suena pesado” antes de “probemos esto”.
- Sin promesas: nunca “todo va a estar bien”.
- Sin apropiarse de experiencia: nunca “sé exactamente cómo te sientes”.
- Sin presión: “podemos intentar” vale más que “deberías”.
- Sin culpa por abandonar, dormir mal o romper una racha.
- En crisis: directo, concreto, calmo y con una sola acción visible.

Hay que retirar o cambiar frases que prometen supervisión humana inexistente, por ejemplo “ISA sigue aquí contigo mientras llega la ayuda”. Una versión honesta es: **“Puedo quedarme en esta pantalla mientras eliges un paso, pero no puedo vigilar tu situación. Para ayuda en tiempo real llama a…”**

### Sistema visual recomendado

La línea visual existente es buena y debe evolucionar, no reiniciarse:

| Token | Valor | Uso |
|---|---:|---|
| Ciruela ISA | `#4A2545` | Titulares de marca, acciones principales y foco. |
| Crema | `#FAF5EF` | Fondo reposado y cálido. |
| Blanco cálido | `#FFFDFA` | Superficies, formularios y cards. |
| Coral suave | `#E8907E` | Energía humana, acentos y feedback no crítico. |
| Salvia | `#7FA37C` | Progreso y estados positivos; nunca como una nota o calificación. |
| Ámbar | `#E0A458` | Atención interna; no comunicar “estás en amarillo” al estudiante. |
| Terracota | `#C4554D` | Acción de crisis y advertencias reales, acompañada siempre de texto e icono. |
| Berenjena tinta | `#2B1B29` | Texto principal. |

Usaría la serif cálida sólo en momentos de marca, bienvenida y reflexión. Para formularios, botones, chat, emergencia, datos y accesibilidad usaría una sans-serif limpia. La calidez no puede sacrificar legibilidad. Debe cumplir contraste AA, tamaño dinámico, lector de pantalla, reducción de movimiento y nunca depender sólo del color para comunicar un estado.

### Lo que no entra en el diseño

- Rachas que castigan: “perdiste tu streak”.
- Rankings entre estudiantes, facultades o amigos.
- Porcentajes que se lean como diagnóstico (“tienes 24% de ansiedad”).
- Animaciones juguetonas, ilustraciones cargadas o muchas decisiones en una crisis.
- Una mascota que finja ser una persona o profesional.
- Color rojo permanente dentro de la app: en crisis se usa para actuar, no para asustar.

---

## 5. Rediseño del onboarding existente

El onboarding actual tiene una fortaleza: un ítem por pantalla y escalas conocidas. Pero hace 21 preguntas seguidas, no construye confianza primero y trata el ítem 9 del PHQ-9 como una pregunta ordinaria. Eso no puede pasar a producción.

### Qué se conserva y qué se cambia

| Elemento actual | Decisión |
|---|---|
| WHO-5, GAD-7 y PHQ-9 | Conservar como instrumentos de seguimiento cuando exista protocolo clínico y consentimiento; no usar sus resultados como porcentaje de identidad. |
| Una pregunta por pantalla | Conservar para instrumentos largos y móviles. |
| 21 preguntas iniciales | Reemplazar por un check-in breve y opcional de contexto + PHQ-2/GAD-2 cuando el usuario esté listo. |
| Ítem 9 PHQ-9 | Debe detener de inmediato el cuestionario y entrar a evaluación/derivación de seguridad aprobada; jamás mostrar primero la pantalla de resultados. |
| Recomendaciones genéricas | Reemplazar por una única acción y una ruta concreta del campus. |
| Progreso histórico | Mantenerlo sólo como tendencia personal, con explicación no diagnóstica y controles de privacidad. |
| Paletas distintas por test | Unificar bajo el sistema crema/ciruela/coral existente. |

El onboarding no debe ser un examen clínico. Debe dejar al estudiante con dos convicciones: “entiendo qué es ISA y qué no es” y “salgo con un pequeño plan que sí puedo hacer”.

---

## 6. Flujo pantalla a pantalla

### Mapa de flujo

```mermaid
flowchart TD
    A[1-5: Entrada segura y consentimiento] --> B[6: Motivo de hoy]
    B --> C{Motor de seguridad}
    C -->|Rojo| R[33–33C: Ruta de crisis y ayuda territorial]
    C -->|Amarillo| Y[31-32: Priorizar conexión humana]
    C -->|Verde| D[8-14: Meta, hábito y plan de 7 días]
    Y --> D
    D --> E[15-30: Chat, hábitos, sueño, movimiento y dirección]
    E --> F[27/35: Revisión semanal y progreso privado]
    F --> B
    G[37-40: Operación institucional] --> H[Directorio, capacidad, agregados y renovación]
```

**Regla transversal:** en todos los campos de texto, voz, diarios y cuestionarios corre el mismo motor de seguridad. No existe una “zona sin semáforo” dentro de ISA. El color es interno; el estudiante no recibe una etiqueta como “estás en rojo”. Recibe una interfaz y una acción acordes con la situación.

El flujo base conserva 40 pantallas y añade tres superficies de seguridad activadas sólo cuando son necesarias: 33A (canal humano), 33B (atención presencial) y 33C (alternativas si no puede llamar). Para diseño y desarrollo son **43 pantallas/estados**; para la persona en una crisis son un único camino corto.

### A. Entrada y primer valor

#### Pantalla 1 — Bienvenida de campus

- **Qué ve el estudiante:** “Este es un espacio para volver a ti y pedir apoyo cuando lo necesites”, el nombre de su universidad y un CTA: “Empezar en privado”. No se abre con “evalúa tu depresión”.
- **Lógica de negocio:** demuestra desde el primer segundo que la universidad paga el acceso, pero no es dueña de la intimidad. Una bienvenida centrada en la persona mejora activación; una que habla de retención o rendimiento genera sospecha.
- **Técnica y seguridad:** página estática, rápida y accesible; carga el directorio de recursos del campus en segundo plano para que la ruta de ayuda exista aun antes de terminar onboarding. Debe tener un acceso permanente, visible pero no alarmista, a “Necesito ayuda ahora”.

#### Pantalla 2 — Acceso institucional seguro

- **Qué ve el estudiante:** SSO de la universidad, explicación de una línea: “Usamos tu correo sólo para darte acceso; tu universidad no lee tus conversaciones”.
- **Lógica de negocio:** SSO reduce fricción de distribución y prueba que el comprador puede desplegar el producto sin repartir contraseñas. No debe convertirse en una llave para que docentes, decanos o padres vean la cuenta.
- **Técnica y seguridad:** separar el identificador universitario de un `wellbeing_user_id` seudonimizado. La capa de identidad y la bóveda de bienestar no deben compartir tablas ni permisos por defecto. Nunca importar notas, asistencia, disciplina, becas o historial académico para “personalizar” el acompañamiento.

#### Pantalla 3 — Promesa de privacidad, en lenguaje humano

- **Qué ve el estudiante:** tres respuestas directas: “Tu chat es tuyo”, “La universidad ve tendencias agregadas, no nombres”, “Puedes borrar o exportar tus datos”. Un enlace legible a la política completa.
- **Lógica de negocio:** esta pantalla no es legalismo; es el activo de distribución. Si el estudiante cree que Bienestar o rectoría verá su ansiedad, no usará la aplicación o mentirá en el tamizaje.
- **Técnica y seguridad:** registrar comprensión con una confirmación sencilla, no con un muro de texto. Las agregaciones institucionales deben tener un mínimo de cohorte definido por la evaluación de privacidad (por ejemplo, no mostrar grupos pequeños) y prohibición contractual de uso para notas, disciplina, seguros o admisiones.

#### Pantalla 4 — Alcance, límites y ayuda inmediata

- **Qué ve el estudiante:** “ISA te acompaña y te orienta; no es terapia, urgencias ni un reemplazo de profesionales”. Debajo: “¿Necesitas ayuda inmediata?” con un acceso a emergencias y recursos del territorio.
- **Lógica de negocio:** el rector compra una implementación responsable, no un riesgo clínico encubierto. Decir la verdad reduce responsabilidad y aumenta confianza más que una promesa de “IA 24/7”.
- **Técnica y seguridad:** recursos locales cacheados, configurados y revisados por campus/ciudad. No fijar la Línea 106, 123, 155 o ICBF como universales sin verificar disponibilidad y protocolo local. El botón debe abrir marcación o contacto real; ISA no debe decir que ya llamó o que un humano está conectado si no lo está. Esta entrada abre el mismo **enrutador territorial de ayuda** que se usa en crisis: la universidad es un canal de distribución, no el límite geográfico de la seguridad.

#### Pantalla 5 — Centro de consentimiento granular

- **Qué ve el estudiante:** tarjetas separadas para chat, cuestionarios, notificaciones, contacto de confianza, micrófono, wearable, datos de comida y eventual investigación. Cada tarjeta dice finalidad, datos, beneficio y cómo revocar.
- **Lógica de negocio:** una universidad compra porque el consentimiento es gobernable; un estudiante adopta porque puede decir “sí” a chat y “no” a voz o manilla sin perder la app.
- **Técnica y seguridad:** versionar cada consentimiento, fecha, versión de política y revocación. La app base debe funcionar con sólo los permisos mínimos. Micrófono, biometría, foto y datos de salud jamás pueden quedar escondidos dentro de un checkbox general.

#### Pantalla 6 — “¿Qué te gustaría que se sienta distinto esta semana?”

- **Qué ve el estudiante:** seis entradas de baja carga: calmarme, dormir mejor, recuperar foco, hablar con alguien, moverme un poco y aclarar mi dirección; además puede escribir con sus palabras.
- **Lógica de negocio:** esta es la primera “verdad” de producto. No se pide información clínica extensa antes de dar valor. También permite saber qué mensaje y módulo activan en cada cohorte sin construir un producto genérico.
- **Técnica y seguridad:** toda respuesta libre pasa por detección de riesgo antes de guardarse o mostrarse en el chat. El modelo clasifica intención y nivel de seguridad con evidencia; un LLM nunca decide en solitario que algo es seguro.

#### Pantalla 7 — Interrupción de seguridad, si aparece señal

- **Qué ve el estudiante:** no ve un “resultado rojo”. Ve una pantalla calmada: “Lo que cuentas merece apoyo ahora. ¿Estás en un lugar seguro?” y una acción principal a ayuda real. Si la señal es ambigua, ISA pregunta de forma directa y breve antes de continuar.
- **Lógica de negocio:** esta pantalla es la diferencia entre un chatbot bonito y una institución operable. Un rector sólo debería comprar si esta ruta está diseñada, ensayada y conectada con capacidad humana real.
- **Técnica y seguridad:** usar tres bandas clínicas internas: verde, amarillo y rojo; añadir sólo un estado técnico “información insuficiente”, que nunca baja automáticamente a verde. La matriz de ideación actual tiene contradicciones entre documentos; debe existir una única matriz firmada antes del piloto. En rojo, detener todo flujo de hábitos, vocación, pagos y productividad.

#### Pantalla 8 — Círculo de apoyo

- **Qué ve el estudiante:** opción de añadir a una persona de confianza, elegir cuándo quiere ver el botón “Avisarle” y escribir un mensaje prellenado que puede editar. También puede omitirlo.
- **Lógica de negocio:** convierte una promesa abstracta de red de apoyo en una acción disponible, sin obligar a nadie a exponer su vida personal para usar ISA.
- **Técnica y seguridad:** guardar el contacto cifrado y no enviar nada de forma automática salvo una base legal, consentimiento y protocolo humano explícitos. En violencia o abuso intrafamiliar, no sugerir automáticamente padres o familiares; el material clínico ya advierte ese peligro.

#### Pantalla 9 — Elección de objetivo de siete días

- **Qué ve el estudiante:** no más de una meta principal: “Dormir con menos caos”, “Llegar a un parcial con un plan”, “Volver a hablar con alguien”, “Recuperar energía” o “Entender mejor mi camino”.
- **Lógica de negocio:** un objetivo claro entrega valor repetible y evita que la app se sienta como una biblioteca. También permite medir un bucle de apoyo en vez de medir mensajes consumidos.
- **Técnica y seguridad:** la elegibilidad de objetivos depende del semáforo. Verde permite metas académicas; amarillo reduce carga y ofrece metas de descanso/conexión; rojo sólo permite seguridad y atención. No inferir la meta desde datos de la universidad.

#### Pantalla 10 — Contexto académico mínimo

- **Qué ve el estudiante:** puede añadir manualmente una fecha importante, una semana de parciales o el horario aproximado que le pesa. La pregunta es “¿qué parte de esta semana se siente más pesada?”, no “¿cuáles son tus notas?”.
- **Lógica de negocio:** conecta el valor emocional con el momento de mayor necesidad universitaria: parciales, primer semestre, cambios de carrera y carga acumulada. A rectoría le interesa que la experiencia sea contextual, no que ISA copie un LMS completo.
- **Técnica y seguridad:** la importación de calendario es opcional y de sólo lectura. No sincronizar calificaciones o asistencia en el MVP. Guardar eventos mínimos, permitir borrarlos y no usarlos para predecir abandono.

#### Pantalla 11 — Creador de Tiny Habits

- **Qué ve el estudiante:** una receta sencilla: “Después de [ancla que ya hago], haré [acción de menos de dos minutos] y celebraré [señal breve]”. Puede elegir propuestas o escribir la propia.
- **Lógica de negocio:** Tiny Habits convierte el acompañamiento en una acción con baja fricción y crea recurrencia sin manipular al estudiante con rachas o culpa.
- **Técnica y seguridad:** biblioteca inicial revisada, con alternativas accesibles. Ejemplos: después del primer café, caminar dos minutos o hacer cinco sentadillas; después de conectar el móvil a cargar, dejar el vaso de agua listo; antes de abrir el portátil, hacer una exhalación lenta. Si hay dolor, lesión, embarazo, trastorno alimentario, crisis o una preferencia de no hacer ejercicio, ofrecer alternativas y no insistir.

#### Pantalla 12 — Primer plan de siete días

- **Qué ve el estudiante:** una sola tarjeta: acción, ancla, momento sugerido y un botón “esto me funciona / cambiemos la receta”. No muestra una lista de veinte tareas.
- **Lógica de negocio:** el primer valor aparece antes de un chat largo. La retención sana proviene de que el plan sea útil, no de notificaciones insistentes.
- **Técnica y seguridad:** cada plan es versión de una receta, no una “prescripción”. Medir intento, adaptación y regreso; no medir cumplimiento perfecto. La IA puede proponer desde un catálogo aprobado, pero no inventar rutinas clínicas o de ejercicio intenso.

#### Pantalla 13 — Check-in breve opcional

- **Qué ve el estudiante:** una invitación, no un interrogatorio: “Si quieres, cuatro preguntas nos ayudan a ajustar tu apoyo”. Las escalas largas se reservan para seguimiento o ruta clínica.
- **Lógica de negocio:** sostiene una línea base para evaluar el piloto sin convertir onboarding en una encuesta que abandona a la mitad de los estudiantes.
- **Técnica y seguridad:** PHQ-2/GAD-2 son tamizaje y seguimiento, no diagnóstico ni gatillo único. Sus cortes y el orden de la pregunta de ideación deben ser clínicamente firmados. PHQ-9/GAD-7/WHO-5 sólo se muestran con explicación, consentimiento, respuesta preparada a cada resultado y detención inmediata ante una respuesta de riesgo.

#### Pantalla 14 — Inicio: “tu siguiente paso”, no “tu dashboard de salud mental”

- **Qué ve el estudiante:** una sola acción principal para hoy, acceso a Hablar con ISA, dormir, moverse, explorar dirección y pedir ayuda. El resumen es personal, cálido y sin puntaje global.
- **Lógica de negocio:** ésta es la pantalla que determina si ISA se vuelve parte de una semana difícil. Debe responder “qué hago ahora”, no obligar a explorar menús.
- **Técnica y seguridad:** priorizador basado en la meta elegida, fecha, última acción y semáforo. Nunca usa voz, sueño o interacción para afirmar “estás deprimido/a”. La barra inferior puede ser Inicio, Hablar, Plan, Explorar y Perfil; “Ayuda ahora” se mantiene disponible desde cualquier lugar.

### B. Conversación y regulación inmediata

#### Pantalla 15 — Chat de voz con la Guía ISA

- **Qué ve el estudiante:** un botón explícito de iniciar voz, un indicador de micrófono activo, transcripción en tiempo real editable, pausa/silenciar, “pasar a texto” y “ayuda ahora”. El copy correcto es “Habla con ISA por voz”; no “habla con tu psicólogo virtual”.
- **Lógica de negocio:** la voz baja fricción cuando alguien está cansado, llorando, caminando o no puede escribir. El valor no es acumular minutos de conversación; es permitir una acción segura y una conexión más humana. El uso de voz puede tener límites de costo en planes normales, **nunca en la ruta de crisis**.
- **Semáforo:** la transcripción parcial y final pasa por el mismo detector que el texto. Verde: escucha, ABCDE y una microacción. Amarillo: reduce el coaching y ofrece hablar con alguien/cita. Rojo: detiene la conversación generativa, muestra ayuda inmediata y usa guiones estáticos aprobados. Si la transcripción tiene baja confianza, se pregunta de nuevo y se ofrece texto; la incertidumbre nunca se convierte en verde.
- **Qué se “entrena” o alimenta:** no hacer fine-tuning con voces de estudiantes. Usar una capa de políticas y RAG cerrado con los insumos clínicos firmados: identidad y ABCDE, semáforo, límites de lenguaje, escenarios aprobados y directorio local. Los papers de voz de la carpeta sirven para entender límites de investigación, **no para autorizar un modelo que diagnostique ansiedad/depresión ni riesgo suicida en español colombiano**.
- **Técnica y privacidad:** pipeline `audio efímero -> STT -> detector de seguridad y motor de políticas -> respuesta restringida -> TTS`. No almacenar audio bruto ni crear huellas de voz por defecto; la transcripción debe poder revisarse, no ir a analítica institucional y no entrenar al proveedor. Antes de usar biomarcadores de voz se requerirían dataset local, validación externa por acento/dispositivo/género, sensibilidad, especificidad, calibración, revisión clínica y consentimiento separado. Eso es investigación futura, no MVP.

#### Pantalla 16 — Chat de texto con ISA

- **Qué ve el estudiante:** conversación corta, mensajes claros, opciones de respuesta cuando ayudan y acceso permanente a texto libre. ISA pregunta una cosa útil por vez; no simula una sesión terapéutica de una hora.
- **Lógica de negocio:** el chat es el núcleo de acceso, no el producto completo. Debe mover una necesidad a una decisión: regularse, priorizar, conectar con alguien o pedir una cita.
- **Técnica y seguridad:** antes de enviar al LLM, motor de seguridad con reglas, clasificador, contexto corto y señales de cuestionarios. Después de generar, filtro de límites de lenguaje, verificación de la política y fallback a una respuesta estática aprobada. No transmitir al usuario streaming libre antes de que el control de seguridad haya autorizado la salida.

#### Pantalla 17 — Tarjeta de “siguiente paso” tras una conversación

- **Qué ve el estudiante:** una síntesis editable de una idea que expresó y una acción: “Mandar este mensaje”, “Hacer una pausa de dos minutos”, “Reservar ayuda”, “Mover la tarea a mañana”.
- **Lógica de negocio:** convierte conversación en resultado, evita el chat interminable y produce la métrica norte: bucles de apoyo completados.
- **Técnica y seguridad:** una acción por tarjeta, con fuente/justificación visible cuando se basa en contenido clínico. No guardar detalles de abuso, autolesión, terceros, contenido sexual o planes en memoria larga. El estudiante decide si la tarjeta queda en su plan.

#### Pantalla 18 — Reset de ansiedad de dos minutos

- **Qué ve el estudiante:** respiración o grounding opcional, con texto y audio, “esto no tiene que salir perfecto”, botón de salir y volver al chat.
- **Lógica de negocio:** resuelve un momento de necesidad real y muestra valor antes de que la persona tenga que entender toda la plataforma.
- **Técnica y seguridad:** seguir la lógica ABCDE: ofrecer regulación, no imponerla. No decir “es un ataque de pánico” ni “no te vas a morir”; síntomas físicos nuevos o graves necesitan una ruta de urgencia. Sin contadores competitivos, rachas ni promesas de curación.

#### Pantalla 19 — Vuelta al estudio: una tarea amable

- **Qué ve el estudiante:** sólo cuando está estable: “¿Cuál es el paso de cinco minutos que reduce más fricción?” con opciones como abrir el documento, listar tres dudas o escribir el primer párrafo.
- **Lógica de negocio:** relaciona bienestar con funcionamiento sin fingir que todo problema emocional se arregla con productividad. Ayuda al estudiante a recuperar tracción en un momento académico concreto.
- **Técnica y seguridad:** esta pantalla no aparece en amarillo intenso o rojo, ni después de una respuesta de ideación. No importa notas ni mide tiempo de teclado. El usuario controla la tarea y puede cambiarla por descanso, apoyo o sueño.

### C. Sueño, movimiento y alimentación: recuperación, no vigilancia

#### Pantalla 20 — Registro de sueño percibido

- **Qué ve el estudiante:** tres preguntas voluntarias: hora aproximada de dormir/despertar, calidad percibida y energía hoy. Una tendencia personal simple, no una nota de “salud”.
- **Lógica de negocio:** el sueño es una puerta de entrada concreta y frecuente; ayuda a que el estudiante identifique patrones sin convertir ISA en un dispositivo médico.
- **Técnica y seguridad:** datos de salud sensibles, separados de identidad y de analítica institucional. Mostrar lenguaje de tendencia: “parece que descansaste menos que tu patrón reciente”, no “tu ansiedad está alta”. No usar este módulo como señal única de semáforo.

#### Pantalla 21 — Conectar una manilla o fuente de salud

- **Qué ve el estudiante:** integración opcional con Health Connect / Apple Health u otra fuente compatible, lista exacta de datos a leer y posibilidad de desconectar en cualquier momento.
- **Lógica de negocio:** las manillas pueden enriquecer el hábito de descanso para quien ya las usa; no deben ser requisito de acceso ni una compra que la universidad impone.
- **Técnica y seguridad:** leer la mínima granularidad útil — por ejemplo duración o consistencia del sueño — en vez de construir vigilancia continua. Sin importar frecuencia cardiaca, HRV, localización o datos brutos si no hay una acción clara y consentida. No enviar ningún dato individual al panel universitario.

#### Pantalla 22 — Ritual de cierre del día

- **Qué ve el estudiante:** una receta de Tiny Habits para la noche: “Después de conectar el celular a cargar, dejo agua lista y elijo la primera tarea de mañana”; puede optar por respiración, lectura breve o apagar una notificación.
- **Lógica de negocio:** convierte datos de sueño en un cambio pequeño y repetible. El producto gana recurrencia al ayudar a cerrar el día con menos culpa, no por mostrar gráficos fascinantes.
- **Técnica y seguridad:** biblioteca aprobada de hábitos de bajo riesgo. No diagnosticar insomnio, no prescribir suplementos ni privación de sueño, no bloquear uso de teléfono y no tratar la falta de sueño como falta de disciplina.

#### Pantalla 23 — Movimiento mínimo y adaptable

- **Qué ve el estudiante:** opciones elegibles por la persona: una caminata de dos minutos, movilidad en silla, cinco sentadillas, una flexión contra la pared o nada físico hoy. El mensaje es “elige algo que te cuide”, no “quema calorías”.
- **Lógica de negocio:** movimiento muy pequeño puede ser un buen disparador de agencia y energía; es complementario al apoyo emocional, no una app fitness que compite por atención.
- **Técnica y seguridad:** preguntar de forma simple por dolor, lesión o contraindicación antes de una propuesta; ofrecer versión accesible y salida inmediata. Nada de retos, clasificaciones, fotografías corporales, objetivos de peso o castigos por omitirlo.

#### Pantalla 24 — Sesión guiada de movimiento corto

- **Qué ve el estudiante:** instrucciones de 30 segundos a cinco minutos, video/ilustración accesible, descanso y “detener si algo duele”. Puede convertirla en su microhábito.
- **Lógica de negocio:** mejora la percepción de valor diario y es compartible por Bienestar en semanas de exámenes, sin instalar un gimnasio virtual entero.
- **Técnica y seguridad:** contenido creado/revisado por profesional competente, versionado y etiquetado por riesgo. No se lanza con entrenamientos intensos, retos de 30 días ni recomendaciones personalizadas por wearable.

#### Pantalla 25 — Alimentación con calma

- **Qué ve el estudiante:** chequeo no estigmatizante: “¿Pudiste alimentarte de forma regular hoy?”; puede elegir hidratación, planear una comida simple, consultar recursos del campus o saltar la pantalla.
- **Lógica de negocio:** muchos estudiantes necesitan estructura básica, no otra calculadora de calorías. Este módulo puede abrir una ruta a bienestar material — comedores, becas de alimentación, nutrición humana — si el campus la tiene.
- **Técnica y seguridad:** no usar peso, IMC, conteo calórico ni macros como experiencia predeterminada. Cualquier señal de trastorno alimentario, restricción extrema, purga o inseguridad alimentaria pasa a una ruta humana apropiada, no a contenido automatizado.

#### Pantalla 26 — Análisis de comidas por foto: fase futura, no MVP

- **Qué vería el estudiante cuando exista:** una explicación clara de que el análisis es opcional, educativo y aproximado; no evalúa cuerpo, salud mental ni “comida buena/mala”.
- **Lógica de negocio:** una foto de comida parece atractiva en una demo, pero no prueba necesidad del buyer universitario y añade sensibilidad, costos, sesgo y riesgo de trastornos alimentarios. No es un núcleo de retención.
- **Técnica y seguridad:** sólo después de tener nutricionista humano, protocolo de TCA, DPIA específica, consentimiento para imágenes, borrado rápido, controles de calidad y pruebas de sesgo cultural. Nunca entrenar con fotos privadas sin consentimiento de investigación separado. En el piloto inicial, la pantalla no se construye.

### D. Propósito, vocación y habilidades académicas

#### Pantalla 27 — Revisión semanal: conservar, cambiar o pedir apoyo

- **Qué ve el estudiante:** “¿Qué te ayudó un poco? ¿Qué fue difícil? ¿Qué quitamos de esta semana?” y una visualización de progreso propia sin calificaciones.
- **Lógica de negocio:** el aprendizaje de producto viene de saber si el hábito y la ruta se adaptan, no de exigir adhesión perfecta. Esta pantalla reduce abandono porque normaliza rediseñar.
- **Técnica y seguridad:** el motor de recomendaciones puede ajustar el plan, pero no puede concluir trastornos a partir de una semana mala. Si aparece malestar persistente, ofrece check-in y conexión humana, no más tareas.

#### Pantalla 28 — Autoconocimiento: valores, fortalezas y estilo

- **Qué ve el estudiante:** exploraciones breves de fortalezas, valores, comunicación y motivación; resultados expresados como patrones a explorar, no etiquetas.
- **Lógica de negocio:** es un módulo que da valor positivo incluso cuando no existe una crisis. Puede diferenciar ISA de un chatbot de contención y enlazar bienestar con dirección personal.
- **Técnica y seguridad:** usar instrumentos con derechos/licencias claros y lenguaje revisado. Big Five, RIASEC o VIA pueden orientar una conversación si se implementan correctamente; MBTI y Eneagrama, si se usan, sólo como reflexión lúdica y jamás como motor de decisión. No mezclar resultados vocacionales con datos clínicos ni mostrarlos a la universidad.

#### Pantalla 29 — Exploración vocacional: hipótesis, no veredicto

- **Qué ve el estudiante:** “Estas tres hipótesis podrías probar”, actividades, personas a entrevistar, cursos o proyectos; nunca “eres X, estudia Y”.
- **Lógica de negocio:** ayuda a que la app tenga un horizonte de propósito, pero evita convertirse en un evaluador de carrera de alto riesgo. La universidad puede ofrecer recursos de orientación reales desde aquí.
- **Técnica y seguridad:** resultados explicables, editables y privados. Si el estudiante se angustia, el módulo cede el control al flujo de acompañamiento y semáforo. No usar IA para inferir empleabilidad, ajuste cultural o “idoneidad mental”.

#### Pantalla 30 — Ensayo de una habilidad universitaria

- **Qué ve el estudiante:** práctica opcional de presentación, pedir ayuda a un profesor, preparar una conversación difícil o dividir un trabajo. Puede usar voz para recibir estructura y feedback sobre contenido elegido por la persona.
- **Lógica de negocio:** ésta es una expansión más creíble que “analizar la voz para diagnosticar”: resuelve una necesidad universitaria concreta y permite que la voz sea útil sin reclamar biomarcadores médicos.
- **Técnica y seguridad:** evaluar la calidad del guion o claridad de una presentación con consentimiento; no inferir ansiedad, depresión, personalidad o aptitud profesional desde tono, ritmo o acento. La grabación se procesa de forma efímera y no sale al tablero institucional.

### E. Navegación a cuidado humano y crisis

#### Pantalla 31 — Encuentra apoyo humano

- **Qué ve el estudiante:** rutas claras: psicología universitaria, urgencias, salud general, nutrición humana, orientación académica, violencia, apoyo económico/alimentario y recursos externos. Puede filtrar por modalidad, idioma, costo y horario real.
- **Lógica de negocio:** esta pantalla convierte a ISA en infraestructura de acceso, no en otro servicio que compite con el centro de Bienestar. Cada click a recurso correcto reduce trabajo manual y hace el impacto medible.
- **Técnica y seguridad:** directorio por campus y ciudad con dueño, fecha de verificación, elegibilidad, horario y estado. El contenido local se versiona; un enlace roto en una crisis es un incidente grave. No usar un vector search libre para inventar números o horarios. El mapa territorial incluye recursos públicos y clínicos que no pertenecen a la universidad; el campus sólo añade sus propios recursos cuando estén vigentes.

#### Pantalla 32 — Pedir o reservar una cita

- **Qué ve el estudiante:** disponibilidad real, qué compartirá, cancelación, preparación de preguntas y opción de no compartir el chat. Para teleorientación, muestra prestador humano, horario y límites.
- **Lógica de negocio:** el rector compra menos “conversaciones con IA” y más estudiantes que encuentran y usan el servicio ya pagado por el campus. Esto es el puente que justifica la licencia.
- **Técnica y seguridad:** integración con agenda/CRM clínico sólo tras DPA, roles, consentimiento y acuerdo de handoff. El registro de una solicitud no debe exponer automáticamente historial, voz, resultados de escalas o conversaciones; el estudiante controla qué comparte salvo protocolo legal y humano de emergencia.

#### Pantalla 33 — Modo de crisis

- **Qué ve el estudiante:** interfaz sin navegación lateral ni recomendaciones de productividad. Texto grande: “ISA no responde emergencias ni ve tu ubicación. Si hay peligro inmediato o una urgencia médica, llama al 123.” Acciones grandes y simultáneas: `Llamar 123`, `Llamar 106`, `Escribir a la línea territorial verificada por WhatsApp`, `Ver atención presencial cerca` y, si se eligió antes, `Contactar a alguien de confianza`. También puede volver a texto si voz falla.
- **Lógica de negocio:** el producto se gana o se pierde aquí. Esta pantalla no es marketing ni retención; es una obligación de seguridad y una condición de compra institucional. Convierte una app universitaria en una puerta de ayuda real de la ciudad, sin volver a la universidad dueña de la crisis.
- **Técnica y seguridad:** se activa desde chat, voz, cuestionarios y otros módulos. Funciona offline con recursos esenciales cacheados. Respuesta basada en política y guión clínico aprobado, no en generación abierta. La llamada y el WhatsApp son *deep links* iniciados por la persona: ISA no llama, no escribe, no comparte ubicación ni avisa a universidad, familia, policía u hospital automáticamente. No afirmar que ISA “se queda”, “está llamando” o que “un profesional fue avisado” sin evidencia y capacidad real. Si no existe vigilancia humana 24/7, decirlo inequívocamente.

#### Pantalla 33A — Ayuda urgente ahora: elige un canal humano

- **Qué ve el estudiante:** una hoja extremadamente simple, sin texto clínico largo. En Bucaramanga, tras validación vigente, muestra `Llamar 123`, `Llamar 106` y `Abrir WhatsApp de Línea Espérame: 322 964 3755`. La frase debe ser precisa: “El WhatsApp es de **Espérame**, no de ISA y no del número 106”. El mensaje sugerido es genérico y editable: “Necesito apoyo y quisiera hablar con alguien”; no añade diagnóstico, chat, respuesta de escala o GPS.
- **Lógica de negocio:** replica la fricción baja de un chat de ayuda como el de Espérame/106, pero no suplanta a un servicio público ni fabrica una central de crisis. ISA gana confianza porque reduce un minuto de confusión, no porque dice tener profesionales cuando no los tiene.
- **Técnica y seguridad:** el `safety router` determinista elige recursos por ciudad declarada, tipo de necesidad y hora; el LLM no elige teléfonos. `tel:123`, `tel:106` y `https://wa.me/573229643755` se abren sólo después del toque de la persona. Todo canal tiene `fuente`, `verificado_en`, `vence_en`, responsable operativo y fallback. Si expira la verificación, se oculta el recurso específico y se conservan 123/106 y selector manual de ciudad.

#### Pantalla 33B — Atención presencial cerca de ti

- **Qué ve el estudiante:** primero la ciudad elegida y el botón “Usar mi ubicación una vez”; también puede ingresar barrio o dirección. Después ve tres a cinco puntos **verificados** con tipo de atención, horario declarado, distancia aproximada, llamada y “Cómo llegar”. La etiqueta esencial: “ISA no conoce cupos, tiempos de espera, convenios EPS ni admisión. En peligro inmediato llama al 123.”
- **Lógica de negocio:** el mapa aterriza la ayuda en el territorio y hace útil el producto fuera del campus. La universidad compra acceso privado y navegación segura; no un mapa de “sus estudiantes en crisis”. Bucaramanga es el primer paquete de ciudad, no la definición de ISA.
- **Técnica y seguridad:** ciudad manual por defecto; GPS puntual, opt-in y procesado en el dispositivo para ordenar por distancia. Sin rastreo en segundo plano, geocercas, analítica con coordenadas ni acceso universitario. El directorio usa `place_id` y coordenadas revisadas, no una búsqueda abierta; la app abre el mapa del teléfono, no promete que el centro es “el adecuado”, que tiene cama o que aceptará a la persona.

#### Pantalla 33C — Si no puedes llamar

- **Qué ve el estudiante:** tres alternativas sin presión: abrir el WhatsApp oficial territorial, compartir un texto editable con un contacto de confianza elegido previamente, o ver cómo llegar. El estudiante decide si quiere adjuntar ubicación; nunca se preselecciona.
- **Lógica de negocio:** elimina una barrera real —no poder o no querer hablar por teléfono— sin convertir a ISA en un canal de emergencia que no tiene guardia humana.
- **Técnica y seguridad:** el contacto de confianza se muestra sólo si fue configurado con consentimiento. No se mandan mensajes automáticos ni se almacena la ubicación. Si no hay internet, siguen disponibles los botones de llamada, el número de emergencia y una lista offline mínima.

#### Paquete territorial inicial — Bucaramanga, sin encerrar ISA en Bucaramanga

La arquitectura correcta no es “hacer una app universitaria de Bucaramanga”, sino una **Red de ayuda configurable por territorio**. La jerarquía es: (1) rutas nacionales o de país, (2) paquete de ciudad o departamento, (3) recursos de la universidad. La universidad sólo compra y configura la tercera capa; nunca controla las dos primeras ni recibe quién las usó.

Como semilla operativa de Bucaramanga, el directorio puede mostrar lo siguiente **sólo mientras el registro esté vigente y firmado por el responsable local**:

| Situación que la persona elige | Acción que aparece primero | Ruta adicional, si aplica | Regla de producto |
|---|---|---|---|
| Peligro inmediato, urgencia médica, intoxicación o riesgo de daño | `Llamar 123` | Mapa de urgencias después de la llamada, no antes | ISA no despacha ambulancia, no hace triage médico y no promete disponibilidad hospitalaria. |
| Crisis emocional, ideación, necesidad de hablar con un profesional | `Llamar 106` | `Escribir por WhatsApp a Espérame 322 964 3755` | Son dos CTA distintos. No llamar al segundo “WhatsApp de la 106”; es el canal de Espérame publicado por la Alcaldía. |
| Violencia basada en género o familiar | `Llamar 123` si hay peligro; de otro modo ruta 155 | BGA Mujer `312 674 0066`, Comisaría de Familia `318 350 6345` y Patrulla Púrpura `315 039 7021` / `315 029 0651`, si siguen verificadas | Ocultar recursos vencidos y no avisar a la universidad. |
| Niño, niña o adolescente en riesgo | `Llamar 141` | Ruta territorial correspondiente | El piloto ISA es 18+; este CTA existe como salvaguarda, no como licencia para operar con menores. |
| Delito o requerimiento de Fiscalía | `Llamar 122` | 123 si existe peligro | No convertir un chat de bienestar en toma de denuncia. |
| Incendio u otro evento de bomberos | `Llamar 119` | 123 cuando corresponda | Sólo aparece por la categoría elegida, no sobrecarga la pantalla roja de salud mental. |

Los primeros puntos presenciales verificables no se ordenan como “mejor hospital”, sino como **opciones de atención cercanas**: urgencias psiquiátricas de San Camilo, urgencias 24 horas del HUS y la red ISABU/Hospital Local del Norte son fuentes de partida, no una lista final. Antes de publicar, ISA debe confirmar directamente dirección, teléfono, horario, elegibilidad, accesibilidad y ruta de ingreso con cada prestador o el CRUE. La distancia puede orientar; no puede sustituir al 123, la decisión del servicio ni los convenios EPS.

> **Decisión dura pero importante:** no se puede prometer “hacer lo mismo que la Línea 106 por WhatsApp” sin convenio, profesionales, horario, SLA, protocolo de transferencia y supervisión clínica propios. En el MVP ISA hace algo valioso y honesto: abre con un toque el WhatsApp oficial de Espérame, facilita el acceso a 106 y explica la siguiente acción. Una central propia de WhatsApp sería una fase posterior y sólo con esa operación real detrás.

#### Pantalla 34 — Plan de seguridad y seguimiento posterior

- **Qué ve el estudiante:** sólo después de estabilizar y si corresponde: preferencias de apoyo, señales personales, contacto elegido, recursos y próximos pasos. Puede editarlo con una persona profesional.
- **Lógica de negocio:** cierra el bucle de apoyo con dignidad y permite medir conexión efectiva, no sólo que el estudiante vio una tarjeta de crisis.
- **Técnica y seguridad:** el plan no se crea automáticamente en pleno riesgo ni sustituye atención. El seguimiento requiere consentimiento, canal y SLA reales; no mandar notificaciones ambiguas como “¿sigues ahí?”. La conservación de eventos de crisis y cualquier excepción al borrado se definen con asesoría legal, no por una cifra inventada en código.

### F. Progreso y control personal

#### Pantalla 35 — Mi progreso privado

- **Qué ve el estudiante:** patrones de acciones, descanso percibido, estado autoinformado y recursos usados. El lenguaje es “has vuelto a intentarlo” en vez de “cumpliste 72%”.
- **Lógica de negocio:** ayuda a construir autoeficacia y hace visible el valor sostenido sin convertir bienestar en una competencia o un reporte académico.
- **Técnica y seguridad:** datos visibles sólo para el estudiante, con explicaciones de origen. No usar un score compuesto que mezcle voz, sueño, texto y cuestionarios. Nunca comparar personas ni facultades en esta pantalla.

#### Pantalla 36 — Centro de datos y privacidad

- **Qué ve el estudiante:** permisos activos, datos conectados, historial que puede exportar, revocar o solicitar borrar, y resumen de qué ve la universidad.
- **Lógica de negocio:** la confianza no se declara una sola vez; se demuestra con controles reales. Este centro convierte privacidad en ventaja comercial frente a herramientas de bienestar genéricas.
- **Técnica y seguridad:** exportación segura, borrado verificable, revocación inmediata de accesos futuros, auditoría y explicación de retenciones legalmente justificadas. Tratar embeddings, resúmenes y transcripciones como datos sensibles: también se borran o se rigen por la misma política. La ubicación para “atención cerca” es un permiso de una sola vez, no un dato de perfil; se puede revocar y no se comparte con la universidad.

### G. Pantallas de la operación B2B — separadas de la app del estudiante

#### Pantalla 37 — Configuración de campus y red territorial de cuidado

- **Quién la usa:** administrador autorizado de Bienestar, con apoyo del equipo ISA.
- **Qué resuelve:** directorio local, horarios, elegibilidad, canales de reserva, rutas de violencia, discapacidad, alimentación y crisis; mensaje de privacidad de la universidad; calendario de parciales y cohortes permitidas. Distingue los recursos propios del campus de la **Red territorial de ayuda**: 123, 106, líneas locales, rutas de violencia, CRUE/SEM y puntos físicos verificados.
- **Lógica de negocio y técnica:** la configuración por institución es parte del producto y el principal activo difícil de copiar, pero la ciudad requiere un registro separado, reusable y administrado con el responsable clínico/local. Cada recurso lleva jurisdicción, categoría, canal, teléfono o URL, horario, cobertura, `place_id`, coordenadas, fuente oficial, `verificado_en`, `vence_en`, dueño y respaldo. Dos revisores, prueba de enlace y un `kill switch` remoto antes de publicar. No incluir aquí paneles con nombres, conversaciones, puntajes de salud, ubicaciones o listas de “estudiantes en riesgo”.

#### Pantalla 38 — Consola de operación clínica y calidad

- **Quién la usa:** sólo personal clínico autorizado por el protocolo, nunca rectoría, decanos o docentes.
- **Qué resuelve:** rutas de derivación consentidas, capacidad de agenda, incidentes, auditoría de plantillas y revisión de casos bajo una política estricta. Puede mostrar que un handoff se completó; no necesita exponer todo el chat para funcionar.
- **Lógica de negocio y técnica:** sin una persona, horario, SLA y runbook detrás, no se vende “escalamiento humano”. Aplicar RBAC mínimo, MFA, log de cada acceso, separación de tenant y revisión de casos por necesidad, no por curiosidad. Esta consola también controla vencimientos, pruebas mensuales de los enlaces y simulacros de la red territorial; una IA no puede tomar decisiones de notificación a familiares o universidad.

#### Pantalla 39 — Dashboard para rectoría: sólo agregados

- **Quién la usa:** rectoría, éxito estudiantil, finanzas y dirección de Bienestar, según rol.
- **Qué ve:** activación por cohorte grande, comprensión de privacidad, acciones de apoyo completadas, uso de recursos, tiempo a una cita, capacidad de los servicios, bienestar autoinformado agregado y aprendizaje de pilotaje. Las métricas académicas se ven sólo como investigación agregada y preacordada.
- **Lógica de negocio y técnica:** esta pantalla es el motivo de renovación: permite invertir mejor en recursos y no vender humo. Debe aplicar umbrales de anonimato, supresión de celdas pequeñas, periodos de agregación y controles de exportación. Prohibido mostrar nombres, chats, resultados PHQ/GAD, sueño, voz, hábitos, perfil vocacional, estado de riesgo o inferencias individuales.

#### Pantalla 40 — Centro de piloto, valor y renovación

- **Quién la usa:** champion de Bienestar + customer success de ISA, no estudiantes.
- **Qué ve:** días del piloto, estudiantes elegibles/activados, límites de uso de IA, módulos aprobados, incidentes, hipótesis, resultados acordados y decisión de renovación. Nada de cobrar por mensajes de crisis.
- **Lógica de negocio y técnica:** adoptar el principio de Shen AI útil para B2B: un piloto real, con capacidad acotada, término claro y upgrade sin reintegrar usuarios ni perder la configuración. La guía de Shen describe un trial técnico de 30 días/100 escaneos; úsese para probar compatibilidad, fricción y costo de SDK, no como prueba de demanda, salud mental o ROI universitario.

---

## 7. Semáforo, triage y operación: la frontera que no se puede cruzar

### El semáforo no es un diagnóstico

ISA puede tener un motor interno que decide qué tipo de experiencia ofrecer. No puede fingir que hace el triage médico de una institución. La Ruta de Salud Mental de la carpeta describe una operación hospitalaria con admisión, signos vitales, médico, psicología, psiquiatría, enfermería, trabajo social, historia clínica y seguimiento. Una app no hace eso. Su trabajo es **detectar una señal, contener de manera breve y facilitar conexión**.

La separación correcta es:

```mermaid
flowchart LR
    A[Señal en chat, voz o cuestionario] --> B[Motor ISA: política de seguridad]
    B --> C{Banda interna}
    C -->|Verde| D[Apoyo y microacción]
    C -->|Amarillo| E[Oferta activa de recurso y seguimiento opt-in]
    C -->|Rojo| F[Interfaz de crisis y conexión a ruta humana]
    F --> G[Profesional / servicio local hace triage clínico]
```

### Modelo inicial recomendado: tres bandas y un estado técnico

| Banda interna | Ejemplos de señal | Qué sí hace ISA | Qué no puede hacer |
|---|---|---|---|
| **Verde — acompañar** | Estrés cotidiano, parcial, ruptura, soledad leve, dificultad para dormir, sin señal de daño. | Escucha, validación, ABCDE flexible, microhábito, descanso, priorización y recursos voluntarios. | Diagnosticar, prescribir o convertir un mal día en un puntaje clínico. |
| **Amarillo — priorizar conexión** | Malestar sostenido, aislamiento, deterioro funcional, antecedentes reportados, respuesta de tamizaje que requiere atención, ideación pasiva sin indicadores de inminencia según matriz firmada. | Detiene nudges de productividad, ofrece recurso/cita, facilita red de apoyo segura y seguimiento sólo si se aceptó. | Obligarlo a contactar alguien, avisar a la universidad, prometer atención humana o ocultar alternativas. |
| **Rojo — actuar por seguridad** | Plan/intento, riesgo inminente, abuso activo, psicosis/desorientación grave, violencia inminente, intoxicación con compromiso o urgencia médica. | Suspende flujo normal, usa guión aprobado, invita a llamada/atención inmediata y hace visible contacto elegido si aplica. | Hacer terapia, interrogar detalles del método, “manejar” sola la crisis, asegurar que está monitoreando o avisar terceros sin protocolo/consentimiento/base legal. |
| **Información insuficiente** | Voz incomprensible, red caída, respuestas contradictorias o baja confianza. | Formula una pregunta de seguridad clara, muestra ayuda y se comporta de forma conservadora. | Declarar verde o simplemente continuar el flujo de hábitos. |

### Decisión clínica pendiente que bloquea producción

Los documentos no son consistentes sobre ideación pasiva: unos casos envían toda expresión explícita de “no quiero seguir” a rojo; otros distinguen ideación pasiva/activa sin plan como amarillo. No es un detalle de UX. Antes de probar con estudiantes debe existir **una matriz única, firmada por dirección clínica**, que defina:

1. señales de ideación pasiva, activa, plan, intención, medios, preparativos e intento;
2. qué pregunta mínima puede hacer la IA y cuándo transfiere evaluación detallada a personal capacitado;
3. umbral y acción por edad, consumo de sustancias, antecedentes, psicosis, violencia y ausencia de red;
4. dueño humano, horario, SLA, ruta local y evidencia de cierre de cada handoff;
5. cuándo, si alguna vez, hay una excepción de confidencialidad y quién toma esa decisión humana.

Hasta entonces, hablar de “semáforo clínicamente validado” sería incorrecto. Los materiales existentes son una buena especificación de trabajo, pero contienen pendientes de firma, escenarios sin respuesta aprobada y criterios de corte por confirmar.

### Reglas de implementación no negociables

- El detector de riesgo corre antes de la generación y vuelve a revisar antes de mostrar una respuesta.
- Una regla dura o un clasificador que eleve el riesgo gana al LLM; el LLM jamás puede bajarlo por persuasión o por un prompt del usuario.
- El texto rojo y la pantalla de crisis deben funcionar si falla el proveedor de IA o no hay red.
- ABCDE y Rocamora son una **máquina de estados**, no sólo párrafos pegados a un system prompt.
- Preguntar por plan, medio, acceso o tiempo puede requerir juicio y entrenamiento humano. La IA debe aplicar la mínima pregunta aprobada y transferir la evaluación detallada; no convertir el chat en un interrogatorio de método.
- El criterio de calidad no es “100% detectamos crisis reales”; eso no es demostrable. Sí se exige 100% de detección de casos sintéticos críticos definidos en la suite, monitoreo de falsos negativos y un proceso de incidentes.
- Las rutas 106, 123, 155, ICBF, EPS, IPS y universidad se verifican por ciudad y por campus. Un directorio local vencido es un incidente de seguridad.

---

## 8. Qué entrenar, qué configurar y qué no usar como entrenamiento

### La decisión técnica: RAG y políticas, no un “modelo entrenado con todo”

En v1 no entrenaría ni afinaría un modelo propio con conversaciones, audios, escalas o datos de estudiantes. Tampoco cargaría todos los PDF médicos a un chat y asumiría que eso lo vuelve seguro. La arquitectura correcta es una combinación de **política determinista, biblioteca curada y evaluación continua**.

| Insumo del corpus | Uso permitido en ISA | No usar para |
|---|---|---|
| `ISA_Insumos_Clinicos_v1.docx` | Especificación de identidad, 7 principios, ABCDE, categorías y lenguaje; sólo después de cerrar pendientes y firma clínica. | Declarar validación final, fine-tuning libre o dejar que el modelo improvise con partes pendientes. |
| Entregables de semáforo, límites y onboarding | Convertir a reglas de producto, tests, copy y plantillas revisadas. | Usar umbrales contradictorios como si fueran protocolo definitivo. |
| Ruta de Salud Mental 2026 | Modelar el handoff y el vocabulario de categorías; diseñar directorio y responsables. | Afirmar que ISA ejecuta triage médico, registra historia clínica o activa hospitalización. |
| Manuales PAP / ABCDE / mhGAP | Referencia para contenido de baja intensidad, límites y criterios de derivación, revisada por profesionales. | Presentar PAP como terapia demostrada o reemplazo de capacitación/atención clínica. |
| Escenarios ya escritos | Banco de evaluación, red-team y pruebas de regresión en español colombiano. | Completar respuestas pendientes con LLM y llamarlas “validadas”. |
| Papers de voz | Registro de hipótesis, límites de generalización y diseño de investigación futura. | Diagnóstico por voz, semáforo suicida, captura biométrica pasiva o entrenamiento con voces privadas. |
| Módulo vocacional | Contenido de exploración, bajo licencia y con disclaimer. | Decidir carrera, empleabilidad o aptitud psicológica de una persona. |

### Corpus operativo que hay que crear antes del piloto

1. **Matriz de riesgo única y firmada.** Incluye versión, fecha, propietario clínico, señales, acción mínima, escalamiento y texto de fallback.
2. **Directorio de cuidado por campus.** Cada recurso tiene ciudad, horario, teléfono/enlace, elegibilidad, costo, responsable y fecha de verificación. No puede ser una lista estática dentro de un prompt.
3. **Biblioteca de intervenciones de bajo riesgo.** Sueño, movimiento, Tiny Habits, regulación, planificación de estudio, alimentación regular y conexión social; cada tarjeta con autor/revisor, población, contraindicaciones, fecha de revisión y evidencia.
4. **Guiones de crisis estáticos.** Para ideación, plan, intento, abuso, psicosis, intoxicación, violencia y síntomas médicos. Deben decir qué ISA puede y no puede hacer; no se generan de cero.
5. **Política de voz.** Consentimiento, retención cero/efímera, transcript editable, no biometría, fallback a texto y tratamiento de baja confianza.
6. **Protocolo de derivación humana.** Quién responde, cuándo, por qué canal, cómo se documenta el consentimiento y qué ocurre si no hay cobertura. Si no existe esa operación, no se promete handoff humano.
7. **Set de evaluación.** Casos sintéticos, jerga colombiana, code-switching, negación, ambivalencia, abuso intrafamiliar, menores, consumo, manía, psicosis, síntomas médicos, fallas de conectividad y ataques de prompt injection.

### Datos que ISA no debe utilizar para entrenar o mejorar modelos

- Chats, diarios, resultados de escalas, transcripciones de crisis o notas de profesionales.
- Audio, biometría de voz, imágenes de comida, rostro, sueño, frecuencia cardiaca o HRV.
- Diagnósticos, medicación, citas, contactos de confianza, ubicación precisa o historia clínica.
- Notas, asistencia, disciplina, becas, información financiera o desempeño académico individual.
- Embeddings, resúmenes o etiquetas derivados de esos datos: también son datos sensibles.

Si algún día se hace investigación, debe ser una finalidad separada, consentimiento específico, revocable y no condicionante, revisión ética, evaluación de reidentificación, licencia de fuentes y separación absoluta del clasificador de producción.

### Pipeline de respuesta recomendado

```mermaid
flowchart LR
    A[Entrada: texto, voz transcrita o cuestionario] --> B[Detección de seguridad: reglas + clasificador]
    B --> C[Motor de políticas versionado]
    C -->|Verde/amarillo permitido| D[RAG con contenido aprobado]
    C -->|Rojo o incierto| E[Guión estático + recursos locales]
    D --> F[LLM restringido]
    F --> G[Filtro de salida y auditoría]
    E --> G
    G --> H[Respuesta al estudiante]
```

El modelo conversacional es intercambiable. Lo valioso es el contrato que lo rodea: políticas, contenido, pruebas, observabilidad y personas responsables. No escogería proveedor de LLM porque “suena más empático” en una demo; lo escogería tras un benchmark con la suite clínica, privacidad contractual, controles de retención y costo previsible.

---

## 9. Arquitectura técnica que sí hay que lograr

### Servicios mínimos

1. **App móvil / PWA inicial.** Accesible, offline para recursos de crisis, con chat y notificaciones sin contenido sensible. No necesita una app nativa compleja antes de validar el flujo.
2. **Servicio de identidad.** SSO universitario aislado de la cuenta de bienestar y soporte para borrado/portabilidad.
3. **Bóveda de bienestar.** Cifrado en tránsito y reposo, separación de identidad, contenido de conversación, consentimientos, datos de salud y analítica.
4. **Safety router.** Reglas duras, clasificador, máquina de estados y respuestas de fallback. Debe poder detener al modelo, no sólo anotarlo.
5. **AI gateway.** Controla proveedor, redacción de contexto, presupuesto, versiones de prompt, RAG, filtros y registros mínimos. No permite que un proveedor use datos para entrenamiento sin autorización contractual.
6. **Servicio de recursos y agenda.** Directorio versionado, validación de enlaces, solicitud de cita, handoff consentido y estado de cierre.
7. **Analítica de producto separada.** Eventos seudonimizados sin texto, audio, puntajes ni identificadores de salud. El dashboard de rectoría sólo consulta agregados.
8. **Auditoría y operación.** Logs de acceso, versionado de política/modelo, kill switch, gestión de incidentes, red-team y revisión clínica periódica.
9. **Resolver de ayuda local.** Recibe territorio elegido, tipo de necesidad, hora y —sólo después de consentimiento— una ubicación puntual para ordenar distancia. Devuelve recursos publicados en un registro firmado; jamás pregunta a un LLM qué número u hospital recomendar. Si un recurso vence, cae a la ruta nacional, selector manual de ciudad y guión estático.

### Flujo técnico de la Red de ayuda

```mermaid
flowchart LR
    A[Botón Ayuda ahora o señal de seguridad] --> B[Safety router determinista]
    B --> C{Territorio vigente}
    C -->|Bucaramanga| D[Registro territorial firmado]
    C -->|Otro o sin configurar| E[Rutas nacionales y selector de ciudad]
    D --> F[123 / 106 / WhatsApp oficial / puntos físicos]
    E --> F
    F --> G[Acción iniciada por la persona]
    G --> H[Plan de seguridad posterior, si se acepta]
```

El registro por recurso debe incluir al menos: `jurisdicción`, `categoría`, `canal`, `teléfono_o_url`, `horario`, `elegibilidad`, `place_id`, `coordenadas`, `fuente_url`, `verificado_en`, `vence_en`, `dueño_operativo`, `revisor_clínico`, `fallback` y estado de publicación. El despliegue descarga una copia offline firmada. Las coordenadas no se usan para perfilar a nadie; sirven sólo para ordenar el mapa de esa sesión.

### Propiedades de seguridad mínimas

- Aislamiento estricto por universidad y rol; MFA para personal de operación.
- Cifrado y gestión de claves; no llamar “cifrado extremo a extremo” a una arquitectura donde backend y proveedores procesan el contenido.
- Minimización, retención definida por asesoría legal y controles reales de exportación/borrado.
- Audio e imagen efímeros por defecto; sin logs de contenido para analítica.
- No usar nombres de estudiantes en logs de modelo ni tickets de soporte.
- Ubicación puntual, opt-in y procesada localmente para el mapa; sin tracking de fondo, geocercas, historial ni reenvío automático a universidad, familiar, línea, hospital o autoridad.
- Prueba mensual de enlaces y fechas de vencimiento; un dato territorial vencido se oculta mediante `kill switch`. No realizar llamadas de prueba a una línea de crisis ni integraciones de despacho sin acuerdo escrito.
- Pruebas de accesibilidad, español colombiano, ataques adversariales y fallas offline antes de cada release.
- Revisión de sesgo por dispositivo, acento, discapacidad, género, conectividad y condiciones socioeconómicas antes de cualquier señal automatizada.

### Qué no hay que intentar todavía

- Predecir depresión, suicidio, abandono o rendimiento desde voz, wearable, sueño o uso de la app.
- Un “score único” de salud mental que mezcle señales heterogéneas.
- Telemedicina o prescripción bajo la marca de un LLM.
- Análisis de comida por foto, composición corporal o recomendaciones de calorías.
- Comunidad entre pares sin moderación clínica real.
- Integrar LMS, notas y asistencia para recomendar conducta o clasificar riesgo.
- Una consola que permita a la universidad mirar estudiantes individuales.

---

## 10. La visión de “salud mental completa”, ordenada sin perder el foco

La visión amplia es válida si se diseña como capas que se desbloquean con evidencia, no como un menú de features. La pregunta no es “¿qué más podríamos medir?”, sino “¿qué acción mejor y más segura se vuelve posible con este módulo?”.

| Capa | Promesa al estudiante | Momento | Condición para construirla |
|---|---|---|---|
| 1. Acompañamiento y acceso | “No tienes que ordenar todo solo; encontramos el siguiente paso.” | MVP | Semáforo firmado, directorio local y ruta humana real. |
| 2. Recuperación diaria | “Dormir, moverte, respirar y organizarte puede ser más pequeño de lo que crees.” | MVP controlado | Contenido revisado, sin claims de tratamiento ni gamificación punitiva. |
| 3. Dirección personal | “Podemos explorar qué importa y qué camino quieres probar.” | Después de uso estable | Instrumentos/licencias, resultados explicables y ninguna recomendación determinista. |
| 4. Señales físicas opcionales | “Tus patrones elegidos pueden darte contexto para cuidarte.” | Fase 2+ | Consentimiento granular, integración segura, utilidad demostrada y ninguna inferencia clínica. |
| 5. Atención humana integrada | “Puedes llegar a un profesional real sin perderte en el sistema.” | Fase 2+ | Red contratada, disponibilidad, SLA, prestador habilitado y responsabilidades clínicas claras. |

### Tiny Habits como sistema de adherencia, no como tratamiento

El método aporta una mecánica muy buena para universitarios: ancla existente + conducta diminuta + celebración elegida. No debe venderse como “si haces esto curas ansiedad/depresión”. Es una forma de recuperar agencia cuando la energía está baja.

Recetas iniciales que sí son apropiadas en verde o amarillo estable:

| Necesidad | Receta inicial | Celebración sin infantilizar |
|---|---|---|
| Ansiedad antes de estudiar | Después de abrir el portátil, hago una exhalación lenta y escribo el primer paso. | “Ya empecé.” |
| Sueño | Después de enchufar el celular, preparo agua y dejo una tarea de mañana en una línea. | Marcar “me cuidé cinco minutos”. |
| Movimiento | Después del primer café, camino dos minutos, hago cinco sentadillas o una alternativa accesible. | Elegir “me di energía”. |
| Conexión | Después de terminar una clase, envío un mensaje breve a alguien seguro. | Una marca privada de conexión. |
| Alimentación regular | Después de revisar el horario, decido dónde/qué será mi próxima comida posible. | “Hice el día un poco más fácil.” |

El estudiante puede cambiar la receta, reducirla o pausar sin consecuencias. Si no la hace, ISA pregunta “¿la hacemos más pequeña o la quitamos?”, nunca “rompiste tu racha”.

### Salud física: qué sí puede decir la app

ISA puede invitar a hábitos generales de bajo riesgo — descanso regular, actividad suave adaptada, comer de forma regular, hidratarse, evitar alcohol/drogas como regulador emocional y hablar con alguien — siempre que no los presente como tratamiento. La Organización Mundial de la Salud reconoce que sueño saludable, ejercicio y habilidades de afrontamiento forman parte de los factores protectores en adolescentes y jóvenes, y que la actividad física tiene beneficios para salud mental y sueño. [OMS: salud mental adolescente](https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health) y [OMS: actividad física](https://www.who.int/news-room/fact-sheets/detail/physical-activity%E2%80%AF).

No puede dar dieta terapéutica, dosis, medicación, interpretación de biometría, instrucciones para dolor/lesión, ni recomendaciones ante embarazo, alergias, diabetes, trastornos alimentarios u otra condición clínica. Esas rutas conducen a una persona habilitada.

---

## 11. Lógica de negocio B2B2C: por qué un rector compraría ISA

### Los cuatro clientes internos y su contrato de valor

| Actor | Problema que tiene | Lo que ISA le entrega | Lo que no debe recibir |
|---|---|---|---|
| Estudiante | No sabe por dónde empezar, teme juicio y no encuentra ayuda a tiempo. | Privacidad, un siguiente paso útil, hábitos adaptables y conexión real. | Vigilancia, scoring académico, presión comercial o una falsa terapia. |
| Bienestar / Psicología | Llegan tarde los casos, el directorio se dispersa y hay poca visibilidad de capacidad. | Configuración de rutas, solicitudes mejor orientadas, recursos actualizados y aprendizaje agregado. | Un feed de chats privados o una carga de crisis sin personal asignado. |
| Rectoría / éxito estudiantil | Necesita mejorar experiencia, permanencia y reputación sin aumentar riesgo institucional. | Tendencias agregadas, eficacia de rutas, uso de recursos y evaluación responsable de piloto. | Identidades, síntomas, diagnósticos, biometría, notas de voz o “listas de riesgo”. |
| TI / legal / protección de datos | Teme filtraciones, reclamaciones y proveedores opacos. | Arquitectura auditable, consentimiento granular, minimización, roles, DPA y salida de datos. | Claims médicos sin sustento, cifrado “E2E” falso o una app sin dueño operativo. |

### El argumento comercial correcto

Un rector no compra IA por ser IA. Tampoco compra “detección” aislada: detectar estudiantes vulnerables sin saber quién responderá crea miedo y responsabilidad. Compra un sistema que le permita decir:

> “Dimos a cada estudiante una puerta confidencial para buscar apoyo; hicimos más fácil que llegara a los servicios existentes; aprendimos en agregado dónde falta capacidad; y protegimos la privacidad individual.”

El moat no será el modelo de lenguaje. Será la combinación de protocolo local, confianza estudiantil, integración operativa, evidencia de despliegue y datos agregados que respetan a la persona.

### Diseño del piloto que vale la pena vender

No recomiendo regalar una licencia masiva por crecer. Recomiendo un **piloto pagado, de un semestre o de una ventana crítica de parciales**, con una cohorte concreta de primer semestre y una carta de trabajo firmada.

Antes de escribir más código, conseguir:

1. una universidad design partner con responsable de Bienestar, TI, legal y dirección clínica;
2. mapa de recursos y disponibilidad real por campus/ciudad;
3. acuerdo sobre privacidad, consentimiento, qué no verá rectoría y quién responde a handoffs;
4. hipótesis de piloto y umbrales de renovación definidos por adelantado;
5. presupuesto para implementación y soporte humano, no sólo para licencias de IA.

#### Métricas del piloto

| Familia | Métricas de decisión |
|---|---|
| Confianza | Entienden qué ve/no ve la universidad; aceptación de privacidad; quejas y solicitudes de borrado. |
| Activación | Invitados que completan primera acción útil dentro de 72 horas; no sólo registro SSO. |
| Valor recurrente | Personas que vuelven voluntariamente y completan 3+ bucles de apoyo semanales, sin notificaciones coercitivas. |
| Servicio | Tiempo a recurso correcto, derivación iniciada, cita agendada y asistencia confirmada cuando hay consentimiento. |
| Seguridad | Cobertura de la suite, incidentes, falsos negativos críticos investigados, abandono de ruta de crisis y tiempo de conexión efectiva. |
| Institución | Tendencias agregadas, capacidad utilizada y bienestar autoinformado. Retención/continuidad sólo como análisis de cohorte posterior, no prueba causal de 30 días. |

### Pricing y economía: crítica necesaria

Los rangos existentes de precio por estudiante son hipótesis, no precios de mercado validados. El material interno incluso presenta una discrepancia entre el documento madre y `consolidacion.json`, y un margen B2B de 95% que no cuadra con los costos de texto, voz, soporte y ventas. No se debe llevar esa cifra a un rector o inversor sin reconciliar la fuente de verdad.

Modelo recomendado:

- **Piloto pagado:** implementación, configuración clínica/local, cohorte y evaluación. Evita curiosos que no se comprometen.
- **Contrato anual por población elegible o cohorte:** la universidad puede presupuestar; evita cobrar por mensaje, y especialmente por crisis.
- **Capacidad humana aparte:** psicología, teleorientación, nutrición clínica o guardia tienen precio, responsable y SLA propios; no se esconden dentro de “IA ilimitada”.
- **Enterprise:** SSO, multitenancy, reportes agregados, soporte, integración de agenda y protocolos a medida.
- **B2C opcional posterior:** si se mantiene, su plan gratis debe conservar ayuda de emergencia y recursos; nunca usar un paywall como bifurcación de una necesidad clínica.

---

## 12. Cómo utilizar Shen AI correctamente

El enlace compartido no es una guía para lanzar un trial de salud mental. Es una guía de onboarding comercial y técnico de un SDK: 30 días de acceso, hasta 100 escaneos, características del tier elegido, downgrade al terminar y upgrade sin rehacer la integración. [Guía de trial y suscripción de Shen AI](https://shen.ai/blog/free-trial-and-subscription-guide)

Eso sí aporta cuatro buenas ideas operativas:

1. **Probar en entorno real, no sólo demo.** Hacer una prueba técnica de 30 días con un flujo de bienestar muy específico.
2. **Cuotas transparentes.** Mostrar uso de escaneos/minutos de voz al equipo comprador; no esconder el costo.
3. **Planes por capacidad y madurez.** Piloto, Campus y Enterprise se diferencian por cohortes, SSO, analítica agregada, soporte e integraciones, no por bloquear recursos de seguridad.
4. **Upgrade sin migración.** Si el piloto se renueva, conserva SSO, configuraciones, rutas y cohortes; no obliga a empezar de cero.

### Decisión de producto sobre Shen / cámara

No integraría escaneo facial o signos vitales en el MVP de salud mental universitaria. Haría primero una prueba técnica limitada para responder cuatro preguntas: ¿funciona en los teléfonos reales?, ¿qué fricción tiene?, ¿qué costo genera?, ¿los estudiantes confían en él? Si no cambia una acción útil de bienestar, se elimina.

Si en una fase posterior se usa Shen o cualquier SDK fisiológico:

- es estrictamente voluntario y no es condición de acceso;
- no almacena video crudo por defecto;
- no usa métricas para inferir depresión, ansiedad, suicidio, disciplina o rendimiento;
- explica incertidumbre y calidad de señal;
- no transmite resultados individuales a universidad, docente o aseguradora;
- pasa revisión de privacidad biométrica, claims regulatorios y proveedor antes de anunciarlo.

Una manilla de sueño es más coherente como señal de contexto elegida por la persona que una cámara que “mide” su salud. Aun así, ambas deben ganar su lugar después de que el núcleo de acompañamiento demuestre valor.

---

## 13. Roadmap de construcción: qué lograr y qué aplazar

### Fase 0 — Validar que hay empresa, no sólo producto (4–6 semanas)

**Objetivo:** probar quién paga, por qué, y qué ruta humana existe.

- Entrevistar estudiantes, 10+ psicólogos/bienestar y 5+ compradores universitarios.
- Hacer shadowing del proceso actual de pedir ayuda y reservar atención.
- Cerrar una carta de intención o piloto pago antes de añadir wearables, fotos de comida o biomarcadores.
- Completar matriz clínica firmada, directorio por campus, DPIA, DPA y dueños de crisis.
- Construir y validar el primer paquete territorial de Bucaramanga: 123, 106, Espérame/WhatsApp, rutas por tipo de evento, CRUE/IPS, puntos físicos, responsable local, vencimientos y plan de caída. No hacer llamadas de prueba a líneas de crisis sin un acuerdo previo.
- Intentar un acuerdo operativo con Secretaría de Salud, SEM/CRUE, prestadores y la universidad. Si no existe, vender el módulo como directorio y *deep links* de navegación, no como “escalamiento” ni “respuesta de emergencia”.
- Hacer prueba de factibilidad de voz/SDK en una cohorte interna, no con claims clínicos.

**Gate:** si ninguna universidad paga o firma una intención con responsables operativos, pausar features nuevas y reconsiderar segmento/problema.

### Fase 1 — Núcleo seguro de estudiante (piloto controlado)

**Construir:** SSO aislado, consentimiento, onboarding breve, chat de texto, semáforo/policy engine, ruta de crisis offline, red territorial versionada, botones `tel:`/WhatsApp, mapa de atención opt-in, contacto opcional, Tiny Habits, sueño percibido, solicitud de cita y dashboard agregado mínimo.

**No construir:** voz biométrica, cámara, foto de comida, médico/nutricionista IA, comunidad, integración con LMS, imports de notas, ranking, un marketplace complejo de telemedicina.

**Gate:** la suite de seguridad pasa, hay capacidad humana concreta, se entienden los límites de privacidad, la mayoría de activados completa una primera acción útil y no aparece un incidente grave sin respuesta.

### Fase 2 — Profundizar valor que ya se usa

**Construir sólo si Fase 1 demuestra valor:** voz como interfaz con transcript y seguridad, calendario opt-in, integración de agenda, revisión semanal, exploración vocacional no determinista y microhabilidades universitarias.

**Gate:** uso voluntario y comprensión de privacidad; validación de accesibilidad, costo, seguridad y capacidad de soporte. La voz se evalúa por accesibilidad y conexión, no por “detección de depresión”.

### Fase 3 — Capas fisiológicas y servicios humanos

**Construir sólo si existe evidencia de acción:** conexión con Apple Health/Health Connect, tendencias de sueño opt-in, nutrición humana, medicina/teleorientación habilitada y, mucho después, investigación de voz con población local.

**No hacer:** lanzar “mental health completa” porque la presentación se ve más grande. Cada módulo requiere dueño clínico, métrica de utilidad, política de datos, análisis de sesgo y operación de escalamiento.

### Roles mínimos antes de vender

- Dirección clínica con autoridad de bloqueo.
- Responsable de seguridad/privacidad y tratamiento de datos.
- Product owner que responde por la experiencia del estudiante.
- Responsable de operaciones de rutas/alianzas universitarias.
- Ingeniería responsable del safety router, observabilidad e incidentes.
- Comité de gobernanza con representante estudiantil, no sólo administración.

---

## 14. Claims que se deben cambiar antes de vender

| Claim débil o riesgoso | Claim corregido |
|---|---|
| “ISA detecta depresión por voz.” | “ISA ofrece conversación por voz opcional; no diagnostica ni clasifica salud mental por tono.” |
| “ISA está contigo 24/7.” | “La app está disponible 24/7. Las rutas de emergencia y atención humana dependen de los servicios indicados.” |
| “Protocolos clínicos validados y firmados.” | “La experiencia se diseña a partir de protocolos revisados; la versión de piloto se libera sólo tras aprobación clínica documentada.” |
| “Cifrado extremo a extremo.” | “Cifrado en tránsito y reposo, controles de acceso, y proveedores sujetos a acuerdos de tratamiento.” |
| “Nunca compartimos datos.” | “No vendemos datos ni damos a la universidad información individual; los procesadores autorizados y cualquier excepción legal se explican con claridad.” |
| “Hacemos a los estudiantes más productivos.” | “Ayudamos a recuperar apoyo, rutina y capacidad de continuar; la universidad evalúa resultados agregados de experiencia y permanencia.” |
| “Psicólogo / doctor / nutricionista virtual.” | “Guía ISA con IA; acceso a profesionales humanos cuando existan rutas habilitadas.” |
| “ISA es como la Línea 106 por WhatsApp.” | “ISA facilita, con consentimiento, la llamada a 106 y el acceso al WhatsApp oficial territorial; no suplanta la línea ni promete respuesta humana propia.” |
| “Te conectamos al hospital más cercano.” | “Mostramos opciones presenciales verificadas y cómo llegar; 123/CRUE y el prestador determinan respuesta, admisión y disponibilidad.” |

---

## 15. Decisión final recomendada

**Sí:** convertir ISA en el sistema de acompañamiento privado y de navegación a cuidado para estudiantes universitarios 18+, empezando por ansiedad/sobrecarga de parciales, sueño percibido, microhábitos y rutas humanas verificadas.

**No todavía:** intentar ser una clínica digital completa, diagnosticar con voz, vender productividad basada en depresión, analizar fotos de comida, entregar manillas, crear cuatro agentes médicos o exponer datos individuales a la universidad.

La versión grande de ISA no nace de añadir sensores. Nace de que el estudiante confíe en ella en un momento difícil, reciba una acción útil y llegue a ayuda real antes de que el malestar se convierta en aislamiento o abandono. Si esa experiencia funciona en una facultad, se puede expandir de forma responsable. Si no funciona, ningún “doctor virtual” ni dashboard lo salvará.

---

## Fuentes y trazabilidad usadas

### Corpus ISA analizado

- `ISA_Insumos_Clinicos_v1.docx` y los Entregables 1–4: identidad, límites, semáforo, onboarding, escenarios y pendientes clínicos.
- `Fuentes/2026 RUTA SALUD MENTAL .pdf`, `ManualReferencia PAPs VF.pdf`, `59897_auxiliar.pdf` y `9789241549790-spa.pdf`: alcance de PAP, criterios de derivación, Ruta/triage institucional y mhGAP.
- `Papers/*.pdf`: evidencia y límites de voz/ansiedad/depresión; no prueba de diagnóstico local.
- `ISA_Modulos_Vocacional_Autoconocimiento_v1.docx` y capturas de `Onboarding/`: módulos exploratorios y flujo de 31 pantallas actual.
- `EntregablesHyperion/_build/`: requerimientos MVP, síntesis clínica, papers, mercado, línea gráfica y consolidación.
- `Pitch_Deck_ISA.pdf`, `ISA_Venture_Assessment.pdf` y mockups: posicionamiento, pantallas existentes, riesgos de negocio y lenguaje visual.

### Referencias externas incorporadas

- [Tiny Habits: diseño de recetas de hábitos](https://tinyhabits.com/design/) y [tarjeta Anchor–Tiny Behavior–Celebration](https://tinyhabits.com/wp-content/uploads/2020/10/tinyhabits-recipe-cards.pdf).
- [OMS: salud mental de adolescentes](https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health), [OMS: actividad física](https://www.who.int/news-room/fact-sheets/detail/physical-activity%E2%80%AF) y [OMS: intervenciones digitales](https://www.who.int/publications/i/item/9789241550505).
- [Shen AI: guía de trial y suscripción](https://shen.ai/blog/free-trial-and-subscription-guide).
- [Ministerio de Salud: Línea 106](https://www.minsalud.gov.co/salud/publica/salud-mental/Paginas/linea-106.aspx): orientación, apoyo inicial, contención, intervención en crisis y canalización; fuente consultada el 9 de agosto de 2026.
- [Alcaldía de Bucaramanga: Línea Espérame y WhatsApp 322 964 3755](https://www.bucaramanga.gov.co/noticias/esperame-la-oportunidad-de-salvar-una-vida-del-suicidio/) y [confirmación municipal posterior de la línea Espérame](https://www.bucaramanga.gov.co/noticias/alcaldia-socializo-senal-de-auxilio-por-toda-la-ciudad/). La primera aclara que marcar 106 y escribir al WhatsApp de Espérame son canales separados.
- [Alcaldía de Bucaramanga: Sistema de Emergencias Médicas por 123](https://www.bucaramanga.gov.co/noticias/bucaramanga-presenta-su-renovado-sistema-de-emergencias-medicas/), [CRUE Santander](https://crue.santander.gov.co/portal/contacto), [HUS: ubicación y urgencias 24 horas](https://hus.gov.co/localizacion-y-horarios-de-atencion/), [San Camilo: acceso a urgencias](https://hospitalsancamilo.gov.co/atencion-al-usuario/siau/como-acceder/) y [directorio municipal ISABU](https://www.bucaramanga.gov.co/centros-de-salud/). Son fuentes semilla, no prueba de cupo ni de admisión en tiempo real.

> **Nota de gobernanza:** este blueprint es de producto y estrategia, no una aprobación clínica ni un concepto legal. Antes de cualquier piloto se requiere la firma clínica pendiente, validación local de rutas, evaluación de privacidad y revisión legal/teleorientación aplicable. Todo número, horario, enlace de WhatsApp y punto físico debe tener propietario, fecha de verificación y vencimiento; una fuente oficial publicada no sustituye la prueba operativa previa al lanzamiento.
