import { fetchApi } from "./http"
import { PendienteAPI } from "../types/pendiente"

// ==========================================
// GET LISTADO
// ==========================================
export const obtenerPendientes = () =>
  fetchApi("/pendientes")

// ==========================================
// GET UNO POR NUMERO
// ==========================================
export const obtenerPendiente = (numeroDocumento: string) =>
  fetchApi(
    `/pendientes/${encodeURIComponent(numeroDocumento)}`
  )

// ==========================================
// GET UNO POR NUMERO Y TIPO
// ==========================================
export const obtenerPendientePorNumeroYTipo = (
  numeroDocumento: string,
  tipo: string
) =>
  fetchApi(
    `/pendientes/${encodeURIComponent(numeroDocumento)}/${encodeURIComponent(tipo)}`
  )

// ==========================================
// INSERTAR
// ==========================================
export const insertarPendiente = (data: PendienteAPI) =>
  fetchApi("/pendientes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR ESTADO
// ==========================================
export const actualizarEstadoPendiente = (
  numeroDocumento: string,
  estado: string,
  tipo: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/pendientes/estado?numeroDocumento=${encodeURIComponent(numeroDocumento)}&estado=${encodeURIComponent(estado)}&tipo=${encodeURIComponent(tipo)}&usuario=${encodeURIComponent(usuario)}&ip=${encodeURIComponent(ip)}`,
    {
      method: "PUT"
    }
  )

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarPendiente = (
  numeroDocumento: string,
  tipo: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/pendientes?numeroDocumento=${encodeURIComponent(numeroDocumento)}&tipo=${encodeURIComponent(tipo)}&usuario=${encodeURIComponent(usuario)}&ip=${encodeURIComponent(ip)}`,
    {
      method: "DELETE"
    }
  )

// ==========================================
// GET ESTADO PENDIENTE
// ==========================================
export const obtenerEstadoPendiente = (tipo: string) =>
  fetchApi(
    `/pendientes/estado/pendiente/${encodeURIComponent(tipo)}`
  )

// ==========================================
// GET ESTADO AUTORIZACION
// ==========================================
export const obtenerEstadoAutorizacionPendiente = (tipo: string) =>
  fetchApi(
    `/pendientes/estado/autorizacion/${encodeURIComponent(tipo)}`
  )

// ==========================================
// GET ESTADO CORREO
// ==========================================
export const obtenerEstadoCorreoPendiente = (tipo: string) =>
  fetchApi(
    `/pendientes/estado/correo/${encodeURIComponent(tipo)}`
  )

// ==========================================
// GET ACCION BOTON UI
// ==========================================
export const obtenerAccionPendiente = (
  numeroDocumento: string,
  tipo: string
) =>
  fetchApi(
    `/pendientes/accion/${encodeURIComponent(numeroDocumento)}/${encodeURIComponent(tipo)}`
  )