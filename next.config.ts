import type { NextConfig } from 'next'

/**
 * El proxy a USER_WORKER_ORIGIN está en `src/app/worker-api/[[...path]]/route.ts`
 * (los rewrites en config rompen OpenNext si el destino lleva `:puerto`, p. ej. `:8787`).
 */
const nextConfig: NextConfig = {}

export default nextConfig

// Habilita `getCloudflareContext()` en `next dev`
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'
initOpenNextCloudflareForDev()
