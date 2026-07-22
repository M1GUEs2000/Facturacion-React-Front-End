import { obtenerMensajeHttp } from "./httpMensajes"

type RespuestaBase = {
  exito?: boolean
  autorizado?: boolean
  envioCorreoExitoso?: boolean
  mensaje?: string
}

export const obtenerMensajeNotificacion = (
  res?: RespuestaBase | null,
  err?: any,
  fallback = "Proceso completado."
) => {
  const mensajeRespuesta = res?.mensaje?.toString().trim()
  if (mensajeRespuesta) return mensajeRespuesta

  const mensajeErrorRespuesta = err?.response?.data?.mensaje?.toString().trim()
  if (mensajeErrorRespuesta) return mensajeErrorRespuesta

  const mensajeError = err?.message?.toString().trim()
  if (mensajeError) return mensajeError

  const mensajeHttp = obtenerMensajeHttp(err?.response?.status)
  if (mensajeHttp) return mensajeHttp

  return fallback
}

export const obtenerTipoNotificacion = (res?: RespuestaBase | null) => {
  const exito = !!res?.exito
  const autorizado = !!res?.autorizado
  const envioCorreoExitoso = !!res?.envioCorreoExitoso

  const todoOk = exito && autorizado && envioCorreoExitoso
  const algoOk = exito || autorizado || envioCorreoExitoso

  if (todoOk) return "success"
  if (algoOk) return "info"
  return "error"
}