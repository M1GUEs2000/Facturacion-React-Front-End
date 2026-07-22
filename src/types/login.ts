export interface LoginAPI {

  token?: string

  empresa: string

  claveIngreso: string

  claveEliminacion: string

  claveTotales: string

  claveConsulta: string

  claveTablas: string

  usuario?: string

    usuarioSistema?: string

  clave?: string

  ip?: string

  debeCambiarCredenciales?: boolean

}