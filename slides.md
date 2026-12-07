---
theme: hidalgo
title: MUAC — avances y ruta crítica de insumos
dependencia: COEMERE · Agencia de Transformación Digital
layout: portada
fecha: Diciembre de 2026
transition: view-transition
drawings:
  persist: false
---

<RedWebGL inverso :nodos="9" :centro-x="0.78" :centro-y="0.46" :ext-x="0.18" :ext-y="0.3" :opacidad="0.6" />
<Aro nombre="arg" :x="86" :y="26" :tam="320" inverso :ondas="4" :opacidad="0.4" />

# MUAC — Modelo Único de Atención Ciudadana

Avances, ruta crítica de insumos y lo que se requiere para iniciar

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
layout: declaracion
fondo: guinda
inverso: true
---

<RedWebGL inverso :nodos="9" :centro-x="0.76" :centro-y="0.5" :ext-x="0.18" :ext-y="0.32" :opacidad="0.5" :semilla="2.6" />
<Aro nombre="arg" :x="84" :y="30" :tam="380" inverso :ondas="4" :opacidad="0.34" />

Mismos pasos, mismo trato y misma calidad en cualquier ventanilla.

> El MUAC será el estándar con el que **todo el gobierno de Hidalgo** atenderá a las personas.

<!--
BLOQUE 1 — LA FRASE (minuto 1)

Abre el bloque de viva voz —ya no hay lámina separadora—: «¿Qué es el MUAC?».
Objetivo del bloque: que quede una sola frase en la cabeza y que se disipe la
confusión con el CASP.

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
    { nombre: 'Canales digitales', pie: 'RUTS, Protesta Ciudadana y chatbot en RUTS y WhatsApp.', pendiente: true },
    { nombre: 'Alcance regional', pendiente: true },
  ]"
/>

</div>

<!--
BLOQUE 1 — LA DISTINCIÓN (minuto 3)

Es la duda que siempre sale. Resuélvela con el dibujo, no con la definición:
señala el nodo y luego el CASP.

Di: «MUAC es el cómo. CASP es el dónde. El CASP es el canal insignia porque
ahí ya lo probamos en campo.»

El remate «el MUAC es el modelo; el CASP, uno de sus canales» ya no está
escrito en la lámina: va de viva voz. Es la misma frase con la que cierra el
deck, así que dila igual las dos veces.

OJO — los dos canales con trazo discontinuo están sin confirmar en el boceto.
Si no se validan antes de la sesión, se quitan: con dos canales el argumento
se sostiene igual. No improvises un inventario de canales frente al
Gobernador.
-->

---
layout: contenido
titulo: Antecedentes
---

<Aro nombre="arg" :x="8" :y="22" :tam="240" :ondas="3" :opacidad="0.14" />

<div class="medio">

<Trayectoria
  :hitos="[
    { anio: 'Ago 2026', titulo: 'Prueba piloto en campo', pie: '5 sedes, 82 recorridos y 79 entrevistas. Es la línea base real de cómo se atiende hoy.' },
    { anio: 'Sep 2026', titulo: 'Estudio comparativo', pie: 'CIS Puebla, Pabellón Ciudadano (Nuevo León) y el propio CASP.' },
    { anio: 'Sep–Oct 2026', titulo: 'Selección de trámites', pie: 'Del top de derechos estatales a 30 candidatos, luego 20, y 10 de estudio por diversidad de recorridos.' },
    { anio: 'Oct 2026', titulo: 'Diagnóstico inicial', pie: '7 hallazgos del piloto y 9 recomendaciones. Base consultable del Anexo A: 385 trámites.' },
    { anio: '30 nov 2026', titulo: 'Plan de acción', pie: 'Definido para escuchar a ciudadanía y a expertos de las dependencias antes de arrancar el modelo.' },
  ]"
/>

</div>

<!--
BLOQUE 2 — LÍNEA DE TIEMPO (minuto 4)

Abre el bloque de viva voz: «Antecedentes y estado actual: qué hemos hecho y
qué falta.» Objetivo: que entienda que no se pide autorización para empezar a
pensar, sino para ejecutar algo ya diseñado y probado.

Cuatro meses de trabajo en cinco hitos. No los leas uno por uno: señala el
primero y el último.

Di: «En agosto medimos cómo se atiende hoy. En noviembre quedó definida la
ruta para escuchar antes de diseñar. Entre esos dos puntos está todo lo
demás.»

Las cifras son del piloto propio: si pregunta de dónde salen, la respuesta es
«recorrimos nosotros las sedes», no «nos lo reportaron».

La base del Anexo A son 385 trámites. Es la única cifra que se usa en todo el
deck: el 409 anterior salió de un corte viejo y ya no se menciona.
-->

---
layout: contenido
titulo: Trámites en proceso de ratificación
---

<Aro nombre="arg" :x="96" :y="12" :tam="220" :ondas="3" :opacidad="0.12" />

<div class="medio">

<div class="tramites">

<TablaTramites
  :filas="[
    { nombre: 'Movilidad y Transporte', propuestos: 4, ratificados: 4 },
    { nombre: 'Seguridad Pública', propuestos: 1, ratificados: 1 },
    { nombre: 'Infraestructura Pública y Desarrollo Urbano Sostenible', propuestos: 36, ratificados: 27 },
    { nombre: 'Medio Ambiente y Recursos Naturales', propuestos: 7, ratificados: 4 },
    { nombre: 'Contraloría', propuestos: 2, ratificados: 1 },
    { nombre: 'Cultura', propuestos: 7, ratificados: 3 },
    { nombre: 'Bienestar e Inclusión Social', propuestos: 12, ratificados: 4 },
    { nombre: 'Hacienda', propuestos: 37, ratificados: 9 },
    { nombre: 'Trabajo y Previsión Social', propuestos: 6, ratificados: 1 },
    { nombre: 'Gobierno', propuestos: 68, ratificados: 10 },
    { nombre: 'Educación Pública', propuestos: 173, ratificados: 9 },
    { nombre: 'Agricultura y Desarrollo Rural', propuestos: 22, ratificados: 0, nota: 'Sin contestar' },
    { nombre: 'Procuraduría General de Justicia', propuestos: 5, ratificados: 0, nota: 'Sin contestar' },
    { nombre: 'Desarrollo Económico', propuestos: 4, ratificados: 0, nota: 'Sin contestar' },
    { nombre: 'Salud', propuestos: 1, ratificados: 0, nota: 'Justificó' },
  ]"
/>

<aside class="tramites__lado">

<p class="tramites__cifra"><strong>73</strong><span>de 385 trámites ratificados</span></p>

<p class="tramites__cifra tramites__cifra--alerta"><strong>4</strong><span>dependencias en ceros</span></p>

<CodigoQR
  url="https://drive.google.com/drive/folders/1YrziWp0zfhMalH666AOXFtMawXe6MNqq?usp=sharing"
  :lado="190"
  pie="Base completa del Anexo A"
/>

</aside>

</div>

</div>

<!--
BLOQUE 2 — LA TABLA (minuto 5)

Esta lámina existe para cerrar la discrepancia de cifras. Dilo de frente antes
de que lo pregunten: «La lista base es el Anexo A: 385 trámites. El 409 que
circuló era un corte anterior del CASP.»

El dato duro es uno solo: **de 385 trámites, solo 73 están ratificados por las
dependencias.** Un 19 por ciento. No leas la tabla.

Luego señala el bloque rojo: Agricultura, Procuraduría, Desarrollo Económico y
Salud. Tres no han contestado y una justificó. Ahí es donde pega la petición
del bloque 4: sin instrucción transversal, esos renglones no se mueven.

Educación Pública es el volumen: 173 trámites con 9 ratificados. Si pregunta
por dónde empezar, es por ahí.

El QR lleva a la base completa en Drive. Dilo y sigue: no te detengas a que lo
escaneen.

Corte: reporte RUTS del 2 de diciembre de 2026 y cuestionario CASP.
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
BLOQUE 3 — CRONOGRAMA (minuto 6)

Abre el bloque de viva voz: «Plan de trabajo: cuatro mecanismos de escucha y
análisis antes de iniciar el modelo.» Objetivo: que vea que la ruta ya está
calendarizada y que arranca esta semana.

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
BLOQUE 4 — ACTORES (minuto 7)

Abre el bloque de viva voz: «Quién participa y cómo nos ayuda.» Objetivo: que
vea que la gobernanza está resuelta y que los especialistas ya están
identificados por sector.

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
---

<RedWebGL inverso :nodos="9" :centro-x="0.76" :centro-y="0.48" :ext-x="0.18" :ext-y="0.32" :opacidad="0.5" :semilla="7.2" :velocidad="1.3" />
<Aro nombre="arg" :x="86" :y="28" :tam="360" inverso :ondas="4" :opacidad="0.36" />

Siguientes pasos

> **1 · Culminar el proceso de ratificación de los trámites** a brindar en el CASP por parte de las dependencias.

> **2 · Autorizar la ejecución de la ruta de insumos**, con apoyo institucional, para que las dependencias reciban la instrucción de participar.

> **3 · Desarrollo de la plataforma** para asignación de citas.

> **4 · Capacitación y certificación** del personal de ventanilla (UNIDEH / CENTRO) con la validación de la **Oficialía Mayor**.

<!--
CIERRE DEL ARGUMENTO (minuto 8)

Esta es la lámina de la decisión. Llega aquí con tiempo de sobra y no la
pases rápido.

Una sola petición, no presupuestal: la instrucción transversal para que las
dependencias participen. Carga ahí todo el peso y calla.

Los puntos 2 y 3 no piden autorización hoy: son los dos frentes que la COEMERE
ya tiene en la mira para que el modelo aterrice —la plataforma de citas y la
certificación del personal de ventanilla con UNIDEH y CENTRO—. Menciónalos al
final, en una frase, y no abras el tema de costos.

Si pregunta por las fechas del levantamiento, la respuesta va de viva voz:
propuesta de enero a marzo de 2027, por confirmar. Ya no está en lámina.

Si la respuesta es sí, lo que sigue es el oficio de instrucción. Tenlo
redactado antes de entrar a la sala.
-->

---
layout: cierre
contacto: Dirección de Gestión Tecnológica · COEMERE
leyenda: Documento de trabajo. Las cifras provienen de la prueba piloto y del diagnóstico inicial del MUAC. El avance de ratificación del Anexo A —385 trámites— es del reporte RUTS y del cuestionario CASP con corte al 2 de diciembre de 2026.
---

<RedWebGL inverso :nodos="9" :centro-x="0.74" :centro-y="0.5" :ext-x="0.19" :ext-y="0.33" :opacidad="0.55" :semilla="8.8" />

# Gracias

El MUAC es el modelo. El CASP, uno de sus canales.

<!--
CIERRE

Repite la frase de la portada y la distinción del bloque 1. Son las dos cosas
que tiene que poder repetir él después.
-->
