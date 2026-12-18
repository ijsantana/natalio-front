import { MAX_PHOTO_BYTES } from '@/lib/files/file-rules'

const MB = 1024 * 1024

export const PUBLICATION_MESSAGE_MAX = 1000

const PHOTO_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])

export const PUBLICATION_PHOTO_ACCEPT = [...PHOTO_MIME].join(',')

/** Null si la foto es válida; mensaje de error si no. */
export function validatePublicationPhoto(file: {
  name: string
  type: string
  size: number
}): string | null {
  if (!PHOTO_MIME.has(file.type.toLowerCase())) {
    return `"${file.name}": solo se permiten fotos JPG, PNG, WebP o GIF`
  }
  if (file.size <= 0) {
    return `"${file.name}": el archivo está vacío`
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return `"${file.name}": supera el máximo de ${MAX_PHOTO_BYTES / MB} MB`
  }
  return null
}

/** Null si el mensaje es válido. */
export function validatePublicationMessage(message: string): string | null {
  const trimmed = message.trim()
  if (trimmed.length === 0) {
    return 'El mensaje no puede estar vacío'
  }
  if (trimmed.length > PUBLICATION_MESSAGE_MAX) {
    return `El mensaje supera los ${PUBLICATION_MESSAGE_MAX} caracteres`
  }
  return null
}

export function authorLabel(author: { displayName: string | null; email: string } | null): string {
  if (!author) return 'Alguien'
  const name = author.displayName?.trim()
  return name && name.length > 0 ? name : author.email
}
