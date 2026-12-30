import { describe, expect, it } from 'vitest'
import { findActiveSection, SECTION_GAP_PX, sectionScrollTop } from './space-index'

describe('findActiveSection', () => {
  const sections = [
    { id: 'a', top: -300 },
    { id: 'b', top: 80 },
    { id: 'c', top: 600 },
  ]

  it('elige la última sección que pasó el límite', () => {
    expect(findActiveSection(sections, 100, false)).toBe('b')
  })

  it('marca la primera sección antes de llegar a ella', () => {
    expect(findActiveSection([{ id: 'a', top: 400 }], 100, false)).toBe('a')
    expect(findActiveSection([], 100, false)).toBeNull()
  })

  it('al final de la página marca la última', () => {
    expect(findActiveSection(sections, 100, true)).toBe('c')
    expect(findActiveSection([], 100, true)).toBeNull()
  })
})

describe('sectionScrollTop', () => {
  it('deja lugar para la barra fija', () => {
    expect(sectionScrollTop(500, 200, 60)).toBe(640 - SECTION_GAP_PX)
  })

  it('nunca es negativo', () => {
    expect(sectionScrollTop(20, 0, 60)).toBe(0)
  })
})
