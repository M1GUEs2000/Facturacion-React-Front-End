import { fetchApi } from "./http"

// =========================================
// CAMBIAR CREDENCIALES
// PUT /api/empresas/credenciales
// =========================================
export const cambiarCredenciales = (nuevoUsuario: string, nuevaClave: string) =>
  fetchApi("/empresas/credenciales", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nuevoUsuario, nuevaClave })
  })
