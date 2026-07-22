export type ConceptoRetencionSolicitud = {
  codigo: string
  descripcion: string
  baseImponible: number
  porcentaje: number
  valorRetenido: number
  tipoImpuesto: string
}

export type RetencionAPI = {
  tipoIdentificacion: string
  identificacion: string
  razonSocial: string
  direccion: string
  telefono: string
  correo: string
  tipoPersona: string
  esRimpe: boolean
  tipoRimpe: string
  esProfesional: boolean
  esArrendador: boolean
  numeroFactura: string
  numeroRetencion: string
  fechaFactura: string
  baseImponible: number
  iva: number
  total: number
  tipoOperacion: string
  conceptos: ConceptoRetencionSolicitud[]
  usuario: string
  ip: string
}

export type AutorizarRetencionAPI = {
  numeroRetencion: string
  claveAcceso: string
  rutaXmlFirmado: string
  identificacionProveedor: string
  usuario: string
  ip: string
  proceso: string
}