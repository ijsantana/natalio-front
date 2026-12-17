export interface Size {
  width: number
  height: number
}

/** Rectángulo relativo al contenedor. */
export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface Point {
  x: number
  y: number
}

interface PickOptions {
  container: Size
  button: Size
  /** Distancia mínima a los bordes del contenedor. */
  margin: number
  /** Zonas que el botón no debe cubrir. */
  avoid: readonly Rect[]
  /** Holgura extra alrededor de cada zona a evitar. */
  gap?: number
  attempts?: number
  /** Inyectable para tests; devuelve un número en [0, 1). */
  random?: () => number
}

function overlaps(a: Rect, b: Rect, gap: number): boolean {
  return (
    a.x < b.x + b.width + gap &&
    a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap &&
    a.y + a.height + gap > b.y
  )
}

/**
 * Posición aleatoria (esquina superior izquierda) del botón dentro del contenedor,
 * respetando el margen y sin tapar las zonas a evitar. Si no hay lugar libre devuelve
 * la esquina del contenedor más alejada de la primera zona (nunca sale del área).
 */
export function pickEvasivePosition({
  container,
  button,
  margin,
  avoid,
  gap = 8,
  attempts = 40,
  random = Math.random,
}: PickOptions): Point {
  const minX = Math.min(margin, Math.max(0, container.width - button.width))
  const minY = Math.min(margin, Math.max(0, container.height - button.height))
  const maxX = Math.max(minX, container.width - button.width - margin)
  const maxY = Math.max(minY, container.height - button.height - margin)

  const candidate = (): Point => ({
    x: minX + random() * (maxX - minX),
    y: minY + random() * (maxY - minY),
  })

  for (let i = 0; i < attempts; i++) {
    const point = candidate()
    const rect: Rect = { ...point, ...button }
    if (!avoid.some((zone) => overlaps(rect, zone, gap))) {
      return point
    }
  }

  const corners: Point[] = [
    { x: minX, y: minY },
    { x: maxX, y: minY },
    { x: minX, y: maxY },
    { x: maxX, y: maxY },
  ]
  const free = corners.find(
    (corner) => !avoid.some((zone) => overlaps({ ...corner, ...button }, zone, gap)),
  )
  if (free) {
    return free
  }

  const reference = avoid[0]
  if (!reference) {
    return corners[0] as Point
  }
  const distance = (p: Point) => Math.hypot(p.x - reference.x, p.y - reference.y)
  return corners.reduce((best, corner) => (distance(corner) > distance(best) ? corner : best))
}
