import type { FileKind } from '@/types/file.types'

const MB = 1024 * 1024

/** Mismos límites y MIME que el worker (`utils/file-upload.ts`); el worker es quien manda. */
export const MAX_PHOTO_BYTES = 10 * MB
export const MAX_VIDEO_BYTES = 100 * MB

const KIND_BY_MIME: Record<string, FileKind | undefined> = {
  'image/jpeg': 'photo',
  'image/png': 'photo',
  'image/webp': 'photo',
  'image/gif': 'photo',
  'video/mp4': 'video',
  'video/webm': 'video',
  'video/quicktime': 'video',
}

/** Valor para el atributo `accept` del input. */
export const GALLERY_ACCEPT = Object.keys(KIND_BY_MIME).join(',')

export interface FileCandidate {
  name: string
  type: string
  size: number
}

/** Mensaje de error para el usuario, o `null` si el archivo se puede subir. */
export function validateGalleryFile(file: FileCandidate): string | null {
  const kind = KIND_BY_MIME[file.type.toLowerCase()]
  if (!kind) {
    return `"${file.name}": tipo no permitido (solo fotos JPG, PNG, WebP o GIF y videos MP4, WebM o MOV)`
  }
  if (file.size <= 0) {
    return `"${file.name}": el archivo está vacío`
  }
  const limit = kind === 'photo' ? MAX_PHOTO_BYTES : MAX_VIDEO_BYTES
  if (file.size > limit) {
    return `"${file.name}": supera el máximo de ${limit / MB} MB para ${kind === 'photo' ? 'fotos' : 'videos'}`
  }
  return null
}

/** Nombre de descarga seguro para el sistema de archivos. */
export function safeDownloadName(name: string): string {
  const cleaned = name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim()
  return cleaned === '' ? 'archivo' : cleaned
}
