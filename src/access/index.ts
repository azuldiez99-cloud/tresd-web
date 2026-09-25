import type { Access, FieldAccess, PayloadRequest } from 'payload'

// Reglas de acceso (docs/05 §2). Roles: admin · editor.

type ConRol = { rol?: string | null } | null | undefined

const esAdmin = (user: ConRol): boolean => user?.rol === 'admin'
const esEditorOAdmin = (user: ConRol): boolean => user?.rol === 'admin' || user?.rol === 'editor'

export const anyone: Access = () => true

export const isAdmin: Access = ({ req }) => esAdmin(req.user)

export const isEditorOrAdmin: Access = ({ req }) => esEditorOAdmin(req.user)

/** Público: solo documentos publicados. Con sesión: también borradores. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}

/** Admin ve y edita a todos; cada usuario, solo a sí mismo. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (esAdmin(req.user)) return true
  if (!req.user) return false
  return { id: { equals: req.user.id } }
}

export const isAdminField: FieldAccess = ({ req }) => esAdmin(req.user)

export const isAdminReq = (req: PayloadRequest): boolean => esAdmin(req.user)
