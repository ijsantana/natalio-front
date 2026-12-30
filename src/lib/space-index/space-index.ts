/** Espacio entre la barra fija del índice y la sección a la que se salta. */
export const SECTION_GAP_PX = 16

/**
 * Sección activa: la última cuyo borde superior ya pasó `threshold`.
 * Al llegar al final de la página gana la última, aunque no alcance a subir hasta la barra.
 * Por encima de la primera sección (arriba de todo) se marca la primera.
 */
export function findActiveSection(
  sections: readonly { id: string; top: number }[],
  threshold: number,
  atBottom: boolean,
): string | null {
  if (atBottom) return sections.at(-1)?.id ?? null
  let active: string | null = sections[0]?.id ?? null
  for (const section of sections) {
    if (section.top > threshold) break
    active = section.id
  }
  return active
}

/** Posición de scroll que deja la sección justo debajo de la barra fija. */
export function sectionScrollTop(sectionTop: number, scrollY: number, barHeight: number): number {
  return Math.max(0, sectionTop + scrollY - barHeight - SECTION_GAP_PX)
}
