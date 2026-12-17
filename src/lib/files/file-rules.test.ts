import { describe, expect, it } from 'vitest'
import {
  MAX_PHOTO_BYTES,
  MAX_VIDEO_BYTES,
  safeDownloadName,
  validateGalleryFile,
} from './file-rules'

const file = (type: string, size: number, name = 'a') => ({ name, type, size })

describe('validateGalleryFile', () => {
  it('acepta fotos y videos permitidos dentro del límite', () => {
    expect(validateGalleryFile(file('image/jpeg', 1000))).toBeNull()
    expect(validateGalleryFile(file('IMAGE/PNG', MAX_PHOTO_BYTES))).toBeNull()
    expect(validateGalleryFile(file('video/quicktime', MAX_VIDEO_BYTES))).toBeNull()
  })

  it('rechaza tipos no permitidos con el nombre del archivo', () => {
    expect(validateGalleryFile(file('application/pdf', 10, 'x.pdf'))).toContain('"x.pdf"')
    expect(validateGalleryFile(file('image/heic', 10))).toContain('tipo no permitido')
    expect(validateGalleryFile(file('', 10))).toContain('tipo no permitido')
  })

  it('rechaza vacíos y excesos de tamaño (10 MB fotos, 100 MB videos)', () => {
    expect(validateGalleryFile(file('image/png', 0))).toContain('vacío')
    expect(validateGalleryFile(file('image/png', MAX_PHOTO_BYTES + 1))).toContain('10 MB')
    expect(validateGalleryFile(file('video/mp4', MAX_PHOTO_BYTES + 1))).toBeNull()
    expect(validateGalleryFile(file('video/mp4', MAX_VIDEO_BYTES + 1))).toContain('100 MB')
  })
})

describe('safeDownloadName', () => {
  it('reemplaza caracteres inválidos y evita nombres vacíos', () => {
    expect(safeDownloadName('a/b:c.png')).toBe('a_b_c.png')
    expect(safeDownloadName('  ')).toBe('archivo')
    expect(safeDownloadName('foto linda.jpg')).toBe('foto linda.jpg')
  })
})
