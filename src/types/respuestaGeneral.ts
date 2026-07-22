  export interface RespuestaGeneral<T> {
    exito: boolean
    mensaje: string | null
    data: T
  }