---
theme: hidalgo
title: MUAC — avances y ruta crítica de insumos
dependencia: COEMERE · Agencia de Transformación Digital
layout: portada
fecha: Diciembre de 2026
# Miniatura al compartir el enlace. `ogImage` tiene que ser absoluta: WhatsApp
# y Slack no resuelven rutas relativas, y una ruta relativa deja la tarjeta
# sin imagen.
seoMeta:
  ogTitle: MUAC — Modelo Único de Atención Ciudadana
  ogDescription: Avances, ruta crítica de insumos y lo que se requiere para iniciar. COEMERE · Agencia de Transformación Digital.
  ogImage: https://vmanuelsm.github.io/muac-avances/og.png
  twitterCard: summary_large_image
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

<div class="tarjetas-golpe">
  <article>
    <p class="tarjetas-golpe__eti">Hoy</p>
    <p class="tarjetas-golpe__t">Cada dependencia atiende distinto</p>
    <p class="tarjetas-golpe__p">Filas, requisitos y tiempos diferentes en cada ventanilla.</p>
  </article>
  <article>
    <p class="tarjetas-golpe__eti">La persona</p>
    <p class="tarjetas-golpe__t">No sabe qué esperar</p>
    <p class="tarjetas-golpe__p">Y repite vueltas para un mismo trámite.</p>
  </article>
  <article class="tarjetas-golpe--clave">
    <p class="tarjetas-golpe__eti">El MUAC</p>
    <p class="tarjetas-golpe__t">Pone orden</p>
    <p class="tarjetas-golpe__p">Define el «cómo» se atiende, igual para todos. No es un edificio ni un sistema: es la regla de atención.</p>
  </article>
</div>

<!--
BLOQUE 1 — LA FRASE Y EL PROBLEMA (minutos 1–2)

Abre el bloque de viva voz —ya no hay lámina separadora—: «¿Qué es el MUAC?».
Objetivo del bloque: que quede una sola frase en la cabeza, que se vea a qué
responde y que se disipe la confusión con el CASP.

La frase es lo que se tiene que repetir hacia afuera. Dila y calla tres
segundos antes de bajar a las tarjetas.

Si solo escucha una frase de toda la sesión, que sea esa.

Las tres tarjetas son tres golpes, ni uno más. La tercera es la que convierte
la queja en propuesta: señálala, no leas las otras dos.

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
    { nombre: 'CASP — Pachuca', pie: 'El centro: el «dónde». Canal insignia, con Ventanilla Digital', insignia: true },
    { nombre: 'Ventanillas universales', pie: 'El mismo estándar aplicado en cada ventanilla del estado.' },
    { nombre: 'Canales digitales', pie: 'RUTS, Protesta Ciudadana (quejas de la atención brindada) y chatbot en RUTS y WhatsApp.', pendiente: true },
    { nombre: 'Escalabilidad regional', pendiente: true },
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
titulo: Trámites ratificados
---

<Aro nombre="arg" :x="96" :y="12" :tam="220" :ondas="3" :opacidad="0.12" />

<div class="medio">

<div class="tramites">

<TablaTramites
  :filas="[
    { nombre: 'Movilidad y Transporte', propuestos: 4, ratificados: 4 },
    { nombre: 'Seguridad Pública', propuestos: 1, ratificados: 1 },
    { nombre: 'Infraestructura Pública y Desarrollo Urbano Sostenible', propuestos: 36, ratificados: 60 },
    { nombre: 'Medio Ambiente y Recursos Naturales', propuestos: 7, ratificados: 9 },
    { nombre: 'Bienestar e Inclusión Social', propuestos: 12, ratificados: 18 },
    { nombre: 'Hacienda', propuestos: 37, ratificados: 64 },
    { nombre: 'Desarrollo Económico', propuestos: 4, ratificados: 4 },
    { nombre: 'Turismo', propuestos: 2, ratificados: 2 },
    { nombre: 'Sistema para el Desarrollo Integral de la Familia del Estado de Hidalgo', propuestos: 1, ratificados: 1 },
    { nombre: 'Contraloría', propuestos: 2, ratificados: 1 },
    { nombre: 'Cultura', propuestos: 7, ratificados: 4 },
    { nombre: 'Trabajo y Previsión Social', propuestos: 6, ratificados: 1 },
    { nombre: 'Gobierno', propuestos: 68, ratificados: 12 },
    { nombre: 'Educación Pública', propuestos: 173, ratificados: 0, nota: 'Justificó' },
    { nombre: 'Agricultura y Desarrollo Rural', propuestos: 22, ratificados: 22},
    { nombre: 'Procuraduría General de Justicia', propuestos: 5, ratificados: 4 },
    { nombre: 'Salud', propuestos: 1, ratificados: 0, nota: 'Justificó' },
  ]"
/>

<aside class="tramites__lado">

<p class="tramites__cifra"><strong>207</strong><span>trámites ratificados de 385 trámites propuestos.</span></p>

<p class="tramites__cifra tramites__cifra--alerta"><strong>2</strong><span>dependencias sin trámites a ofrecer en el CASP.</span></p>

<CodigoQR
  url="https://drive.google.com/drive/folders/1YrziWp0zfhMalH666AOXFtMawXe6MNqq?usp=sharing"
  :lado="150"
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

El dato duro es uno solo: **de 385 trámites, 185 están ratificados por las
dependencias.** Un 48 por ciento. No leas la tabla.

Luego señala los renglones en ceros: Educación Pública, Agricultura y Salud.
Dos justificaron y una no ha contestado. Ahí es donde pega la petición del
bloque 4: sin instrucción transversal, esos renglones no se mueven.

Educación Pública es el volumen: 173 trámites y ninguno ratificado. Es, sola,
casi la mitad de lo que falta. Si pregunta por dónde empezar, es por ahí.

OJO — dos cosas que no cuadran en la tabla y que te pueden preguntar:
cuatro dependencias traen más ratificados que propuestos (Infraestructura
36/60, Medio Ambiente 7/10, Bienestar 12/18 y Hacienda 37/64), y la columna
de propuestos suma 387, no 385. Si la columna de propuestos quedó de un corte
anterior, se actualiza antes de la sesión; si no, no proyectes la cifra de
avance por dependencia.

El QR lleva a la base completa en Drive. Dilo y sigue: no te detengas a que lo
escaneen.

Corte: reporte RUTS del 2 de diciembre de 2026 y cuestionario CASP.
-->

---
layout: contenido
titulo: Antecedentes y ruta crítica de insumos
---

<Aro nombre="arg" :x="6" :y="84" :tam="240" :ondas="3" :opacidad="0.14" />

<div class="medio">

<!-- Sin `hoy`: la marca toma la fecha real del equipo que proyecta, y el
     estudio comparativo —que no tiene cierre— crece hasta ella. -->
<Cronograma
  desde="2026-08-01"
  hasta="2027-03-20"
  :barras="[
    { nombre: 'Prueba piloto encuesta COEMERE', desde: '2026-08-01', hasta: '2026-08-31', hecho: true, nota: '5 sedes · 82 recorridos · 79 entrevistas' },
    { nombre: 'Estudio comparativo / Visitas a centros de atención', nota: 'CIS Puebla · Locatel CDMX · visita al CASP', tramos: [
      { desde: '2026-09-01', hasta: '2026-09-30', hecho: true },
      { desde: '2026-12-01'},
    ] },
    { nombre: 'Selección de trámites', desde: '2026-09-07', hasta: '2026-10-23', hecho: true, nota: 'Preselección de trámites bajo criterios de viabilidad' },
    { nombre: 'Diagnóstico inicial', desde: '2026-10-01', hasta: '2026-10-31', hecho: true, nota: '7 hallazgos y 9 recomendaciones' },
    { nombre: 'Mesas de trabajo interinstitucionales', desde: '2026-12-15', hasta: '2026-12-23', nota: 'Expertos de accesibilidad y buena atención' },
    { nombre: 'Consulta digital', desde: '2027-01-04', hasta: '2027-02-04', nota: 'Ciudadanía en línea: dentro del RUTS y por redes sociales' },
    { nombre: 'Levantamiento estadístico', desde: '2027-01-18', hasta: '2027-03-12', nota: 'En campo, vía los enlaces de las dependencias', pendiente: true },
  ]"
/>

</div>

<!--
BLOQUE 2–3 — LÍNEA DE TIEMPO Y CRONOGRAMA (minutos 4 y 6)

Una sola lámina para lo hecho y lo que viene. Ábrela de viva voz: «Esto es lo
que llevamos y esto es lo que sigue, en el mismo calendario.» Objetivo: que
entienda que no se pide autorización para empezar a pensar, sino para
ejecutar algo ya diseñado y probado.

Las barras grises son antecedentes: cuatro meses de trabajo, de agosto a
noviembre. No las leas una por una. Di: «En agosto medimos cómo se atiende
hoy. En noviembre quedó definida la ruta para escuchar antes de diseñar.»

Las cifras son del piloto propio: si pregunta de dónde salen, la respuesta es
«recorrimos nosotros las sedes», no «nos lo reportaron». La base del Anexo A
son 385 trámites; el 409 anterior salió de un corte viejo y ya no se menciona.

La marca de «hoy» hace la bisagra: a su derecha está la ruta. El estudio
comparativo es el mismo renglón de septiembre, ahora retomado — por eso tiene
dos tramos.

Di: «El comparativo ya está corriendo. La consulta digital abre esta semana.
Los grupos focales son una sola jornada. Y el levantamiento es el que pide la
autorización, porque entra a las dependencias.»

La barra rayada es el levantamiento: fechas por confirmar. Si ya se
confirmaron antes de la sesión, quita `pendiente: true` y deja la barra sólida
— proyectar una barra rayada que ya está cerrada resta credibilidad.
-->

---
layout: contenido
titulo: Actores relacionados - Mesas de trabajo interinstitucionales
---

<Aro nombre="arg" :x="4" :y="14" :tam="220" :ondas="3" :opacidad="0.12" />

<div class="medio">

<Actores
  :principales="[
    { nombre: 'Oficialía Mayor', rol: 'Autoridad administrativa del gobierno.', aporta: 'Habilita recursos y espacios, e instruye de forma transversal a las dependencias.' },
    { nombre: 'Despacho del Gobernador', rol: 'Atención al Pueblo. Contacto directo con la ciudadanía.', aporta: 'Atiende y canaliza solicitudes, peticiones y propuestas ciudadanas.' },
    { nombre: 'UPLAPH', rol: 'COEMERE, Agencia de Transformación Digital. Área ejecutora y técnica.', aporta: 'Diseña el MUAC, integra el RUTS y coordina la ruta crítica.' },
  ]"
  :secundarios="[
    { nombre: 'CEDSPI', aporta: 'Pertinencia cultural y lingüística.' },
    { nombre: 'BIENESTAR / DIF — Adulto Mayor', aporta: 'Accesibilidad para personas mayores.' },
    { nombre: 'BIENESTAR / DIF — Discapacidad', aporta: 'Inclusión de personas con discapacidad.' },
    { nombre: 'BIENESTAR / DIF — Servidores del Pueblo', aporta: 'Atención directa en territorio.' },
    { nombre: 'SIPINNA', aporta: 'Protocolos de atención segura a niñas, niños y adolescentes.' },
    { nombre: 'IHM', aporta: 'Protocolos con perspectiva de género.' },
    { nombre: 'CRAC — Hacienda', aporta: 'Datos de trámites y priorización por volumen. Coordinación para análisis costo - beneficio', pendiente: true },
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

> **1 · Autorizar los 207 trámites ratificados** a brindar en el CASP por parte de las dependencias.

> 2 · Autorizar la convocatoria de **mesas de trabajo** interinstitucionales y **levantamiento estadístico** para identificación de estrategias y protocolos de **atención**.

> **3 · Autorizar el desarrollo de la plataforma** para asignación de citas.

> **4 · Inclusión de los trámites y servicios** a los municipios de la zona metropolitana.

> **5 · Capacitación y certificación** del personal de ventanilla (UNIDEH / CENTRO) con la validación de la **Oficialía Mayor**.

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