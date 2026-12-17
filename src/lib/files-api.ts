import type { Dispatch } from 'react'
import { APIError } from '@/lib/api/fetchApi'
import { resolveClientFirebaseIdToken } from '@/lib/resolve-client-firebase-id-token'
import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { GalleryFile } from '@/types/file.types'

export const FILES_API_PATH = '/worker-api/v1/files'

export function listFiles(): Promise<GalleryFile[]> {
  return fetchWorkerApi<GalleryFile[]>(FILES_API_PATH)
}

export function deleteFile(id: number): Promise<void> {
  return fetchWorkerApi<void>(`${FILES_API_PATH}/${id}`, { method: 'DELETE' })
}

function messageFromResponseText(text: string, fallback: string): string {
  try {
    const parsed = JSON.parse(text) as { message?: unknown }
    return typeof parsed.message === 'string' ? parsed.message : fallback
  } catch {
    return fallback
  }
}

/**
 * Sube un archivo (`multipart/form-data`, campo `file`).
 * Usa XHR porque `fetch` no expone el progreso de subida.
 */
export async function uploadFile(file: File, onProgress?: Dispatch<number>): Promise<GalleryFile> {
  const token = await resolveClientFirebaseIdToken()
  const body = new FormData()
  body.append('file', file)

  return new Promise<GalleryFile>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', FILES_API_PATH)
    xhr.setRequestHeader('Authorization', `Bearer ${token}`)
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total)
    }
    xhr.onerror = () => reject(new APIError('No se pudo conectar para subir el archivo', 0))
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(1)
        resolve(JSON.parse(xhr.responseText) as GalleryFile)
        return
      }
      reject(
        new APIError(
          messageFromResponseText(xhr.responseText, 'No se pudo subir el archivo'),
          xhr.status,
        ),
      )
    }
    xhr.send(body)
  })
}

/** El endpoint exige Bearer: un `<a href>` no sirve, se baja como blob y se guarda con su nombre. */
export async function fetchFileBlob(id: number): Promise<Blob> {
  const token = await resolveClientFirebaseIdToken()
  const res = await fetch(`${FILES_API_PATH}/${id}/download`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    throw new APIError(
      messageFromResponseText(await res.text(), 'No se pudo descargar el archivo'),
      res.status,
    )
  }
  return res.blob()
}
