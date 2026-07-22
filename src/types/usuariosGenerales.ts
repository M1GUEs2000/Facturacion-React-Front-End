export interface UsuarioGeneralAPI {
  id?: number
  nombreUsuario: string
  contrasena: string
  rol: string
  activo: boolean
  fechaCreacion?: string
}

export interface LoginAdminAPI {
  nombreUsuario: string
  contrasena: string
}
