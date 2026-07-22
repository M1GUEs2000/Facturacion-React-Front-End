import { fetchApi } from "./http"
import { SecuencialAPI } from "../types/secuencial"

// ==========================================
// GET LISTADO
// ==========================================
export const obtenerSecuenciales = () =>
  fetchApi("/secuenciales")

// ==========================================
// GET UNO POR TIPO
// ==========================================
export const obtenerSecuencial = (tipo: string) =>
  fetchApi(
    `/secuenciales/${encodeURIComponent(tipo)}`
  )

// ==========================================
// GET SECUENCIAL REAL
// ==========================================
export const obtenerSecuencialReal = (tipo: string) =>
  fetchApi(
    `/secuenciales/${encodeURIComponent(tipo)}/real`
  )

// ==========================================
// GET SECUENCIAL FORMATEADO
// ==========================================
export const obtenerSecuencialFormateado = (tipo: string) =>
  fetchApi(
    `/secuenciales/${encodeURIComponent(tipo)}/formateado`
  )

// ==========================================
// GET CODIGO NUMERICO
// ==========================================
export const obtenerCodigoNumerico = (tipo: string) =>
  fetchApi(
    `/secuenciales/${encodeURIComponent(tipo)}/codigo`
  )

// ==========================================
// INSERTAR
// ==========================================
export const insertarSecuencial = (data: SecuencialAPI) =>
  fetchApi("/secuenciales", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarSecuencial = (data: SecuencialAPI) =>
  fetchApi("/secuenciales", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// INCREMENTAR
// ==========================================
export const incrementarSecuencial = (tipo: string) =>
  fetchApi(
    `/secuenciales/${encodeURIComponent(tipo)}/incrementar`,
    {
      method: "PUT"
    }
  )

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarSecuencial = (
  tipo: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/secuenciales/${encodeURIComponent(tipo)}`,
    {
      method: "DELETE"
    }
  )