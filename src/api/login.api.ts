import { fetchApi } from "./http"
import { LoginAPI } from "../types/login"

// =========================================
// LOGIN SOLO CLAVE
// GET /api/login/{clave}
// =========================================
export const login = (clave: string) =>
  fetchApi<LoginAPI>(
    `/login/${encodeURIComponent(clave)}`
  )


// =========================================
// LOGIN CON USUARIO
// POST /api/login
// =========================================
export const loginConUsuario = (data: Partial<LoginAPI>) =>
  fetchApi("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })


// =========================================
// VALIDAR CLAVE ELIMINAR
// GET /api/login/eliminar/{clave}
// =========================================
export const validarClaveEliminar = (clave: string) =>
  fetchApi<string>(
    `/login/eliminar/${encodeURIComponent(clave)}`
  )


// =========================================
// VALIDAR CLAVE TOTALES
// GET /api/login/totales/{clave}
// =========================================
export const validarClaveTotales = (clave: string) =>
  fetchApi<string>(
    `/login/totales/${encodeURIComponent(clave)}`
  )


// =========================================
// VALIDAR CLAVE CONSULTA
// GET /api/login/consulta/{clave}
// =========================================
export const validarClaveConsulta = (clave: string) =>
  fetchApi<string>(
    `/login/consulta/${encodeURIComponent(clave)}`
  )


// =========================================
// VALIDAR CLAVE TABLAS
// GET /api/login/tablas/{clave}
// =========================================
export const validarClaveTablas = (clave: string) =>
  fetchApi<string>(
    `/login/tablas/${encodeURIComponent(clave)}`
  )