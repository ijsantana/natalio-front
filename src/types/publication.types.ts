/** Autor embebido en publication/response (worker). */
export interface PublicationAuthor {
  id: number
  displayName: string | null
  email: string
}

export interface PublicationResponse {
  id: number
  publicationId: number
  message: string
  sequence: number
  liked: boolean
  createdAt: string
  author: PublicationAuthor | null
}

export interface Publication {
  id: number
  photoUrl: string
  message: string
  liked: boolean
  createdAt: string
  author: PublicationAuthor | null
  responses: PublicationResponse[]
}

export interface PublicationsPage {
  items: Publication[]
  nextCursor: number | null
  hasMore: boolean
}
