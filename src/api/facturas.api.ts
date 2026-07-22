import { fetchApi } from "./http"
import { FacturacionAPI } from "../types/facturas"

// ==========================================
// INSERTAR
// ==========================================
export const insertarFacturacion = (data: FacturacionAPI) =>
  fetchApi("/facturacion-tabla/insertar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR
// ==========================================
export const eliminarFacturacion = (data: FacturacionAPI) =>
  fetchApi("/facturacion-tabla/eliminar", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

// ==========================================
// ELIMINAR POR SECUENCIAL
// ==========================================
export const eliminarPorSecuencial = (
  numeroFactura: string,
  usuario: string,
  ip: string
) =>
  fetchApi(
    `/facturacion-tabla/secuencial/${encodeURIComponent(numeroFactura)}`,
    {
      method: "DELETE"
    }
  )

// ==========================================
// CONSULTAR POR NUMERO
// ==========================================
export const obtenerPorNumero = (numeroFactura: string) =>
  fetchApi(
    `/facturacion-tabla/numero/${encodeURIComponent(numeroFactura)}`
  )

// ==========================================
// CONSULTAR POR FECHAS
// ==========================================
export const obtenerFacturasPorFechas = (
  desde: string,
  hasta: string
) =>
  fetchApi(
    `/facturacion-tabla/fechas?desde=${encodeURIComponent(desde)}&hasta=${encodeURIComponent(hasta)}`
  )

// ==========================================
// CONSULTAR POR FECHAS + CLIENTE
// ==========================================
export const obtenerFacturasPorCliente = (
  desde: string,
  hasta: string,
  cliente: string
) =>
  fetchApi(
    `/facturacion-tabla/fechas-cliente?desde=${encodeURIComponent(desde)}&hasta=${encodeURIComponent(hasta)}&cliente=${encodeURIComponent(cliente)}`
  )

// ==========================================
// PENDIENTES
// ==========================================
export const obtenerPendientes = (
  desde: string,
  hasta: string
) =>
  fetchApi(
    `/facturacion-tabla/pendientes?desde=${encodeURIComponent(desde)}&hasta=${encodeURIComponent(hasta)}`
  )

// ==========================================
// CONSUMIDOR FINAL
// ==========================================
export const obtenerConsumidorFinal = (
  desde: string,
  hasta: string
) =>
  fetchApi(
    `/facturacion-tabla/consumidor-final?desde=${encodeURIComponent(desde)}&hasta=${encodeURIComponent(hasta)}`
  )

// ==========================================
// CLIENTES
// ==========================================
export const obtenerClientesFacturacion = () =>
  fetchApi("/facturacion-tabla/clientes")

// ==========================================
// PRODUCTOS
// ==========================================
export const obtenerProductosFacturacion = () =>
  fetchApi("/facturacion-tabla/productos")

// ==========================================
// FORMAS DE PAGO
// ==========================================
export const obtenerFormasPagoFacturacion = () =>
  fetchApi("/facturacion-tabla/formas-pago")

// ==========================================
// SECUENCIAL PENDIENTE
// ==========================================
export const obtenerSecuencialPendiente = () =>
  fetchApi("/facturacion-tabla/secuencial-pendiente")

// ==========================================
// SECUENCIAL CONSUMIDOR FINAL
// ==========================================
export const obtenerSecuencialConsumidor = () =>
  fetchApi("/facturacion-tabla/secuencial-consumidor")