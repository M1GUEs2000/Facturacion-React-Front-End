import { NotaCreditoAPI, ProductoNotaCreditoSolicitud } from "../types/procesos/notas"
import { calcularLineaConImpuestos } from "./helperImpuestos"

export type FacturaOption = {
  numeroFactura: string
  cliente?: string;
  fecha?: string;
}

export type DtoFacturacionUI = {
  fecha: string
  formaDePago: string
  producto: string
  cantidad: string
  total: string
  cliente: string
  hora: string
  numeroFactura: string
}

export type FacturaDetalle = {
  numeroFactura: string
  cliente: string
  fecha: string
  total: number
  productos: ProductoNotaCreditoSolicitud[]
}

type GetProductoFn = (nombre: string) => Promise<any>

export const toNumber = (value: unknown): number => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0
  }

  const raw = String(value ?? "").trim()

  if (!raw) return 0

  const normalized =
    raw.includes(",") && raw.includes(".")
      ? raw.replace(/\./g, "").replace(",", ".")
      : raw.replace(",", ".")

  const parsed = Number(normalized)

  return Number.isFinite(parsed) ? parsed : 0
}

export const formatMoney = (value: number) => {
  return `$${value.toFixed(2)}`
}

// ======================================================
// FACTURAS UNICAS
// RespuestaGeneral<List<string>>
// ======================================================
export const normalizarFacturasUnicas = (res: any): FacturaOption[] => {
  const facturas: string[] = Array.isArray(res?.data) ? res.data : []

  return facturas.map(numero => ({
    numeroFactura: String(numero ?? "").trim()
  }))
}

// ======================================================
// FACTURA POR NUMERO
// RespuestaGeneral<List<DtoFacturacion>>
// ======================================================
export const normalizarFacturaPorNumero = async (
  res: any,
  getProducto: GetProductoFn
): Promise<FacturaDetalle> => {
  const rows: DtoFacturacionUI[] = Array.isArray(res?.data) ? res.data : []

  if (!rows.length) {
    return {
      numeroFactura: "",
      cliente: "",
      fecha: "",
      total: 0,
      productos: []
    }
  }

  const first = rows[0]

  const productos: ProductoNotaCreditoSolicitud[] = await Promise.all(
    rows.map(async row => {
      const producto = String(row?.producto ?? "").trim()
      const cantidad = toNumber(row?.cantidad) || 1
      const total = toNumber(row?.total)
      const valor = Number((total / cantidad).toFixed(2))

      let codigo      = ""
      let iva         = "NO"
      let aplicaIce   = "NO"
      let iceTipo     = ""
      let icePorcentaje = ""
      let iceValorStr = ""
      let iceUnidad   = ""
      let azucarGramos = ""
      let volumen     = ""

      if (producto) {
        const resProd = await getProducto(producto)

        const prod =
          resProd?.data ??
          resProd?.resultado ??
          resProd?.detalle ??
          resProd?.producto ??
          null

        if (prod) {
          codigo        = String(prod?.codigo        ?? prod?.CODIGO        ?? "").trim()
          iva           = String(prod?.iva           ?? "NO").toUpperCase() === "SI" ? "SI" : "NO"
          aplicaIce     = String(prod?.aplicaIce     ?? "NO")
          iceTipo       = String(prod?.iceTipo       ?? "")
          icePorcentaje = String(prod?.icePorcentaje ?? "")
          iceValorStr   = String(prod?.iceValor      ?? "")
          iceUnidad     = String(prod?.iceUnidad     ?? "")
          azucarGramos  = String(prod?.azucarGramos  ?? "")
          volumen       = String(prod?.volumen       ?? "")
        }
      }

      return {
        codigo,
        producto,
        cantidad,
        valor,
        total,
        iva,
        aplicaIce,
        iceTipo,
        icePorcentaje,
        iceValor: iceValorStr,
        iceUnidad,
        azucarGramos,
        volumen,
      }
    })
  )

  const total = productos.reduce((acc, item) => acc + item.total, 0)

  return {
    numeroFactura: String(first?.numeroFactura ?? "").trim(),
    cliente: String(first?.cliente ?? "").trim(),
    fecha: String(first?.fecha ?? "").trim(),
    total,
    productos
  }
}

const sonMismaLinea = (
  a: ProductoNotaCreditoSolicitud,
  b: ProductoNotaCreditoSolicitud
) => {
  return (
    a.codigo === b.codigo &&
    a.producto === b.producto &&
    a.cantidad === b.cantidad &&
    a.valor === b.valor &&
    a.total === b.total
  )
}

// ======================================================
// MOVER PRODUCTOS
// ======================================================
export const moverProductoANota = (
  row: ProductoNotaCreditoSolicitud,
  productosFactura: ProductoNotaCreditoSolicitud[],
  productosNota: ProductoNotaCreditoSolicitud[]
) => {
  return {
    productosFactura: productosFactura.filter(item => !sonMismaLinea(item, row)),
    productosNota: [...productosNota, row]
  }
}

export const quitarProductoDeNota = (
  row: ProductoNotaCreditoSolicitud,
  productosNota: ProductoNotaCreditoSolicitud[],
  productosFactura: ProductoNotaCreditoSolicitud[]
) => {
  return {
    productosNota: productosNota.filter(item => !sonMismaLinea(item, row)),
    productosFactura: [...productosFactura, row]
  }
}

export const limpiarNota = (
  productosFactura: ProductoNotaCreditoSolicitud[],
  productosNota: ProductoNotaCreditoSolicitud[]
) => {
  return {
    productosFactura: [...productosFactura, ...productosNota],
    productosNota: []
  }
}

// ======================================================
// TOTALES / VALIDACION
// ======================================================
export const calcularTotalNota = (
  productos: ProductoNotaCreditoSolicitud[]
) => {
  return productos.reduce((acc, item) => acc + item.total, 0)
}

/** Suma total con IVA e ICE incluidos — para display en el CartPanel. */
export const calcularTotalNotaConImpuestos = (
  productos: ProductoNotaCreditoSolicitud[],
  tarifaIva: number
): { subtotalNet: number; totalIce: number; totalIva: number; totalConImp: number } => {
  let subtotalNet = 0
  let totalIce    = 0
  let totalIva    = 0
  let totalConImp = 0

  productos.forEach(item => {
    const res = calcularLineaConImpuestos(
      item.total,
      item.cantidad,
      item.iva ?? "NO",
      tarifaIva,
      {
        aplicaIce:    item.aplicaIce,
        iceTipo:      item.iceTipo,
        icePorcentaje:item.icePorcentaje,
        iceValor:     item.iceValor,
        iceUnidad:    item.iceUnidad,
        azucarGramos: item.azucarGramos,
        volumen:      item.volumen,
      }
    )
    subtotalNet += res.netTotal
    totalIce    += res.iceValor
    totalIva    += res.ivaValor
    totalConImp += res.totalConImp
  })

  return {
    subtotalNet: Math.round(subtotalNet * 100) / 100,
    totalIce:    Math.round(totalIce    * 100) / 100,
    totalIva:    Math.round(totalIva    * 100) / 100,
    totalConImp: Math.round(totalConImp * 100) / 100,
  }
}

export const validarNotaCredito = (
  numeroFactura: string,
  motivo: string,
  productos: ProductoNotaCreditoSolicitud[]
) => {
  if (!numeroFactura.trim()) {
    return "Seleccione una factura."
  }

  if (!motivo.trim()) {
    return "El motivo de la Nota de Crédito no puede estar vacío."
  }

  if (!productos.length) {
    return "Debe seleccionar al menos un producto para la Nota de Crédito."
  }

  return ""
}

// ======================================================
// PAYLOAD FINAL
// SolicitudNota
// ======================================================
export const construirPayloadNotaCredito = (
  numeroFactura: string,
  motivo: string,
  productos: ProductoNotaCreditoSolicitud[],
  usuario: string,
  ip: string
): NotaCreditoAPI => {
  return {
    numeroFactura: numeroFactura.trim(),
    motivo: motivo.trim(),
    productos,
    usuario: usuario.trim(),
    ip: ip.trim()
  }
}