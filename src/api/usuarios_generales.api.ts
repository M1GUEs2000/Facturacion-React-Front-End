import { fetchApi } from "./http"
import { LoginAdminAPI, UsuarioGeneralAPI } from "../types/usuariosGenerales"
import { RespuestaGeneral } from "../types/respuestaGeneral"

// =========================================
// VERIFICAR ADMIN (LOGIN)
// POST /api/usuariosgenerales/verificar
// =========================================
export const verificarAdmin = (data: LoginAdminAPI) =>
  fetchApi<RespuestaGeneral<UsuarioGeneralAPI>>(
    "/usuariosgenerales/verificar",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }
  )


// =========================================
// OBTENER TODOS
// GET /api/usuariosgenerales
// =========================================
export const obtenerUsuariosGenerales = () =>
  fetchApi<RespuestaGeneral<UsuarioGeneralAPI[]>>(
    "/usuariosgenerales"
  )


// =========================================
// OBTENER POR ID
// GET /api/usuariosgenerales/{id}
// =========================================
export const obtenerUsuarioGeneral = (id: number) =>
  fetchApi<RespuestaGeneral<UsuarioGeneralAPI>>(
    `/usuariosgenerales/${id}`
  )


// =========================================
// CREAR
// POST /api/usuariosgenerales
// =========================================
export const insertarUsuarioGeneral = (data: UsuarioGeneralAPI) =>
  fetchApi<RespuestaGeneral<string>>(
    "/usuariosgenerales",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }
  )


// =========================================
// ACTUALIZAR
// PUT /api/usuariosgenerales
// =========================================
export const actualizarUsuarioGeneral = (data: UsuarioGeneralAPI) =>
  fetchApi<RespuestaGeneral<string>>(
    "/usuariosgenerales",
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }
  )


// =========================================
// ELIMINAR
// DELETE /api/usuariosgenerales/{id}
// =========================================
export const eliminarUsuarioGeneral = (id: number) =>
  fetchApi<RespuestaGeneral<string>>(
    `/usuariosgenerales/${id}`,
    { method: "DELETE" }
  )
