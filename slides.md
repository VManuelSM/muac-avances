---
theme: hidalgo
title: MUAC — avances y ruta crítica de insumos
dependencia: COEMERE · Agencia de Transformación Digital
layout: portada
ponente: Por confirmar · COEMERE
fecha: Diciembre de 2026
transition: view-transition
drawings:
  persist: false
---

<RedWebGL inverso :nodos="9" :centro-x="0.78" :centro-y="0.46" :ext-x="0.18" :ext-y="0.3" :opacidad="0.6" />
<Aro nombre="arg" :x="86" :y="26" :tam="320" inverso :ondas="4" :opacidad="0.4" />

# El MUAC: múltiples canales, una forma de atender a la gente

Avances, ruta crítica de insumos y lo que se requiere para arrancar

<!--
PORTADA

Presentación al Gobernador. Boceto de 4 bloques convertido a deck.

No leas la lámina. Arranca diciendo: «Traigo tres cosas: qué es el MUAC, en
qué va, y una sola autorización que necesitamos para seguir.»

Duración objetivo: 10 minutos de exposición. Es una sesión de decisión, no de
presentación de proyecto.

Regla de oro del boceto: breve, claro y transmisible. Si alguien ajeno al
tema no lo puede contar después, la lámina falló.
-->

---
layout: seccion
ordinal: "01"
---

<RedWebGL :nodos="8" :centro-x="0.78" :centro-y="0.5" :ext-x="0.17" :ext-y="0.3" :opacidad="0.32" :semilla="1.4" />
<Aro nombre="arg" :x="72" :y="46" :tam="420" :ondas="4" :opacidad="0.24" />

# ¿Qué es el MUAC?

<!--
BLOQUE 1 (minuto 0)

Objetivo: que quede una sola frase en la cabeza y que se disipe la confusión
con el CASP.
-->

---
layout: declaracion
fondo: guinda
inverso: true
pie: MUAC — Modelo Único de Atención Ciudadana. Estándar aplicable a todo el gobierno del estado.
---

<RedWebGL inverso :nodos="9" :centro-x="0.76" :centro-y="0.5" :ext-x="0.18" :ext-y="0.32" :opacidad="0.5" :semilla="2.6" />
<Aro nombre="arg" :x="84" :y="30" :tam="380" inverso :ondas="4" :opacidad="0.34" />

Mismos pasos, mismo trato y misma calidad en cualquier ventanilla.

> El MUAC será el estándar con el que **todo el gobierno de Hidalgo** atenderá a las personas.

<!--
BLOQUE 1 — LA FRASE (minuto 1)

Esta es la lámina que se tiene que repetir hacia afuera. Dila y calla tres
segundos.

Si solo escucha una frase de toda la sesión, que sea esta.
-->

---
layout: contenido
titulo: A qué responde
---

<RedWebGL :nodos="6" :centro-x="0.86" :centro-y="0.74" :ext-x="0.11" :ext-y="0.18" :opacidad="0.26" :semilla="0.8" />
<Aro nombre="arg" :x="10" :y="78" :tam="300" :ondas="3" :opacidad="0.18" />

<div class="medio">

<ul class="golpes">
  <li>Hoy <strong>cada dependencia atiende distinto</strong>: filas, requisitos y tiempos diferentes.</li>
  <li>La persona <strong>no sabe qué esperar</strong> y repite vueltas.</li>
  <li>El MUAC pone orden: define <strong>el «cómo» se atiende</strong>, igual para todos.</li>
</ul>

No es un edificio ni un sistema. Es la regla de atención.

</div>

<!--
BLOQUE 1 — EL PROBLEMA (minuto 2)

Tres golpes, ni uno más. El tercero es el que convierte la queja en propuesta.

Si pregunta por ejemplos concretos de vueltas repetidas, ahí entra la
evidencia del piloto: 82 recorridos y 79 entrevistas en 5 sedes. Lo dices, no
lo proyectas: viene en el bloque 2.
-->

---
layout: contenido
titulo: Canales de atención
---

<Aro nombre="arg" :x="92" :y="18" :tam="260" :ondas="3" :opacidad="0.16" />

<div class="medio">

<Canales
  modelo="MUAC"
  modelo-pie="El modelo · el «cómo»"
  :canales="[
    { nombre: 'CASP — Pachuca', pie: 'El centro: el «dónde». Canal insignia, con Ventanilla Digital, donde el modelo ya se probó en campo.', insignia: true },
    { nombre: 'Ventanillas de las dependencias', pie: 'El mismo estándar aplicado en cada ventanilla del estado.' },
    { nombre: 'Canales digitales', pie: 'RUTS y trámites en línea.', pendiente: true },
    { nombre: 'Atención en territorio', pie: 'Brigadas y Servidores del Pueblo.', pendiente: true },
  ]"
/>

**En una línea:** el MUAC es el modelo; el CASP, uno de sus canales de atención.

</div>

<!--
BLOQUE 1 — LA DISTINCIÓN (minuto 3)

Es la duda que siempre sale. Resuélvela con el dibujo, no con la definición:
señala el nodo y luego el CASP.

Di: «MUAC es el cómo. CASP es el dónde. El CASP es el canal insignia porque
ahí ya lo probamos en campo.»

OJO — los dos canales con trazo discontinuo están sin confirmar en el boceto.
Si no se validan antes de la sesión, se quitan: con dos canales el argumento
se sostiene igual. No improvises un inventario de canales frente al
Gobernador.
-->

---
layout: seccion
ordinal: "02"
---

<RedWebGL :nodos="8" :centro-x="0.78" :centro-y="0.5" :ext-x="0.17" :ext-y="0.3" :opacidad="0.32" :semilla="3.1" />
<Aro nombre="arg" :x="72" :y="46" :tam="420" :ondas="4" :opacidad="0.24" />

# Antecedentes y estado actual

<p class="bajada">¿Qué hemos hecho y qué falta por hacer?</p>

<!--
BLOQUE 2 (minuto 4)

Objetivo: que entienda que no se está pidiendo autorización para empezar a
pensar, sino para ejecutar algo ya diseñado y probado.
-->

---
layout: contenido
titulo: Lo que ya hicimos
---

<Aro nombre="arg" :x="8" :y="22" :tam="240" :ondas="3" :opacidad="0.14" />

<div class="medio">

<Trayectoria
  :hitos="[
    { anio: 'Ago 2026', titulo: 'Prueba piloto en campo', pie: '5 sedes, 82 recorridos y 79 entrevistas. Es la línea base real de cómo se atiende hoy.' },
    { anio: 'Sep 2026', titulo: 'Estudio comparativo', pie: 'CIS Puebla, Pabellón Ciudadano (Nuevo León) y el propio CASP.' },
    { anio: 'Sep–Oct 2026', titulo: 'Selección de trámites', pie: 'Del top de derechos estatales a 30 candidatos, luego 20, y 10 de estudio por diversidad de recorridos.' },
    { anio: 'Oct 2026', titulo: 'Diagnóstico inicial', pie: '7 hallazgos del piloto y 9 recomendaciones. Base consultable de 409 trámites del CASP.' },
    { anio: '30 nov 2026', titulo: 'Plan de acción', pie: 'Definido para escuchar a ciudadanía y a expertos de las dependencias antes de arrancar el modelo.' },
  ]"
/>

</div>

<!--
BLOQUE 2 — LÍNEA DE TIEMPO (minuto 5)

Cuatro meses de trabajo en cinco hitos. No los leas uno por uno: señala el
primero y el último.

Di: «En agosto medimos cómo se atiende hoy. En noviembre quedó definida la
ruta para escuchar antes de diseñar. Entre esos dos puntos está todo lo
demás.»

Las cifras son del piloto propio: si pregunta de dónde salen, la respuesta es
«recorrimos nosotros las sedes», no «nos lo reportaron».
-->

---
layout: contenido
titulo: Qué tenemos y qué falta
---

<Aro nombre="arg" :x="94" :y="80" :tam="300" :ondas="3" :opacidad="0.16" />

<div class="medio">

<div class="balance">

<div>

### Activos listos

<ul class="golpes">
  <li>Evidencia de campo del piloto<span>7 hallazgos con sus 9 recomendaciones</span></li>
  <li>Trámites priorizados<span>y base consultable de 409 trámites del CASP</span></li>
  <li>Referentes estudiados e instrumentos de levantamiento<span>listos para aplicarse</span></li>
</ul>

</div>

<div>

### Para poder arrancar

<ul class="golpes golpes--pide">
  <li>Autorización para ejecutar la ruta de insumos<span>con el debido apoyo institucional</span></li>
  <li>Meta, fecha límite y periodo de captura del <strong>Levantamiento Estadístico de Atención en Trámites (LEAT)</strong><span>propuesta: enero – marzo de 2027</span></li>
  <li>Ejecutar grupos focales, LEAT y consulta digital<span>el LEAT, reprogramado a inicios de 2027</span></li>
</ul>

</div>

</div>

</div>

<!--
BLOQUE 2 — EL BALANCE (minuto 6)

La columna izquierda es para que no se lea como un proyecto en blanco. La
derecha es la razón de la sesión.

Carga el peso en el primer renglón de la derecha: «Lo único que depende de
usted hoy es la autorización. El resto ya lo tenemos o lo ejecutamos
nosotros.»

La sigla va desarrollada en la lámina. Léela completa la primera vez y de ahí
en adelante di solo LEAT.
-->

---
layout: seccion
ordinal: "03"
---

<RedWebGL :nodos="8" :centro-x="0.78" :centro-y="0.5" :ext-x="0.17" :ext-y="0.3" :opacidad="0.32" :semilla="4.5" />
<Aro nombre="arg" :x="72" :y="46" :tam="420" :ondas="4" :opacidad="0.24" />

# Plan de trabajo

<p class="bajada">Cuatro mecanismos de escucha y análisis antes de iniciar el modelo.</p>

<!--
BLOQUE 3 (minuto 7)

Objetivo: que vea que la ruta ya está calendarizada y que arranca esta semana.
-->

---
layout: contenido
titulo: Ruta crítica de insumos
---

<Aro nombre="arg" :x="6" :y="84" :tam="240" :ondas="3" :opacidad="0.14" />

<div class="medio">

<Cronograma
  hoy="2026-12-02"
  desde="2026-12-01"
  hasta="2027-03-20"
  :barras="[
    { nombre: 'Estudio comparativo', desde: '2026-12-01', hasta: '2026-12-09', nota: 'CIS Puebla · Locatel / Baja California · Pabellón Ciudadano · visita al CASP', foco: true },
    { nombre: 'Consulta digital', desde: '2026-12-07', hasta: '2027-01-11', nota: 'Ciudadanía en línea: dentro del RUTS y por redes sociales' },
    { nombre: 'Grupos focales', desde: '2026-12-10', hasta: '2026-12-10', nota: 'Expertos de accesibilidad y buena atención · sede COEMERE' },
    { nombre: 'Levantamiento estadístico', desde: '2027-01-18', hasta: '2027-03-12', nota: 'En campo, vía los enlaces de las dependencias · fechas por confirmar', pendiente: true },
  ]"
/>

</div>

<!--
BLOQUE 3 — CRONOGRAMA (minuto 8)

La marca de «hoy» hace el trabajo: el estudio comparativo ya arrancó.

Di: «El primero ya está corriendo. El segundo abre esta semana. El tercero es
una sola jornada. Y el cuarto, el levantamiento, es el que pide la
autorización porque entra a las dependencias.»

La barra rayada es el levantamiento: fechas por confirmar. Si ya se
confirmaron antes de la sesión, quita `pendiente: true` y deja la barra sólida
— proyectar una barra rayada que ya está cerrada resta credibilidad.
-->

---
layout: contenido
titulo: Resultados esperados
---

<Aro nombre="arg" :x="90" :y="16" :tam="260" :ondas="3" :opacidad="0.16" />

<div class="medio">

<Tarjetas>

<Tarjeta n="01">

**Perfil del centro de atención** — una ficha por centro: canales, protocolos, fortalezas, áreas de oportunidad, antigüedad, alcance y cobertura.

_Del estudio comparativo._

</Tarjeta>

<Tarjeta n="02">

**Base de datos de comportamiento** por tipo de usuario, con tendencias e indicadores.

_Del levantamiento._

</Tarjeta>

<Tarjeta n="03">

**Estudio de percepción ciudadana.**

_Del levantamiento más la consulta digital._

</Tarjeta>

<Tarjeta n="04">

**Lineamientos de buenas prácticas** en accesibilidad y atención.

_De los grupos focales._

</Tarjeta>

</Tarjetas>

Cuatro insumos. Con ellos se diseña el modelo; sin ellos, se improvisa.

</div>

<!--
BLOQUE 3 — ENTREGABLES (minuto 9)

Esta lámina responde la pregunta «¿y para qué sirve escuchar tres meses?».

No leas las cuatro tarjetas. Señala la 03: el estudio de percepción ciudadana
es el único entregable que sale de dos mecanismos a la vez, y es el que se
puede comunicar hacia afuera.
-->

---
layout: seccion
ordinal: "04"
---

<RedWebGL :nodos="9" :centro-x="0.78" :centro-y="0.5" :ext-x="0.17" :ext-y="0.3" :opacidad="0.32" :semilla="5.9" />
<Aro nombre="arg" :x="72" :y="46" :tam="420" :ondas="4" :opacidad="0.24" />

# Quién participa y cómo nos ayuda

<!--
BLOQUE 4 (minuto 10)

Objetivo: que vea que la gobernanza está resuelta y que los especialistas ya
están identificados por sector.
-->

---
layout: contenido
titulo: Actores relacionados
---

<Aro nombre="arg" :x="4" :y="14" :tam="220" :ondas="3" :opacidad="0.12" />

<div class="medio">

<Actores
  :principales="[
    { nombre: 'Oficialía Mayor', rol: 'Autoridad administrativa del gobierno.', aporta: 'Habilita recursos y espacios, e instruye de forma transversal a las dependencias.' },
    { nombre: 'Atención al Pueblo', rol: 'Despacho del Gobernador. Contacto directo con la ciudadanía.', aporta: 'Atiende y canaliza solicitudes, peticiones y propuestas ciudadanas.' },
    { nombre: 'COEMERE', rol: 'Agencia de Transformación Digital. Área ejecutora y técnica.', aporta: 'Diseña el MUAC, integra el RUTS y coordina la ruta crítica.' },
  ]"
  :secundarios="[
    { nombre: 'CEDSPI', aporta: 'Pertinencia cultural y lingüística.' },
    { nombre: 'BIENESTAR / DIF — Adulto Mayor', aporta: 'Accesibilidad para personas mayores.' },
    { nombre: 'BIENESTAR / DIF — Discapacidad', aporta: 'Inclusión de personas con discapacidad.' },
    { nombre: 'BIENESTAR / DIF — Servidores del Pueblo', aporta: 'Atención directa en territorio.' },
    { nombre: 'SIPINNA', aporta: 'Protocolos de atención segura a niñas, niños y adolescentes.' },
    { nombre: 'IHM', aporta: 'Protocolos con perspectiva de género.' },
    { nombre: 'CRAC — Hacienda', aporta: 'Datos de trámites y priorización por volumen.', pendiente: true },
    { nombre: 'USES', aporta: 'Buenas prácticas de atención masiva.', pendiente: true },
  ]"
/>

</div>

<!--
BLOQUE 4 — ACTORES (minuto 11)

Cómo contarlo, literal del boceto: «Tres actores mandan y ejecutan —Oficialía
Mayor, Atención al Pueblo y COEMERE—. El resto son especialistas que aseguran
que el modelo sirva para todos: adultos mayores, personas con discapacidad,
pueblos indígenas, niñez y mujeres.»

No enumeres los ocho especialistas. Di los sectores, no las siglas.

OJO — CRAC y USES salen con trazo discontinuo: el significado de las siglas
está sin confirmar en el boceto. Confírmalo antes de la sesión o quítalos.
-->

---
layout: declaracion
fondo: guinda
inverso: true
pie: Lo demás ya está hecho o lo ejecuta la COEMERE.
---

<RedWebGL inverso :nodos="9" :centro-x="0.76" :centro-y="0.48" :ext-x="0.18" :ext-y="0.32" :opacidad="0.5" :semilla="7.2" :velocidad="1.3" />
<Aro nombre="arg" :x="86" :y="28" :tam="360" inverso :ondas="4" :opacidad="0.36" />

Siguientes pasos

> **1 · Autorizar la ejecución de la ruta de insumos**, con apoyo institucional, para que las dependencias reciban la instrucción de participar.

> **2 · Cerrar meta, fecha límite y periodo de captura** del levantamiento: propuesta de enero a marzo de 2027.

<!--
CIERRE DEL ARGUMENTO (minuto 12)

Esta es la lámina de la decisión. Llega aquí con tiempo de sobra y no la
pases rápido.

Dos peticiones, ninguna presupuestal:
1. La instrucción transversal para que las dependencias participen.
2. El visto bueno a la ventana de enero–marzo para el levantamiento.

Si la respuesta es sí, lo que sigue es el oficio de instrucción. Tenlo
redactado antes de entrar a la sala.
-->

---
layout: cierre
contacto: Dirección de Gestión Tecnológica · COEMERE
leyenda: Documento de trabajo. Las cifras provienen de la prueba piloto y del diagnóstico inicial del MUAC, con corte al 30 de noviembre de 2026.
---

<RedWebGL inverso :nodos="9" :centro-x="0.74" :centro-y="0.5" :ext-x="0.19" :ext-y="0.33" :opacidad="0.55" :semilla="8.8" />

# Gracias

El MUAC es el modelo. El CASP, uno de sus canales.

<!--
CIERRE

Repite la frase de la portada y la distinción del bloque 1. Son las dos cosas
que tiene que poder repetir él después.
-->
