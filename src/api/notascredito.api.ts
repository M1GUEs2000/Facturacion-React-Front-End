import { fetchApi } from "./http"
import {
  NotaCreditoAPI,
  NotaCreditoDetalleAPI
} from "../types/notasCredito"

// ==========================================
// INSERTAR NOTA
// ==========================================
export const insertarNotaCredito = (data: NotaCreditoAPI) =>
  fetchApi("/notascredito", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR NOTA
// ==========================================
export const actualizarNotaCredito = (data: NotaCreditoAPI) =>
  fetchApi("/notascredito", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR NOTA
// ==========================================
export const eliminarNotaCredito = (
  numeroNota: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/notascredito/${encodeURIComponent(numeroNota)}`,
    {
      method: "DELETE"
    }
  )

// ==========================================
// CONSULTAR POR NUMERO
// ==========================================
export const obtenerNotaCredito = (numeroNota: string) =>
  fetchApi(
    `/notascredito/${encodeURIComponent(numeroNota)}`
  )

// ==========================================
// LISTAR
// ==========================================
export const listarNotasCredito = (
  top: number = 20,
  filtro: string = ""
) =>
  fetchApi(
    `/notascredito?top=${encodeURIComponent(top)}&filtro=${encodeURIComponent(filtro)}`
  )

// ==========================================
// CONSULTAR POR FECHAS
// ==========================================
export const obtenerNotasPorFechas = (
  fd: string,
  fh: string
) =>
  fetchApi(
    `/notascredito/fechas?fd=${encodeURIComponent(fd)}&fh=${encodeURIComponent(fh)}`
  )

// ==========================================
// CONSULTAR POR CLIENTE
// ==========================================
export const obtenerNotasPorCliente = (
  fd: string,
  fh: string,
  cedula: string
) =>
  fetchApi(
    `/notascredito/cliente?fd=${encodeURIComponent(fd)}&fh=${encodeURIComponent(fh)}&cedula=${encodeURIComponent(cedula)}`
  )

// ==========================================
// CONSULTAR POR NUMERO + FECHAS
// ==========================================
export const obtenerPorNumeroFechas = (
  fd: string,
  fh: string,
  numeroNota: string
) =>
  fetchApi(
    `/notascredito/numero?fd=${encodeURIComponent(fd)}&fh=${encodeURIComponent(fh)}&numeroNota=${encodeURIComponent(numeroNota)}`
  )

// ==========================================
// CONSULTAR POR CLIENTE + NUMERO
// ==========================================
export const obtenerPorClienteNumero = (
  fd: string,
  fh: string,
  cedula: string,
  numeroNota: string
) =>
  fetchApi(
    `/notascredito/cliente-numero?fd=${encodeURIComponent(fd)}&fh=${encodeURIComponent(fh)}&cedula=${encodeURIComponent(cedula)}&numeroNota=${encodeURIComponent(numeroNota)}`
  )

// ==========================================
// INSERTAR DETALLE
// ==========================================
export const insertarDetalleNotaCredito = (
  data: NotaCreditoDetalleAPI
) =>
  fetchApi("/notascredito/detalle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// CONSULTAR DETALLE
// ==========================================
export const obtenerDetalleNotaCredito = (
  numeroNota: string
) =>
  fetchApi(
    `/notascredito/detalle/${encodeURIComponent(numeroNota)}`
  )

// ==========================================
// ELIMINAR DETALLE
// ==========================================
export const eliminarDetalleNotaCredito = (
  numeroNota: string
) =>
  fetchApi(
    `/notascredito/detalle/${encodeURIComponent(numeroNota)}`,
    {
      method: "DELETE"
    }
  )

// ==========================================
// RENOMBRAR NOTA
// ==========================================
export const renombrarNotaCredito = (
  vieja: string,
  nueva: string
) =>
  fetchApi(
    `/notascredito/renombrar?vieja=${encodeURIComponent(vieja)}&nueva=${encodeURIComponent(nueva)}`,
    {
      method: "PUT"
    }
  )

// ==========================================
// FACTURAS UNICAS
// ==========================================
export const obtenerFacturasUnicas = () =>
  fetchApi("/notascredito/facturas-unicas")