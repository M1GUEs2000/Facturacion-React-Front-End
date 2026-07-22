export type ProductoNotaCreditoSolicitud = {
  codigo: string
  producto: string
  cantidad: number
  valor: number
  total: number
  // IVA / ICE para display con impuestos
  iva?: string
  aplicaIce?: string
  iceTipo?: string
  icePorcentaje?: string
  iceValor?: string
  iceUnidad?: string
  azucarGramos?: string
  volumen?: string
}

export type NotaCreditoAPI = {
  numeroFactura: string
  motivo: string
  productos: ProductoNotaCreditoSolicitud[]
  usuario: string
  ip: string
}

export type AutorizarNotaCreditoAPI = {
  numeroNota: string
  claveAcceso: string
  rutaXmlFirmado: string
  cedulaCliente: string
  usuario: string
  ip: string
  proceso: string
}