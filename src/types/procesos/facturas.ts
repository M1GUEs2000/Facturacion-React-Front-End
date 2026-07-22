export type DetalleFacturaSolicitud = {

  Producto: string
  Cantidad: number
  Valor: number
  Total: number
  Codigo: string

}

export type FacturaAPI = {

  CedulaCliente: string
  ClienteTexto: string

  EsFacturaElectronica: boolean
  FechaPago: string
  TotalVisual: string

  FormaPago: string
  Comentario: string

  Detalles: DetalleFacturaSolicitud[]

  Usuario: string
  Ip: string

}

export type RespuestaFacturaAPI = {

  Exito: boolean
  Autorizado: boolean
  SecuencialRepetido: boolean
  EsElectronica: boolean

  EnvioCorreoExitoso: boolean

  NumeroDocumento: string
  ClaveAcceso: string
  RutaPdf: string
  RutaXmlAutorizado: string
  Mensaje: string

}

export type ProcesarFacturaConsumidorFinalAPI = {
  NumeroFactura: string
  Fecha: string
  Hora: string
  CedulaCliente: string
  Usuario: string
  Ip: string
}