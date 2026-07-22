import { fetchApi } from "../http"
import {
  RetencionAPI,
  AutorizarRetencionAPI
} from "../../types/procesos/retenciones"
import { ProcesarPendienteDocumentoAPI } from "@/src/types/procesarPendiente"

// ==========================================
// CREAR RETENCION
// POST /api/retenciones/crear
// ==========================================
export const crearRetencion = (data: RetencionAPI) =>
  fetchApi("/retenciones/crear", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// PREVIEW RETENCION
// POST /api/retenciones/preview
// ==========================================
export const previewRetencion = (data: RetencionAPI) =>
  fetchApi("/retenciones/preview", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// PROCESAR DESDE AUTORIZACION
// POST /api/retenciones/procesar-autorizacion
// ==========================================
export const procesarAutorizacionRetencion = (
  data: ProcesarPendienteDocumentoAPI
) =>
  fetchApi("/retenciones/procesar-autorizacion", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })