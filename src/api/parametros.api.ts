import { fetchApi } from "./http"
import { ParametrosFacturaAPI } from "../types/parametrosFactura"

// ==========================================
// GET LISTADO
// ==========================================
export const obtenerParametrosFacturas = () =>
  fetchApi("/parametrosfacturas")

// ==========================================
// GET UNO POR NOMBRE
// ==========================================
export const obtenerParametrosFactura = (nombre: string) =>
  fetchApi(
    `/parametrosfacturas/${encodeURIComponent(nombre)}`
  )

// ==========================================
// VALIDAR SI ES PRODUCCION
// ==========================================
export const esProduccionParametrosFactura = (nombre: string) =>
  fetchApi(
    `/parametrosfacturas/es-produccion/${encodeURIComponent(nombre)}`
  )

// ==========================================
// CAMBIAR A PRODUCCION
// ==========================================
export const cambiarAProduccionParametrosFactura = (nombre: string) =>
  fetchApi(
    `/parametrosfacturas/cambiar-produccion/${encodeURIComponent(nombre)}`,
    {
      method: "PUT"
    }
  )

// ==========================================
// INSERTAR
// ==========================================
export const insertarParametrosFactura = (
  data: ParametrosFacturaAPI
) =>
  fetchApi("/parametrosfacturas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarParametrosFactura = (
  data: ParametrosFacturaAPI
) =>
  fetchApi("/parametrosfacturas", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarParametrosFactura = (
  nombre: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/parametrosfacturas/${encodeURIComponent(nombre)}?usuario=${encodeURIComponent(usuario)}&ip=${encodeURIComponent(ip)}`,
    {
      method: "DELETE"
    }
  )