# nat-front

Frontend de **Nat**: Next.js 15 (App Router) + React 19 sobre Cloudflare con OpenNext. Spec en `backlog/docs/nat/doc-3`.

## Stack

Tailwind 4 · shadcn/ui (Radix + CVA) · TanStack Query · React Hook Form + Zod · Firebase + NextAuth · date-fns + react-day-picker.

## Comandos

| Comando                                 | Descripción                                   |
| --------------------------------------- | --------------------------------------------- |
| `npm run dev`                           | Next dev (Turbopack) en http://localhost:3000 |
| `npm run build`                         | Build de Next                                 |
| `npm run cf:build`                      | Build OpenNext para Cloudflare                |
| `npm run preview` / `deploy`            | Preview / deploy con OpenNext                 |
| `npm run cf-typegen`                    | Regenera `cloudflare-env.d.ts`                |
| `npm run lint` / `format` / `typecheck` | Calidad                                       |

## Configuración

1. Copiar `env.example` a `.env.local` y completar Firebase / NextAuth.
2. Levantar `nat-worker` (`npm run dev` en `nat-worker`, puerto 8787).
3. El proxy `src/app/worker-api/[[...path]]/route.ts` reenvía `/worker-api/*` a `USER_WORKER_ORIGIN/api/*` (por defecto `http://localhost:8787` en dev). Ejemplo: `/worker-api/v1/health` → `/api/v1/health`.

## Estructura

```
src/
  app/                 # App Router (layout, page, worker-api proxy)
  components/{ui,layout}
  config/              # firebase
  constants/           # common (opciones React Query)
  hooks/<dominio>/     # <dominio>.keys.ts + use-*.ts
  lib/{api,utils,url-params}
  providers/           # QueryProvider
  types/
```

El hook `useHealth` y `WorkerStatus` verifican el proxy contra `GET /api/v1/health`. La autenticación (NextAuth + Firebase) se completa en la historia de login.
