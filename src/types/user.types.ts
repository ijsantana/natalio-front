/** Respuesta de `GET /users/me` y `POST /users` (nat-worker). */
export interface CurrentUser {
  id: number
  email: string
  displayName: string | null
  avatarUrl: string | null
  role: { id: number; name: string }
}

/** Body de `POST /users` (uid y email salen del token en el worker). */
export interface RegisterUserBody {
  displayName?: string | null
  avatarUrl?: string | null
}
