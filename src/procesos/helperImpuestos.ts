// ======================================================
// HELPER IMPUESTOS — replica exacta del backend HelperIva
// ======================================================

/** Convierte el codigoPorcentaje del SRI a tarifa decimal. */
export const tarifaDesdeCodigoPorcentaje = (codigo: string): number => {
  switch (String(codigo ?? "").trim()) {
    case "2":  return 0.12
    case "3":  return 0.14
    case "4":  return 0.15
    case "5":  return 0.05
    case "8":  return 0.08
    case "10": return 0.13
    default:   return 0
  }
}

export type DatosICE = {
  aplicaIce?: string
  iceTipo?: string
  icePorcentaje?: string
  iceValor?: string
  iceUnidad?: string
  azucarGramos?: string
  volumen?: string
}

/**
 * Calcula el valor ICE de una línea.
 * subtotalSinImp = precio neto × cantidad (base antes de ICE e IVA).
 * Replica exacta de HelperIva.CalcularIceLinea del backend.
 */
export const calcularIceLinea = (
  prod: DatosICE,
  cantidad: number,
  subtotalSinImp: number
): number => {
  if ((prod.aplicaIce ?? "NO").toUpperCase() !== "SI") return 0

  const tipo      = (prod.iceTipo ?? "").toUpperCase()
  const icePct    = Number(prod.icePorcentaje ?? "0") || 0
  const iceVlr    = Number(prod.iceValor      ?? "0") || 0
  const azucar    = Number(prod.azucarGramos  ?? "0") || 0
  const volumen   = Number(prod.volumen       ?? "0") || 0
  const iceUnidad = (prod.iceUnidad ?? "").toUpperCase()

  switch (tipo) {
    case "AD_VALOREM": {
      return Math.round(subtotalSinImp * (icePct / 100) * 100) / 100
    }
    case "ESPECIFICO": {
      const unids = iceUnidad === "LITRO"
        ? (volumen > 0 ? cantidad * volumen : cantidad)
        : cantidad
      return Math.round(unids * iceVlr * 100) / 100
    }
    case "AZUCAR": {
      const unidades100g = (azucar / 100) * cantidad
      return Math.round(unidades100g * iceVlr * 100) / 100
    }
    case "MIXTO": {
      const iceAdVal = Math.round(subtotalSinImp * (icePct / 100) * 100) / 100
      const litros   = volumen > 0 ? cantidad * volumen : cantidad
      const iceEsp   = Math.round(litros * iceVlr * 100) / 100
      return Math.round((iceAdVal + iceEsp) * 100) / 100
    }
    default: return 0
  }
}

export type ResultadoLineaConImpuestos = {
  netTotal:    number   // precio neto × cantidad
  iceValor:    number   // ICE de la línea
  ivaValor:    number   // IVA de la línea (base = netTotal + iceValor)
  totalConImp: number   // net + ice + iva
}

/**
 * Calcula todos los impuestos de una línea.
 * Regla SRI: ICE entra en la base del IVA.
 */
export const calcularLineaConImpuestos = (
  subtotalNet: number,
  cantidad:    number,
  iva:         string,
  tarifaIva:   number,
  ice:         DatosICE
): ResultadoLineaConImpuestos => {
  const iceValor  = calcularIceLinea(ice, cantidad, subtotalNet)
  const baseIva   = subtotalNet + iceValor
  const ivaValor  = iva === "SI" ? Math.round(baseIva * tarifaIva * 100) / 100 : 0
  const totalConImp = Math.round((subtotalNet + iceValor + ivaValor) * 100) / 100
  return { netTotal: subtotalNet, iceValor, ivaValor, totalConImp }
}
