---
theme: hidalgo
title: Informe de Avance — Dirección de Gestión Tecnológica
dependencia: Dirección de Gestión Tecnológica · COEMERE · UPLAPH
layout: portada
ponente: Nombre del ponente — Cargo
fecha: Agosto 2026
---

# Informe de Avance Trimestral

Sistemas y servicios digitales de la dependencia

---
layout: seccion
ordinal: "01"
---

# Estado de la plataforma

---
layout: contenido
titulo: Sistemas en operación
---

- **Portal de trámites** — en producción desde marzo
- **App móvil de citas** — piloto en dos módulos
- **Tablero de indicadores** — consumo interno

> Los tres consumen `hidalgo-design-token-system`, así que este deck y las
> apps comparten literalmente los mismos valores de color.

---
layout: indicador
cifra: "12,480"
unidad: trámites
etiqueta: Atendidos en línea durante el trimestre
fuente: Portal de trámites — base de datos operativa
corte: Corte al 30 de junio de 2026
---

Crecimiento de 34 % contra el trimestre anterior.

---
layout: indicador
cifra: "98.6"
unidad: "%"
etiqueta: Disponibilidad del portal
---

Este indicador **no declara fuente** a propósito: el tema lo marca en rojo
para que se detecte en el ensayo y no en la sesión.

---
layout: contenido
titulo: Presupuesto ejercido
---

| Concepto | Autorizado | Ejercido |
| --- | ---: | ---: |
| Infraestructura | 1,240,000 | 1,102,400 |
| Licenciamiento | 680,000 | 680,000 |
| Servicios profesionales | 450,000 | 312,750 |

```typescript
// Los bloques de código heredan radio, sombra y color de marca
export const estatus = (avance: number) =>
  avance >= 0.9 ? 'completed' : 'processing';
```

---
layout: cierre
contacto: dgt@uplaph.edu.mx · Pachuca de Soto, Hidalgo
leyenda: >-
  Documento de trabajo de uso interno. Las cifras son preliminares y están
  sujetas a validación por el área responsable.
---

# Gracias
