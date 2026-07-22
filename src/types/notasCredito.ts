export type NotaCredito = {
  numeroNota: string
  claveAcceso: string
  fechaEmision: string
  horaEmision: string
  ambiente: string
  estado: string
  codigo: string
  tipoEmision: string

  numeroFactura: string
  claveAccesoFactura: string
  fechaFactura: string

  motivo: string
  cliente: string

  totalSinImpuestos: string
  totalConImpuestos: string
  creditoUsado: string

  usuario: string
  ip: string
}

export type NotaCreditoAPI = {
  numeroNota: string
  claveAcceso: string
  fechaEmision: string
  horaEmision: string
  ambiente: string
  estado: string
  codigo: string
  tipoEmision: string

  numeroFactura: string
  claveAccesoFactura: string
  fechaFactura: string

  motivo: string
  cliente: string

  totalSinImpuestos: string
  totalConImpuestos: string
  creditoUsado: string

  usuario: string
  ip: string
}

export type NotaCreditoDetalle = {
  numeroNota: string
  producto: string
  cantidad: string
  precio: string
  iva: string
  numeroFactura: string
}

export type NotaCreditoDetalleAPI = {
  numeroNota: string
  producto: string
  cantidad: string
  precio: string
  iva: string
  numeroFactura: string
}