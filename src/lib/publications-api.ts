import type { Dispatch } from 'react'
import { APIError } from '@/lib/api/fetchApi'
import { resolveClientFirebaseIdToken } from '@/lib/resolve-client-firebase-id-token'
import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { Publication, PublicationResponse, PublicationsPage } from '@/types/publication.types'

export const PUBLICATIONS_API_PATH = '/worker-api/v1/publications'
export const RESPONSES_API_PATH = '/worker-api/v1/responses'

export function listPublications(params: {
  cursor?: number
  limit?: number
}): Promise<PublicationsPage> {
  const search = new URLSearchParams()
  if (params.cursor != null) search.set('cursor', String(params.cursor))
  if (params.limit != null) search.set('limit', String(params.limit))
  const qs = search.toString()
  return fetchWorkerApi<PublicationsPage>(`${PUBLICATIONS_API_PATH}${qs ? `?${qs}` : ''}`)
}

function messageFromResponseText(text: string, fallback: string): string {
  try {
    const parsed = JSON.parse(text) as { message?: unknown }
    return typeof parsed.message === 'string' ? parsed.message : fallback
  } catch {
    return fallback
  }
}

/** Multipart `photo` + `message` (XHR para progreso). */
export async function createPublication(
  photo: File,
  message: string,
  onProgress?: Dispatch<number>,
): Promise<Publication> {
  const token = await resolveClientFirebaseIdToken()
  const body = new FormData()
  body.append('photo', photo)
  body.append('message', message)

  return new Promise<Publication>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', PUBLICATIONS_API_PATH)
    xhr.setRequestHeader('Authorization', `Bearer ${token}`)
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total)
    }
    xhr.onerror = () => reject(new APIError('No se pudo conectar para publicar', 0))
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(1)
        resolve(JSON.parse(xhr.responseText) as Publication)
        return
      }
      reject(
        new APIError(
          messageFromResponseText(xhr.responseText, 'No se pudo crear la publicación'),
          xhr.status,
        ),
      )
    }
    xhr.send(body)
  })
}

export function togglePublicationLike(id: number): Promise<Publication> {
  return fetchWorkerApi<Publication>(`${PUBLICATIONS_API_PATH}/${id}/like`, { method: 'PATCH' })
}

export function createResponse(
  publicationId: number,
  message: string,
): Promise<PublicationResponse> {
  return fetchWorkerApi<PublicationResponse>(
    `${PUBLICATIONS_API_PATH}/${publicationId}/responses`,
    {
      method: 'POST',
      body: JSON.stringify({ message }),
    },
  )
}

export function toggleResponseLike(id: number): Promise<PublicationResponse> {
  return fetchWorkerApi<PublicationResponse>(`${RESPONSES_API_PATH}/${id}/like`, {
    method: 'PATCH',
  })
}
