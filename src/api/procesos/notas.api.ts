import { fetchApi } from "../http"
import {
  NotaCreditoAPI,
  AutorizarNotaCreditoAPI
} from "../../types/procesos/notas"
import { ProcesarPendienteDocumentoAPI } from "@/src/types/procesarPendiente"

// ==========================================
// CREAR NOTA DE CREDITO
// POST /api/notascredito/crear
// ==========================================
export const crearNotaCredito = (data: NotaCreditoAPI) =>
  fetchApi("/notas/crear", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// PREVIEW NOTA DE CREDITO
// POST /api/notascredito/preview
// ==========================================
export const previewNotaCredito = (data: NotaCreditoAPI) =>
  fetchApi("/notas/preview", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// PROCESAR DESDE AUTORIZACION
// POST /api/notascredito/procesar-autorizacion
// ==========================================
export const procesarAutorizacionNotaCredito = (
  data: ProcesarPendienteDocumentoAPI
) =>
  fetchApi("/notas/procesar-autorizacion", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })