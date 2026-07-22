import { fetchApi } from "../http"
import {
  FacturaAPI,
  ProcesarFacturaConsumidorFinalAPI
} from "../../types/procesos/facturas"
import { ProcesarPendienteDocumentoAPI } from "@/src/types/procesarPendiente"

// ==========================================
// CREAR FACTURA
// POST /api/facturas
// ==========================================
export const crearFactura = (data: FacturaAPI) =>
  fetchApi("/facturas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// PREVIEW FACTURA
// POST /api/facturas/preview
// ==========================================
export const previewFactura = (data: FacturaAPI) =>
  fetchApi("/facturas/preview", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// AUTORIZAR FACTURA PENDIENTE
// POST /api/facturas/autorizar-pendiente
// ==========================================
export const autorizarFacturaPendiente = (
  data: ProcesarPendienteDocumentoAPI
) =>
  fetchApi("/facturas/autorizar-pendiente", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// PROCESAR FACTURA CONSUMIDOR FINAL
// POST /api/facturas/procesar-consumidor-final
// ==========================================
export const procesarFacturaConsumidorFinal = (
  data: ProcesarFacturaConsumidorFinalAPI
) =>
  fetchApi("/facturas/procesar-consumidor-final", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
// ==========================================
// REPROCESAR FACTURA PENDIENTE NORMAL
// POST /api/facturas/reprocesar-pendiente
// ==========================================
export const reprocesarFacturaPendiente = (
  data: ProcesarFacturaConsumidorFinalAPI
) =>
  fetchApi("/facturas/reprocesar-pendiente", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
