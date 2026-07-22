import { ProcesarPendienteDocumentoAPI } from "../types/procesarPendiente"

export const obtenerFechaDocumento = (tipoDocumento: string, row: any) => {
  if (tipoDocumento === "FACTURA") {
    return String(row.fecha ?? row.FECHA ?? "").trim()
  }

  if (tipoDocumento === "RETENCION") {
    return String(row.fechaEmision ?? row.FECHAEMISION ?? "").trim()
  }

  return String(row.fechaEmision ?? row.FECHAEMISION ?? "").trim()
}

export const obtenerNumeroDocumento = (tipoDocumento: string, row: any) => {
  if (tipoDocumento === "FACTURA") {
    return String(row.numeroFactura ?? row.NUMEROFACTURA ?? "").trim()
  }

  if (tipoDocumento === "RETENCION") {
    return String(row.numeroRetencion ?? row.NUMERORETENCION ?? "").trim()
  }

  return String(row.numeroNota ?? row.NUMERONOTA ?? "").trim()
}

export const obtenerProcesoDocumento = (
  accion: string
): "AUTORIZACION" | "CORREO" => {
  const accionUpper = String(accion ?? "").trim().toUpperCase()

  if (accionUpper === "ENVIAR_CORREO" || accionUpper === "CORREO") {
    return "CORREO"
  }

  return "AUTORIZACION"
}

export const construirSolicitudPendiente = (
  tipoDocumento: "FACTURA" | "NOTA_CREDITO" | "RETENCION",
  row: any,
  usuario: string,
  ip: string,
  proceso?: "AUTORIZACION" | "PDF" | "CORREO"
): ProcesarPendienteDocumentoAPI => {
  const accion = String(row.accion ?? row.ACCION ?? "").trim().toUpperCase()

  return {
    tipoDocumento,
    numeroDocumento: obtenerNumeroDocumento(tipoDocumento, row),
    fecha: obtenerFechaDocumento(tipoDocumento, row),
    usuario,
    ip,
    proceso: proceso ?? obtenerProcesoDocumento(accion)
  }
}