export type ProcesarPendienteDocumentoAPI = {
  tipoDocumento: "FACTURA" | "NOTA_CREDITO" | "RETENCION"
  numeroDocumento: string
  fecha: string
  usuario: string
  ip: string
  proceso?: "AUTORIZACION" | "PDF" | "CORREO"
}