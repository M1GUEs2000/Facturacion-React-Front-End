import { fetchApi } from "./http"
import { ClienteAPI } from "../types/cliente"

// =========================================
// GET TODOS
// GET /api/clientes
// =========================================
export const obtenerClientes = (filtro: string = "") =>
  fetchApi<ClienteAPI[]>(`/clientes?filtro=${encodeURIComponent(filtro)}`)


// =========================================
// GET CLIENTE
// GET /api/clientes/{cedula}
// =========================================
export const obtenerCliente = (cedula: string) =>
  fetchApi<ClienteAPI>(`/clientes/${cedula}`)


// =========================================
// INSERTAR
// POST /api/clientes
// =========================================
export const insertarCliente = (data: Partial<ClienteAPI>) =>
  fetchApi("/clientes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })


// =========================================
// ACTUALIZAR
// PUT /api/clientes
// =========================================
export const actualizarCliente = (data: Partial<ClienteAPI>) =>
  fetchApi("/clientes", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })


// =========================================
// ELIMINAR
// DELETE /api/clientes/{cedula}?nombre=
// Usuario e Ip se agregan automáticamente
// =========================================
export const eliminarCliente = (
  cedula: string,
  nombre: string
) =>
  fetchApi(
    `/clientes/${cedula}?nombre=${encodeURIComponent(nombre)}`,
    {
      method: "DELETE"
    }
  )