<script setup lang="ts">
/**
 * Código QR pintado en el cliente.
 *
 * Existe para sacar el detalle de la lámina: la tabla de trámites se queda con
 * los números que se cuentan en voz alta y el QR lleva a la base completa para
 * quien quiera revisarla después. Nada de proyectar 385 renglones.
 */
import QRCode from 'qrcode'
import { onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  /** Destino del código. */
  url: string
  /** Lado del código en px de canvas. */
  lado?: number
  /** Texto bajo el código. */
  pie?: string
}>(), {
  lado: 200,
  pie: '',
})

const lienzo = ref<HTMLCanvasElement>()
const error = ref('')

async function pintar() {
  if (!lienzo.value)
    return
  try {
    error.value = ''
    await QRCode.toCanvas(lienzo.value, props.url, {
      width: props.lado,
      margin: 1,
      errorCorrectionLevel: 'M',
      // Casi negro sobre blanco: es lo que leen los teléfonos de gama baja
      // desde la última fila de la sala. El guinda baja el contraste.
      color: { dark: '#111827ff', light: '#ffffffff' },
    })
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  }
}

onMounted(pintar)
watch(() => [props.url, props.lado], pintar)
</script>

<template>
  <div class="qr">
    <div class="qr__marco">
      <span class="qr__aro" aria-hidden="true" />
      <span class="qr__aro qr__aro--b" aria-hidden="true" />
      <canvas ref="lienzo" class="qr__lienzo" :aria-label="`Código QR: ${url}`" />
    </div>

    <p v-if="error" class="qr__error">No se pudo generar el QR: {{ error }}</p>
    <p v-else-if="pie" class="qr__pie">{{ pie }}</p>
  </div>
</template>

<style scoped>
/* El hueco tiene que librar al aro exterior, que se sale del marco al latir;
   con menos, el pie queda montado sobre él. */
.qr {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.qr__marco {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  display: grid;
  padding: var(--space-2);
  place-items: center;
  position: relative;
}

.qr__lienzo {
  display: block;
  height: auto;
  max-width: 100%;
}

/* Los aros laten por fuera del marco: nunca invaden la zona de silencio del
   código, así que no afectan la lectura. */
.qr__aro {
  animation: qr-late 3200ms var(--transition-easing-out) infinite;
  border: 2px solid var(--brand-secondary);
  border-radius: var(--radius-xl);
  inset: calc(var(--space-2) * -1);
  opacity: 0;
  pointer-events: none;
  position: absolute;
}

.qr__aro--b { animation-delay: 1600ms; }

@keyframes qr-late {
  0% { opacity: 0.75; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.14); }
}

/* Hereda el color del contenedor: así sirve igual en lámina clara que sobre
   fondo guinda, sin una variante por cada uso. */
.slidev-layout .qr__pie {
  color: inherit;
  font-size: 0.68rem;
  letter-spacing: 0.04em;
  line-height: 1.35;
  margin: 0;
  opacity: 0.8;
  text-align: center;
}

.slidev-layout .qr__error {
  background: var(--surface-alert-bg-error);
  border-radius: var(--radius-sm);
  color: var(--alert-error);
  font-size: 0.7rem;
  margin: 0;
  padding: var(--space-1) var(--space-2);
}

@media (prefers-reduced-motion: reduce) {
  .qr__aro { animation: none; }
}
</style>
