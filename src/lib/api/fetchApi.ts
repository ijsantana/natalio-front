/**
 * Cliente HTTP JSON alineado a `cursor-rules/front` (hooks + queryFn).
 * Las rutas suelen ser relativas (p. ej. `/worker-api/v1/...`) vía rewrites de Next.
 */

export class APIError extends Error {
  readonly status: number
  readonly body?: unknown

  constructor(message: string, status: number, body?: unknown) {
    super(message)
    this.name = 'APIError'
    this.status = status
    this.body = body
  }
}

async function parseErrorBody(res: Response): Promise<unknown> {
  const text = await res.text()
  if (!text) return undefined
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

function messageFromBody(body: unknown, fallback: string): string {
  if (body && typeof body === 'object' && 'message' in body) {
    const m = (body as { message?: unknown }).message
    if (typeof m === 'string') return m
  }
  return fallback
}

export function extractErrorMessage(error: unknown): string {
  if (error instanceof APIError) return error.message
  if (error instanceof Error) return error.message
  return 'Ocurrió un error inesperado.'
}

/**
 * GET/POST JSON con errores tipados como `APIError`.
 */
export async function fetchApi<T>(input: string, init: RequestInit = {}): Promise<T> {
  const { headers: initHeaders, body, method = 'GET', ...rest } = init
  const headers = new Headers(initHeaders)
  // Con FormData el navegador arma el Content-Type multipart con su boundary.
  if (body != null && !(body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const res = await fetch(input, {
    ...rest,
    method,
    body,
    headers,
  })

  if (!res.ok) {
    const body = await parseErrorBody(res)
    throw new APIError(
      messageFromBody(body, res.statusText || 'Error del servidor'),
      res.status,
      body,
    )
  }

  if (res.status === 204) {
    return undefined as T
  }

  const text = await res.text()
  if (!text) {
    return undefined as T
  }

  return JSON.parse(text) as T
}
