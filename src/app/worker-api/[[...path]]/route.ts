import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

type RouteContext = { params: Promise<{ path?: string[] }> }

/** Base del nat-worker (`/api/v1` se arma con el path). */
function resolveWorkerBase(): string | NextResponse {
  const raw = process.env.USER_WORKER_ORIGIN?.trim()
  if (raw) {
    // Debe ser una URL absoluta con esquema (https://…); si no, `new URL` revienta con un 500 mudo.
    try {
      const { protocol } = new URL(raw)
      if (protocol !== 'http:' && protocol !== 'https:') throw new Error('esquema no soportado')
    } catch {
      return NextResponse.json(
        {
          error:
            'USER_WORKER_ORIGIN inválido: debe ser una URL absoluta con https://, sin comillas ni barra final.',
        },
        { status: 503 },
      )
    }
    return raw.replace(/\/$/, '')
  }

  // En Cloudflare este var viene de wrangler / dashboard; sin él no podemos proxy en prod.
  if (process.env.NEXTJS_ENV === 'production') {
    return NextResponse.json(
      {
        error:
          'USER_WORKER_ORIGIN no configurado: definilo en vars/secrets del Worker natalio-front.',
      },
      { status: 503 },
    )
  }

  return 'http://localhost:8787'.replace(/\/$/, '')
}

function targetUrl(base: string, request: NextRequest, segments: string[] | undefined): URL {
  const sub = segments?.filter(Boolean).join('/') ?? ''
  const pathname = sub ? `/api/${sub}` : '/api'
  const url = new URL(request.url)
  return new URL(`${pathname}${url.search}`, base)
}

async function proxy(request: NextRequest, context: RouteContext): Promise<Response> {
  const baseOrError = resolveWorkerBase()
  if (baseOrError instanceof NextResponse) return baseOrError

  const { path: segments } = await context.params
  const dest = targetUrl(baseOrError, request, segments)

  const headers = new Headers(request.headers)
  headers.delete('host')
  // El worker no ve la IP del navegador: el fetch sale del front. Reenviamos la IP original.
  const clientIp =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip')
  if (clientIp) {
    headers.set('cf-connecting-ip', clientIp)
    headers.set('x-forwarded-for', clientIp)
  }
  // El navegador manda Accept-Encoding: gzip/br. Si el Worker devuelve comprimido, en el Route
  // Handler el `fetch` de Node puede descomprimir el cuerpo pero dejar Content-Encoding en
  // cabeceras → el cliente recibe JSON “plano” con Content-Encoding: gzip → ERR_CONTENT_DECODING_FAILED.
  headers.delete('accept-encoding')

  const init: RequestInit = {
    method: request.method,
    headers,
    redirect: 'manual',
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = request.body
    Object.assign(init, { duplex: 'half' as const })
  }

  let upstream: Response
  try {
    upstream = await fetch(dest, init)
  } catch {
    return NextResponse.json(
      { error: `No se pudo contactar al backend (${dest.origin}).` },
      { status: 502 },
    )
  }
  const outHeaders = new Headers(upstream.headers)
  outHeaders.delete('content-encoding')
  outHeaders.delete('content-length')
  outHeaders.delete('transfer-encoding')

  /** RFC 9110: 204/205/304 no llevan cuerpo; NextResponse(body) con status 204 lanza. */
  const noBody = upstream.status === 204 || upstream.status === 205 || upstream.status === 304
  if (noBody) {
    return new NextResponse(null, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: outHeaders,
    })
  }

  const body = await upstream.arrayBuffer()
  return new NextResponse(body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: outHeaders,
  })
}

export async function GET(request: NextRequest, ctx: RouteContext) {
  return proxy(request, ctx)
}

export async function POST(request: NextRequest, ctx: RouteContext) {
  return proxy(request, ctx)
}

export async function PUT(request: NextRequest, ctx: RouteContext) {
  return proxy(request, ctx)
}

export async function PATCH(request: NextRequest, ctx: RouteContext) {
  return proxy(request, ctx)
}

export async function DELETE(request: NextRequest, ctx: RouteContext) {
  return proxy(request, ctx)
}

export async function HEAD(request: NextRequest, ctx: RouteContext) {
  return proxy(request, ctx)
}
