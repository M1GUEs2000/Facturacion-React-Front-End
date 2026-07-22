import { fetchApi } from "./http"
import { ProductoAPI } from "../types/producto"

// ==========================================
// GET ACTIVOS
// ==========================================
export const obtenerProductos = () =>
  fetchApi("/productos")

// ==========================================
// GET ORDEN
// ==========================================
export const obtenerProductosOrden = () =>
  fetchApi("/productos/orden")

// ==========================================
// GET ESTADOS
// ==========================================
export const obtenerEstados = () =>
  fetchApi("/productos/estados")

// ==========================================
// GET POR NOMBRE
// ==========================================
export const obtenerProducto = (nombre: string) =>
  fetchApi(`/productos/${encodeURIComponent(nombre)}`)

// ==========================================
// INSERTAR
// ==========================================
export const insertarProducto = (data: ProductoAPI) =>
  fetchApi("/productos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarProducto = (data: ProductoAPI) =>
  fetchApi("/productos", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarProducto = (
  nombre: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/productos/${encodeURIComponent(nombre)}`,
    {
      method: "DELETE"
    }
  )