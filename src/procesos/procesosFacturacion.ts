import {
  FacturaAPI,
  DetalleFacturaSolicitud
} from "../types/procesos/facturas"

import {
  calcularLineaConImpuestos,
  DatosICE
} from "./helperImpuestos"

type ProductoCarrito = {
  name: string
  code: string
  price: number
  quantity: number
  iva?: string
} & DatosICE

type BuildFacturaParams = {
  items: ProductoCarrito[]

  cedulaCliente: string
  clienteTexto: string

  formaPago: string
  comentario: string

  usuario: string
  ip: string

  esFacturaElectronica: boolean
  tarifaIva: number
}

// ======================================================
// UTILIDADES MONETARIAS (TRABAJAR EN CENTAVOS)
// ======================================================

const toCents = (value: number): number => {
  return Math.round(value * 100)
}

const fromCents = (cents: number): number => {
  return Number((cents / 100).toFixed(2))
}

// ======================================================
// BUILD DETALLES
// ======================================================

export const buildDetallesFactura = (
  items: ProductoCarrito[]
): DetalleFacturaSolicitud[] => {

  return items.map(item => {

    const valor = Number(item.price.toFixed(2))
    const cantidad = Math.round(item.quantity)

    const total = Number((valor * cantidad).toFixed(2))

    return {

      Producto: item.name,

      Cantidad: cantidad,   // 👈 ENTERO

      Valor: valor,

      Total: total,

      Codigo: item.code

    }

  })

}
// ======================================================
// CALCULAR TOTAL (con ICE + IVA, igual que HelperIva del backend)
// ======================================================

export const calcularTotalFactura = (
  items: ProductoCarrito[],
  tarifaIva: number
): number => {

  const total = items.reduce((acc, item) => {
    const subtotal = item.price * item.quantity
    const { totalConImp } = calcularLineaConImpuestos(
      subtotal,
      item.quantity,
      item.iva ?? "NO",
      tarifaIva,
      item
    )
    return acc + totalConImp
  }, 0)

  return Math.round(total * 100) / 100

}

// ======================================================
// BUILD FACTURA
// ======================================================

export const buildFactura = (
  params: BuildFacturaParams
): FacturaAPI => {

  const total = calcularTotalFactura(params.items, params.tarifaIva)

  const detalles = buildDetallesFactura(params.items)

  const fecha = new Date()

const fechaPago =
  fecha.getDate().toString().padStart(2, "0") + "/" +
  (fecha.getMonth() + 1).toString().padStart(2, "0") + "/" +
  fecha.getFullYear()

  return {

    CedulaCliente: params.cedulaCliente,

    ClienteTexto: params.cedulaCliente,

    EsFacturaElectronica: params.esFacturaElectronica,

    FechaPago: fechaPago,

    TotalVisual: total.toFixed(2),

    FormaPago: params.formaPago,

    Comentario: params.comentario,

    Detalles: detalles,

    Usuario: params.usuario,

    Ip: params.ip

  }

}