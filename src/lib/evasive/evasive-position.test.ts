import { describe, expect, it } from 'vitest'
import { pickEvasivePosition, type Rect } from './evasive-position'

const container = { width: 400, height: 300 }
const button = { width: 80, height: 40 }
const margin = 16

/** Generador pseudoaleatorio determinista (mulberry32). */
function seeded(seed: number) {
  let s = seed
  return () => {
    s |= 0
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe('pickEvasivePosition', () => {
  it('siempre queda dentro del contenedor respetando el margen', () => {
    const random = seeded(1)
    for (let i = 0; i < 500; i++) {
      const p = pickEvasivePosition({ container, button, margin, avoid: [], random })
      expect(p.x).toBeGreaterThanOrEqual(margin)
      expect(p.y).toBeGreaterThanOrEqual(margin)
      expect(p.x + button.width).toBeLessThanOrEqual(container.width - margin)
      expect(p.y + button.height).toBeLessThanOrEqual(container.height - margin)
    }
  })

  it('no cubre las zonas a evitar', () => {
    const yes: Rect = { x: 150, y: 120, width: 100, height: 40 }
    const random = seeded(7)
    for (let i = 0; i < 300; i++) {
      const p = pickEvasivePosition({ container, button, margin, avoid: [yes], gap: 8, random })
      const intersects =
        p.x < yes.x + yes.width + 8 &&
        p.x + button.width + 8 > yes.x &&
        p.y < yes.y + yes.height + 8 &&
        p.y + button.height + 8 > yes.y
      expect(intersects).toBe(false)
    }
  })

  it('con contenedor menor que el botón no sale de [0, ...]', () => {
    const p = pickEvasivePosition({
      container: { width: 50, height: 20 },
      button,
      margin,
      avoid: [],
    })
    expect(p.x).toBeGreaterThanOrEqual(0)
    expect(p.y).toBeGreaterThanOrEqual(0)
  })

  it('si no hay lugar libre devuelve una esquina dentro del área', () => {
    const everything: Rect = { x: 0, y: 0, width: 400, height: 300 }
    const p = pickEvasivePosition({ container, button, margin, avoid: [everything] })
    expect(p.x).toBeGreaterThanOrEqual(margin)
    expect(p.x + button.width).toBeLessThanOrEqual(container.width - margin)
    expect(p.y).toBeGreaterThanOrEqual(margin)
    expect(p.y + button.height).toBeLessThanOrEqual(container.height - margin)
  })
})
