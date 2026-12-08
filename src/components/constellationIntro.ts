/**
 * Intro del hero: una galaxia espiral. La materia cae en espiral (con estelas)
 * hasta formar el disco, el núcleo se enciende, la galaxia gira unos segundos
 * (en 3D, con rotación diferencial, color que pasa de cálido en el centro a
 * frío en la orilla, cúmulos brillantes en los brazos y estrellas que titilan;
 * se inclina un poco hacia el cursor) y al final la galaxia se expande: parte de las partículas se acomodan como los nodos de la
 * constelación y el resto sale girando y se apaga. Se dibuja sobre el mismo
 * canvas 2D que la constelación; los colores salen de los tokens del tema.
 */

export interface IntroBox {
  x: number
  y: number
  w: number
  h: number
}

export interface IntroTheme {
  accent: string
  accent2: string
  muted: string
  text: string
}

interface NodeLike {
  x: number
  y: number
  ox: number
  oy: number
  radius: number
}

/** Puntero en coordenadas del canvas; `active` = el ratón está sobre el hero. */
export interface IntroPointer {
  x: number
  y: number
  active: boolean
}

export interface ConstellationIntro {
  step: (dt: number, nodes: readonly NodeLike[], pointer: IntroPointer) => void
  draw: (ctx: CanvasRenderingContext2D, fade: (x: number, y: number) => number) => void
  /** Opacidad con la que la constelación real debe dibujarse (0 → 1 al final). */
  readonly reveal: number
  readonly done: boolean
}

const TAU = Math.PI * 2

// Paleta: del núcleo cálido a la orilla fría, más estrellas blancas y polvo.
const HOT = 0 // accent-2
const WARM = 1 // accent-2 con blanco
const WHITE = 2 // text
const COOL = 3 // accent con blanco
const ARM = 4 // accent
const DUST = 5 // muted
const PALETTE_SIZE = 6

// Tiempos en segundos.
const BIRTH = 1.7 // la materia cae en espiral y forma el disco
const SPIN = 2.5 // la galaxia gira
const DISPERSE = 2.4 // se expande y se vuelve constelación
const TOTAL = BIRTH + SPIN + DISPERSE

const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
const smoother = (x: number) =>
  x <= 0 ? 0 : x >= 1 ? 1 : Math.min(1, x * x * x * (x * (x * 6 - 15) + 10))
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)

type Rgb = readonly [number, number, number]

/** Convierte cualquier color CSS a RGB dibujándolo en un canvas de 1 px. */
function toRgb(color: string): Rgb {
  const c = document.createElement('canvas')
  c.width = 1
  c.height = 1
  const g = c.getContext('2d', { willReadFrequently: true })
  if (!g) return [255, 255, 255]
  g.fillStyle = color
  g.fillRect(0, 0, 1, 1)
  const [r, gr, b] = g.getImageData(0, 0, 1, 1).data
  return [r, gr, b]
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
]
const css = (c: Rgb) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`

/** Destello suave (centro → color → transparente) para las estrellas brillantes. */
function makeSprite(c: Rgb): HTMLCanvasElement {
  const size = 32
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const g = sprite.getContext('2d')
  if (!g) return sprite
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, `rgba(${c[0]}, ${c[1]}, ${c[2]}, 1)`)
  grad.addColorStop(0.25, `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0.45)`)
  grad.addColorStop(1, `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return sprite
}

export function createConstellationIntro(
  box: IntroBox,
  count: number,
  theme: IntroTheme,
): ConstellationIntro {
  const cx = box.x + box.w / 2
  const cy = box.y + box.h / 2
  const R = Math.min(box.w * 0.48, box.h * 0.85) // radio del disco
  const far = Math.max(box.w, box.h) * 1.6

  const accent = toRgb(theme.accent)
  const accent2 = toRgb(theme.accent2)
  const white = toRgb(theme.text)
  const paletteRgb: Rgb[] = [
    accent2,
    mix(accent2, white, 0.55),
    white,
    mix(accent, white, 0.4),
    accent,
    toRgb(theme.muted),
  ]
  const palette = paletteRgb.map(css)
  const sprites = paletteRgb.map(makeSprite)

  const gauss = () => {
    let u = 0
    for (let k = 0; k < 4; k += 1) u += Math.random()
    return (u - 2) / 0.58
  }

  // Cúmulos brillantes (regiones de formación estelar) sobre los brazos.
  const knots = Array.from({ length: 12 }, (_, k) => {
    const r = 0.25 + Math.random() * 0.65
    const arm = k % 2 === 0 ? 0 : Math.PI
    return { r, a: arm + 3.1 * Math.log(1 + r / 0.11) }
  })

  // Cada partícula vive en coordenadas del disco: radio, ángulo inicial y altura.
  const pr = new Float32Array(count)
  const pa = new Float32Array(count)
  const ph = new Float32Array(count)
  const pBright = new Float32Array(count)
  const pColor = new Uint8Array(count)
  const pGlow = new Uint8Array(count) // 1 = se dibuja con destello
  const pSize = new Float32Array(count)
  const pTw = new Float32Array(count) // fase del titileo
  const pTwSpeed = new Float32Array(count)
  const pDelay = new Float32Array(count)
  const pBend = new Float32Array(count) // curvatura de su trayectoria en la dispersión
  for (let i = 0; i < count; i += 1) {
    const kind = Math.random()
    let r: number
    let a: number
    if (kind < 0.15) {
      // Bulbo: núcleo denso y cálido.
      r = Math.abs(gauss()) * 0.085
      a = Math.random() * TAU
      ph[i] = gauss() * 0.05
      pColor[i] = Math.random() < 0.55 ? HOT : WARM
      pBright[i] = 0.7 + Math.random() * 0.3
      pGlow[i] = Math.random() < 0.18 ? 1 : 0
    } else if (kind < 0.21) {
      // Cúmulos: grupos compactos, blancos y azulados, que brillan.
      const knot = knots[Math.floor(Math.random() * knots.length)]
      r = Math.max(0.05, knot.r + gauss() * 0.018)
      a = knot.a + gauss() * 0.05
      ph[i] = gauss() * 0.012
      pColor[i] = Math.random() < 0.45 ? WHITE : COOL
      pBright[i] = 0.75 + Math.random() * 0.25
      pGlow[i] = Math.random() < 0.6 ? 1 : 0
    } else if (kind < 0.8) {
      // Dos brazos en espiral logarítmica, con dispersión que crece hacia afuera.
      r = 0.08 + Math.pow(Math.random(), 0.85) * 0.92
      const arm = kind < 0.5 ? 0 : Math.PI
      a = arm + 3.1 * Math.log(1 + r / 0.11) + gauss() * (0.16 + r * 0.22)
      ph[i] = gauss() * 0.018
      // Cálido cerca del centro, frío hacia la orilla.
      const warmth = clamp01(1 - (r - 0.08) / 0.22) + (Math.random() - 0.5) * 0.3
      pColor[i] = warmth > 0.6 ? WARM : warmth > 0.25 ? COOL : Math.random() < 0.04 ? WHITE : ARM
      pBright[i] = 0.45 + Math.random() * 0.5
      pGlow[i] = Math.random() < 0.06 ? 1 : 0
    } else {
      // Polvo del disco entre los brazos.
      r = 0.1 + Math.random() * 0.95
      a = Math.random() * TAU
      ph[i] = gauss() * 0.025
      pColor[i] = DUST
      pBright[i] = 0.18 + Math.random() * 0.3
    }
    pr[i] = r
    pa[i] = a
    pSize[i] = 1.1 + Math.random() * 1.3
    pTw[i] = Math.random() * TAU
    pTwSpeed[i] = 1.6 + Math.random() * 3
    pDelay[i] = Math.random() * 0.3
    pBend[i] = (Math.random() - 0.5) * 0.9
  }

  const px = new Float32Array(count)
  const py = new Float32Array(count)
  const qx = new Float32Array(count) // posición del cuadro anterior (estelas)
  const qy = new Float32Array(count)
  const pAlpha = new Float32Array(count)
  const pDraw = new Float32Array(count)
  const gx = new Float32Array(count) // posición en la galaxia al empezar la dispersión
  const gy = new Float32Array(count)

  let time = 0
  let spin = 0
  let tiltX = 0
  let tiltY = 0
  let incl = 0.86
  let pos = -0.42
  let reveal = 0
  let done = false
  let snapshot = false
  let coreAlpha = 0
  let streaks = 0 // intensidad de las estelas durante la caída
  let frames = 0

  // Disco → pantalla: inclinación (alrededor del eje x) y ángulo de posición.
  const place = (i: number, extraAngle: number, radiusScale: number) => {
    const r = pr[i] * R * radiusScale
    // Rotación diferencial: el centro gira más rápido que la orilla.
    const a = pa[i] + spin * (0.75 / (0.35 + pr[i])) + extraAngle
    const x0 = Math.cos(a) * r
    const z0 = Math.sin(a) * r
    const y0 = ph[i] * R
    const y1 = y0 * Math.cos(incl) - z0 * Math.sin(incl)
    const z1 = y0 * Math.sin(incl) + z0 * Math.cos(incl)
    const persp = 1 / (1 - z1 / (R * 7))
    const c = Math.cos(pos)
    const s = Math.sin(pos)
    const sx = x0 * persp
    const sy = y1 * persp
    return [cx + sx * c - sy * s, cy + sx * s + sy * c, z1 / R] as const
  }

  const step = (dt: number, nodes: readonly NodeLike[], pointer: IntroPointer) => {
    if (done) return
    time += dt
    frames += 1
    if (time >= TOTAL) {
      done = true
      reveal = 1
      return
    }
    // Giro que acelera al nacer y se mantiene; el cursor inclina un poco el disco.
    spin += dt * (0.35 + 0.65 * smooth(time / BIRTH))
    const wantX = pointer.active ? Math.max(-1, Math.min(1, (pointer.y - cy) / box.h)) * 0.22 : 0
    const wantY = pointer.active ? Math.max(-1, Math.min(1, (pointer.x - cx) / box.w)) * 0.22 : 0
    tiltX += (wantX - tiltX) * Math.min(1, dt * 2.5)
    tiltY += (wantY - tiltY) * Math.min(1, dt * 2.5)
    incl = 0.86 - 0.12 * Math.sin(time * 0.45) + tiltX
    pos = -0.42 + 0.05 * Math.sin(time * 0.3) + tiltY

    const birth = time < BIRTH
    const dispersing = time >= BIRTH + SPIN
    const d = dispersing ? (time - BIRTH - SPIN) / DISPERSE : 0
    reveal = dispersing ? smooth((d - 0.5) / 0.5) : 0
    // El núcleo se enciende al terminar de caer la materia.
    const ignite = Math.exp(-(((time - BIRTH) / 0.4) ** 2)) * 0.9
    coreAlpha = (birth ? smooth(time / BIRTH) : dispersing ? 1 - smooth(d / 0.6) : 1) + ignite
    // Estelas solo durante la caída; la dispersión queda limpia.
    streaks = birth ? 1 - smooth((time / BIRTH - 0.75) / 0.25) : 0
    if (dispersing && !snapshot) {
      gx.set(px)
      gy.set(py)
      snapshot = true
    }

    qx.set(px)
    qy.set(py)
    for (let i = 0; i < count; i += 1) {
      const twinkle = 0.72 + 0.28 * Math.sin(time * pTwSpeed[i] + pTw[i])
      let alpha = pBright[i] * twinkle
      let size = pSize[i]
      if (birth) {
        // Caída en espiral: llega desde lejos, girando, y se enciende.
        const e = smoother((time / BIRTH - pDelay[i]) / (1 - 0.3))
        const [x, y] = place(i, (1 - e) * 2.6, 1 + (1 - e) * 2.4)
        px[i] = x
        py[i] = y
        alpha *= Math.min(1, e * 1.4)
      } else if (!dispersing) {
        const [x, y, z] = place(i, 0, 1)
        px[i] = x
        py[i] = y
        alpha *= 0.75 + 0.25 * Math.max(-1, Math.min(1, z))
      } else {
        const e = smoother((d - pDelay[i] * 0.6) / (1 - 0.18))
        if (i < nodes.length) {
          // Se acomoda en su nodo siguiendo una curva.
          const node = nodes[i]
          const tx = node.x + node.ox
          const ty = node.y + node.oy
          const dx = tx - gx[i]
          const dy = ty - gy[i]
          const bulge = Math.sin(Math.PI * e) * pBend[i]
          px[i] = gx[i] + dx * e - dy * bulge
          py[i] = gy[i] + dy * e + dx * bulge
          size = size + (node.radius * 2 - size) * e
          alpha = alpha + (1 - alpha) * e
        } else {
          // Sale girando hacia afuera y se apaga.
          const dx = gx[i] - cx
          const dy = gy[i] - cy
          const ang = Math.atan2(dy, dx) + e * 1.5
          const r = Math.hypot(dx, dy) + e * e * far
          px[i] = cx + Math.cos(ang) * r
          py[i] = cy + Math.sin(ang) * r
          alpha *= (1 - e) * (1 - e)
        }
      }
      pAlpha[i] = alpha
      pDraw[i] = size
    }
    // En el primer cuadro no hay posición anterior: sin estela.
    if (frames === 1) {
      qx.set(px)
      qy.set(py)
    }
  }

  const draw = (ctx: CanvasRenderingContext2D, fade: (x: number, y: number) => number) => {
    if (done) return
    const fadeOut = 1 - reveal
    const centerFade = fade(cx, cy)
    const flat = Math.max(0.35, Math.abs(Math.cos(incl)))
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'

    // Resplandor del núcleo y halo del disco, aplanados según la inclinación.
    if (coreAlpha > 0.01) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(pos)
      ctx.scale(1, flat)
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.45)
      glow.addColorStop(0, palette[WARM])
      glow.addColorStop(0.2, palette[HOT])
      glow.addColorStop(1, 'transparent')
      ctx.globalAlpha = Math.min(1, 0.22 * coreAlpha * centerFade)
      ctx.fillStyle = glow
      ctx.fillRect(-R, -R, R * 2, R * 2)
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.1)
      halo.addColorStop(0, palette[ARM])
      halo.addColorStop(1, 'transparent')
      ctx.globalAlpha = Math.min(1, 0.06 * Math.min(1, coreAlpha) * centerFade)
      ctx.fillStyle = halo
      ctx.fillRect(-R * 1.2, -R * 1.2, R * 2.4, R * 2.4)
      ctx.restore()
    }

    // Estelas de movimiento durante la caída, una ruta por color.
    if (streaks > 0.02) {
      ctx.lineCap = 'round'
      ctx.lineWidth = 1.2
      ctx.globalAlpha = Math.min(1, 0.38 * streaks * fadeOut)
      for (let c = 0; c < PALETTE_SIZE; c += 1) {
        ctx.strokeStyle = palette[c]
        ctx.beginPath()
        for (let i = 0; i < count; i += 1) {
          if (pColor[i] !== c || pAlpha[i] < 0.3) continue
          const dx = px[i] - qx[i]
          const dy = py[i] - qy[i]
          if (dx * dx + dy * dy < 4 || fade(px[i], py[i]) < 0.5) continue
          // Estela de 2 cuadros, para que se note el sentido del giro.
          ctx.moveTo(px[i] - dx * 2, py[i] - dy * 2)
          ctx.lineTo(px[i], py[i])
        }
        ctx.stroke()
      }
    }

    // Partículas: destello suave para las brillantes y un punto nítido para todas.
    for (let c = 0; c < PALETTE_SIZE; c += 1) {
      ctx.fillStyle = palette[c]
      const sprite = sprites[c]
      for (let i = 0; i < count; i += 1) {
        if (pColor[i] !== c) continue
        const alpha = Math.min(1, pAlpha[i] * 1.5 * fade(px[i], py[i]) * fadeOut)
        if (alpha < 0.02) continue
        const s = pDraw[i]
        if (pGlow[i]) {
          const g = s * 4
          ctx.globalAlpha = alpha * 0.55
          ctx.drawImage(sprite, px[i] - g, py[i] - g, g * 2, g * 2)
        }
        ctx.globalAlpha = alpha
        ctx.fillRect(px[i] - s / 2, py[i] - s / 2, s, s)
      }
    }
    ctx.restore()
  }

  return {
    step,
    draw,
    get reveal() {
      return reveal
    },
    get done() {
      return done
    },
  }
}
