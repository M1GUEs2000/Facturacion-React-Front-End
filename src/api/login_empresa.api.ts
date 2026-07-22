import { fetchApi } from "./http"
import { loginEmpresas } from "../types/loginEmpresas"
import { RespuestaGeneral } from "../types/respuestaGeneral"

// =========================================
// VERIFICAR EMPRESA
// POST /api/v1/loginempresasgeneral/login
// =========================================
export const verificarEmpresa = (data: Partial<loginEmpresas>) =>
  fetchApi<RespuestaGeneral<string>>(
    "/loginempresasgeneral/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }
  )
