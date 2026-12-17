import { auth } from '@/config/auth'

const PUBLIC_PATHS = new Set(['/login'])

/** Sin sesión, toda ruta (salvo `/login`) redirige a `/login`. */
export default auth((req) => {
  const { pathname, origin } = req.nextUrl
  const isPublic = PUBLIC_PATHS.has(pathname)

  if (!req.auth && !isPublic) {
    return Response.redirect(new URL('/login', origin))
  }

  if (req.auth && isPublic) {
    return Response.redirect(new URL('/', origin))
  }
})

export const config = {
  /**
   * `worker-api` es el proxy al worker: el registro (POST /users) viaja con el JWT de Firebase
   * antes de que exista la sesión de NextAuth, así que no debe redirigir a /login.
   */
  matcher: ['/((?!api|worker-api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
