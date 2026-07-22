import { fetchApi } from "./http"
import { EmpresaAPI } from "../types/empresa"

// ==========================================
// GET LISTADO
// ==========================================
export const obtenerEmpresas = (nombre: string = "") =>
  fetchApi(
    `/empresas?nombre=${encodeURIComponent(nombre)}`
  )

// ==========================================
// GET UNA
// ==========================================
export const obtenerEmpresa = (nombre: string) =>
  fetchApi(
    `/empresas/${encodeURIComponent(nombre)}`
  )

// ==========================================
// INSERTAR
// ==========================================
export const insertarEmpresa = (data: EmpresaAPI) =>
  fetchApi("/empresas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ACTUALIZAR
// ==========================================
export const actualizarEmpresa = (data: EmpresaAPI) =>
  fetchApi("/empresas", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarEmpresa = (
  nombre: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/empresas/${encodeURIComponent(nombre)}?usuario=${encodeURIComponent(usuario)}&ip=${encodeURIComponent(ip)}`,
    {
      method: "DELETE"
    }
  )

// ==========================================
// ACTUALIZAR ESTADO RUC
// ==========================================
export const actualizarEstadoRucEmpresa = (
  nombreEmpresa: string,
  nuevoEstado: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/empresas/estado-ruc?nombreEmpresa=${encodeURIComponent(nombreEmpresa)}&nuevoEstado=${encodeURIComponent(nuevoEstado)}&usuario=${encodeURIComponent(usuario)}&ip=${encodeURIComponent(ip)}`,
    {
      method: "PATCH"
    }
  )