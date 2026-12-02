import { defineConfig } from 'vite'

/**
 * Vite 8 rechaza cualquier petición cuyo `Host` no esté en la lista blanca y
 * responde "Blocked request. This host is not allowed.". Slidev solo abre esa
 * lista para `.trycloudflare.com`, y únicamente cuando se arranca con
 * `--tunnel`, así que en Railway el deck quedaría inaccesible.
 *
 * Solo afecta al servidor en vivo (`slidev` / `npm start`). El build estático
 * no pasa por aquí.
 */
/**
 * En Railway no basta con abrir `.up.railway.app`: el healthcheck y el
 * enrutador interno llegan con otros `Host`, y cada uno rechazado es un 403
 * que tumba el despliegue. Dentro del contenedor se acepta cualquiera.
 *
 * La protección de `allowedHosts` es contra DNS rebinding, un ataque pensado
 * para servidores de desarrollo en una red local. Aquí no hay nada que
 * proteger: el deck es de solo lectura y las rutas de control ya van detrás
 * de la contraseña de `--remote`.
 */
const enRailway = Boolean(process.env.RAILWAY_ENVIRONMENT)

export default defineConfig({
  server: {
    allowedHosts: enRailway
      ? true
      : [
          '.up.railway.app',
          // Dominio propio, si más adelante se le pone uno.
          ...(process.env.SLIDEV_ALLOWED_HOST ? [process.env.SLIDEV_ALLOWED_HOST] : []),
        ],
  },
})
