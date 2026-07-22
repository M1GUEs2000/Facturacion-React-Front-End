import { fetchApi } from "./http"
import { ConsultaGeneral, ConsultaGeneralAPI } from "../types/consultaGeneral"


// ==========================================
// CONSULTA GENERAL DOCUMENTOS
// ==========================================

export const consultarConsultaGeneral = async (
  solicitud: ConsultaGeneral
): Promise<ConsultaGeneralAPI[]> => {

  const json: any = await fetchApi("/facturacion-tabla/consulta-general", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(solicitud)
  })

  return json.data
}