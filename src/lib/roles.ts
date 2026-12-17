/** Nombres en la tabla `roles` (D1): invitada/o = `people`; administración = `admin`. */
export const ROLE_NAME = {
  people: 'people',
  admin: 'admin',
} as const

export type RoleName = (typeof ROLE_NAME)[keyof typeof ROLE_NAME]

export function isAdminRole(roleName: string | null | undefined): boolean {
  return roleName === ROLE_NAME.admin
}
