import { fetchApi } from "./http"
import { RetencionAPI } from "../types/retenciones"

// ==========================================
// INSERTAR
// ==========================================
export const insertarRetencion = (data: RetencionAPI) =>
  fetchApi("/retencionestabla", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarRetencion = (
  numero: string,
  data: RetencionAPI
) =>
  fetchApi(`/retencionestabla/${encodeURIComponent(numero)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarRetencion = (numero: string) =>
  fetchApi(
    `/retencionestabla/${encodeURIComponent(numero)}`,
    {
      method: "DELETE"
    }
  )

// ==========================================
// CONSULTAR UNA
// ==========================================
export const obtenerRetencion = (numero: string) =>
  fetchApi(
    `/retencionestabla/${encodeURIComponent(numero)}`
  )

// ==========================================
// LISTAR
// ==========================================
export const listarRetenciones = (
  top: number = 50,
  filtro: string = ""
) =>
  fetchApi(
    `/retencionestabla?top=${encodeURIComponent(top)}&filtro=${encodeURIComponent(filtro)}`
  )

// ==========================================
// CONSULTA AVANZADA
// ==========================================
export const consultarRetencionesAvanzado = (
  fechaDesde: string,
  fechaHasta: string,
  sujetoRetenido: string,
  numeroRetencion: string,
  numeroFactura: string
) =>
  fetchApi(
    `/retencionestabla/avanzado?fechaDesde=${encodeURIComponent(fechaDesde)}&fechaHasta=${encodeURIComponent(fechaHasta)}&sujetoRetenido=${encodeURIComponent(sujetoRetenido)}&numeroRetencion=${encodeURIComponent(numeroRetencion)}&numeroFactura=${encodeURIComponent(numeroFactura)}`
  )