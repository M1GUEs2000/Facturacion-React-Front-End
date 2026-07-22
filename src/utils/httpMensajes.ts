export const obtenerMensajeHttp = (status?: number) => {
  switch (status) {
    case 200:
      return "Operación completada correctamente."
    case 202:
      return "Solicitud aceptada y aún en proceso."
    case 400:
      return "La solicitud es inválida."
    case 401:
      return "No autorizado."
    case 403:
      return "Acceso denegado."
    case 404:
      return "Recurso no encontrado."
    case 500:
      return "Error interno del servidor."
    default:
      return status ? `Respuesta HTTP ${status}.` : ""
  }
}