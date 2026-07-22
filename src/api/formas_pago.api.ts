import { fetchApi } from "./http"
import { FormaPagoAPI } from "../types/formaPago"

// ==========================================
// GET LISTADO
// ==========================================
export const obtenerFormasPago = (filtro: string = "") =>
  fetchApi(
    `/formapago?filtro=${encodeURIComponent(filtro)}`
  )

// ==========================================
// GET UNA
// ==========================================
export const obtenerFormaPago = (formas: string) =>
  fetchApi(
    `/formapago/${encodeURIComponent(formas)}`
  )

// ==========================================
// GET TOTALES
// ==========================================
export const obtenerTotalesFormaPago = (fecha: string) =>
  fetchApi(
    `/formapago/totales/${encodeURIComponent(fecha)}`
  )

// ==========================================
// INSERTAR
// ==========================================
export const insertarFormaPago = (data: FormaPagoAPI) =>
  fetchApi("/formapago", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarFormaPago = (data: FormaPagoAPI) =>
  fetchApi("/formapago", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarFormaPago = (
  formas: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/formapago?formas=${encodeURIComponent(formas)}`,
    {
      method: "DELETE"
    }
  )