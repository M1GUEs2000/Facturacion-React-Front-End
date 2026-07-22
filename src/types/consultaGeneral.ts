export type ConsultaGeneral = {
  tipoDocumento: string
  fechaDesde: string
  fechaHasta: string
  cliente?: string
  producto?: string
  formaPago?: string
  numeroFactura?: string
  numeroRetencion?: string
  numeroNota?: string
  sujetoRetenido?: string
  estado?: string
}

export type ConsultaGeneralAPI = {
  tipoDocumento: string
  fechaDesde: string
  fechaHasta: string
  cliente?: string
  producto?: string
  formaPago?: string
  numeroFactura?: string
  numeroRetencion?: string
  numeroNota?: string
  sujetoRetenido?: string
  Estado?: string
}