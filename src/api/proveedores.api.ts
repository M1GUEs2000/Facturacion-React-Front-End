import { fetchApi } from "./http"
import { ProveedorAPI } from "../types/proveedor"

// ==========================================
// GET LISTADO
// ==========================================
export const obtenerProveedores = () =>
  fetchApi("/proveedores")

// ==========================================
// GET ACTIVOS
// ==========================================
export const obtenerProveedoresActivos = () =>
  fetchApi("/proveedores/activos")

// ==========================================
// GET UNO POR ID
// ==========================================
export const obtenerProveedor = (id: number) =>
  fetchApi(
    `/proveedores/${encodeURIComponent(String(id))}`
  )

// ==========================================
// GET UNO POR IDENTIFICACION
// ==========================================
export const obtenerProveedorPorIdentificacion = (
  identificacion: string
) =>
  fetchApi(
    `/proveedores/identificacion/${encodeURIComponent(identificacion)}`
  )

// ==========================================
// INSERTAR
// ==========================================
export const insertarProveedor = (data: ProveedorAPI) =>
  fetchApi("/proveedores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarProveedor = (data: ProveedorAPI) =>
  fetchApi("/proveedores", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarProveedor = (id: number) =>
  fetchApi(
    `/proveedores/${encodeURIComponent(String(id))}`,
    {
      method: "DELETE"
    }
  )