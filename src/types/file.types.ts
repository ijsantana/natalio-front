export type FileKind = 'photo' | 'video'

/** Archivo de la galería (`GET /files`, `POST /files` del nat-worker). */
export interface GalleryFile {
  id: number
  name: string
  url: string
  type: FileKind
  mimeType: string
  size: number
  uploadedBy: number | null
  createdAt: string
}
