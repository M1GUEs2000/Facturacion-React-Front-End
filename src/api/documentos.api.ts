import { API_URL } from "../config/api"

// =========================================
// HELPERS
// =========================================
const abrirDocumento = (ruta: string) => {
  window.open(`${API_URL}${ruta}`, "_blank", "noopener,noreferrer")
}

const obtenerEmpresa = () => localStorage.getItem("empresa") || ""

const construirQueryDocumento = (
  fecha: string,
  numeroDocumento: string
) => {
  const params = new URLSearchParams({
    fecha,
    numeroDocumento,
    empresa: obtenerEmpresa()
  })

  return params.toString()
}

const construirQueryNombreArchivo = (nombreArchivo: string) => {
  const params = new URLSearchParams({
    nombreArchivo,
    empresa: obtenerEmpresa()
  })

  return params.toString()
}

// =========================================
// FACTURAS
// =========================================
// GET /api/facturas/pdf-preview?nombreArchivo=...
// =========================================
export const abrirFacturaPdfPreview = (
  nombreArchivo: string
) =>
  abrirDocumento(
    `/api/v1/facturas/pdf-preview?${construirQueryNombreArchivo(nombreArchivo)}`
  )

// =========================================
// GET /api/facturas/pdf?fecha=...&numeroDocumento=...
// =========================================
export const abrirFacturaPdf = (
  fecha: string,
  numeroDocumento: string
) =>
  abrirDocumento(
    `/api/v1/facturas/pdf?${construirQueryDocumento(fecha, numeroDocumento)}`
  )

// =========================================
// GET /api/facturas/xml-autorizado?fecha=...&numeroDocumento=...
// =========================================
export const abrirFacturaXmlAutorizado = (
  fecha: string,
  numeroDocumento: string
) =>
  abrirDocumento(
    `/api/v1/facturas/xml-autorizado?${construirQueryDocumento(fecha, numeroDocumento)}`
  )

// =========================================
// NOTAS DE CREDITO
// =========================================
// GET /api/facturas/notas-credito/pdf-preview?nombreArchivo=...
// =========================================
export const abrirNotaCreditoPdfPreview = (
  nombreArchivo: string
) =>
  abrirDocumento(
    `/api/v1/facturas/notas-credito/pdf-preview?${construirQueryNombreArchivo(nombreArchivo)}`
  )

// =========================================
// GET /api/facturas/notas-credito/pdf?fecha=...&numeroDocumento=...
// =========================================
export const abrirNotaCreditoPdf = (
  fecha: string,
  numeroDocumento: string
) =>
  abrirDocumento(
    `/api/v1/facturas/notas-credito/pdf?${construirQueryDocumento(fecha, numeroDocumento)}`
  )

// =========================================
// GET /api/facturas/notas-credito/xml-autorizado?fecha=...&numeroDocumento=...
// =========================================
export const abrirNotaCreditoXmlAutorizado = (
  fecha: string,
  numeroDocumento: string
) =>
  abrirDocumento(
    `/api/v1/facturas/notas-credito/xml-autorizado?${construirQueryDocumento(fecha, numeroDocumento)}`
  )

// =========================================
// RETENCIONES
// =========================================
// GET /api/facturas/retenciones/pdf-preview?nombreArchivo=...
// =========================================
export const abrirRetencionPdfPreview = (
  nombreArchivo: string
) =>
  abrirDocumento(
    `/api/v1/facturas/retenciones/pdf-preview?${construirQueryNombreArchivo(nombreArchivo)}`
  )

// =========================================
// GET /api/facturas/retenciones/pdf?fecha=...&numeroDocumento=...
// =========================================
export const abrirRetencionPdf = (
  fecha: string,
  numeroDocumento: string
) =>
  abrirDocumento(
    `/api/v1/facturas/retenciones/pdf?${construirQueryDocumento(fecha, numeroDocumento)}`
  )

// =========================================
// GET /api/facturas/retenciones/xml-autorizado?fecha=...&numeroDocumento=...
// =========================================
export const abrirRetencionXmlAutorizado = (
  fecha: string,
  numeroDocumento: string
) =>
  abrirDocumento(
    `/api/v1/facturas/retenciones/xml-autorizado?${construirQueryDocumento(fecha, numeroDocumento)}`
  )