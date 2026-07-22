export type Retencion = {
  numeroRetencion: string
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

  sujetoRetenido: string
  identificacionSujeto: string
  tipoIdentificacionSujeto: string
  direccionSujeto: string
  regimenSujeto: string

  totalBaseImponible: string
  totalRetencionRenta: string
  totalRetencionIva: string
  totalRetenido: string

  observaciones: string

  detalles: RetencionDetalle[]
}

export type RetencionAPI = {
  numeroRetencion: string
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

  sujetoRetenido: string
  identificacionSujeto: string
  tipoIdentificacionSujeto: string
  direccionSujeto: string
  regimenSujeto: string

  totalBaseImponible: string
  totalRetencionRenta: string
  totalRetencionIva: string
  totalRetenido: string

  observaciones: string

  detalles: RetencionDetalleAPI[]
}

export type RetencionDetalle = {
  tipoImpuesto: string
  codigoImpuesto: string
  baseImponible: string
  porcentajeRetencion: string
  valorRetenido: string
  tipoOperacion: string
}

export type RetencionDetalleAPI = {
  tipoImpuesto: string
  codigoImpuesto: string
  baseImponible: string
  porcentajeRetencion: string
  valorRetenido: string
  tipoOperacion: string
}