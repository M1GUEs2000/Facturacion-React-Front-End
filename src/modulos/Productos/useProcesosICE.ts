// Puerto TypeScript de LogicaNegocios/Procesos/ProcesosICE.cs
// Misma lógica de detección, mismas categorías, mismo orden de prioridad.

export interface ResultadoICE {
  detectado: boolean
  categoria: string
  aplicaIce: string
  iceCodigo: string
  iceTipo: string        // AD_VALOREM | ESPECIFICO | AZUCAR | MIXTO
  icePorcentaje: string
  iceValor: string
  iceUnidad: string      // UNIDAD | LITRO | 100G | ""
  tipoVehiculo: string   // NINGUNO | CONVENCIONAL | HIBRIDO | SENAE
  mensaje: string
}

// ─── helpers ────────────────────────────────────────────────────────────────

function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function contiene(texto: string, buscar: string): boolean {
  return texto.includes(buscar)
}

function sinICE(): ResultadoICE {
  return {
    detectado: false, categoria: "", aplicaIce: "NO",
    iceCodigo: "", iceTipo: "", icePorcentaje: "", iceValor: "",
    iceUnidad: "", tipoVehiculo: "NINGUNO",
    mensaje: "Producto sin ICE detectado automáticamente."
  }
}

function adValorem(codigo: string, categoria: string, pct: number): ResultadoICE {
  return {
    detectado: true, categoria, aplicaIce: "SI",
    iceCodigo: codigo, iceTipo: "AD_VALOREM",
    icePorcentaje: String(pct), iceValor: "", iceUnidad: "",
    tipoVehiculo: "NINGUNO",
    mensaje: `Detectado: ${categoria} — Cód. ICE ${codigo} — AD VALOREM ${pct}%`
  }
}

function especifico(codigo: string, categoria: string, valor: number, unidad: string): ResultadoICE {
  return {
    detectado: true, categoria, aplicaIce: "SI",
    iceCodigo: codigo, iceTipo: "ESPECIFICO",
    icePorcentaje: "", iceValor: String(valor), iceUnidad: unidad,
    tipoVehiculo: "NINGUNO",
    mensaje: `Detectado: ${categoria} — Cód. ICE ${codigo} — ESPECÍFICO $${valor} por ${unidad}`
  }
}

function azucar(codigo: string, categoria: string, tarifa: number): ResultadoICE {
  return {
    detectado: true, categoria, aplicaIce: "SI",
    iceCodigo: codigo, iceTipo: "AZUCAR",
    icePorcentaje: "", iceValor: String(tarifa), iceUnidad: "100G",
    tipoVehiculo: "NINGUNO",
    mensaje: `Detectado: ${categoria} — Cód. ICE ${codigo} — POR AZÚCAR $${tarifa}/100g. Ingrese los gramos de azúcar.`
  }
}

function mixto(codigo: string, categoria: string, pct: number, valor: number, unidad: string): ResultadoICE {
  return {
    detectado: true, categoria, aplicaIce: "SI",
    iceCodigo: codigo, iceTipo: "MIXTO",
    icePorcentaje: String(pct), iceValor: String(valor), iceUnidad: unidad,
    tipoVehiculo: "NINGUNO",
    mensaje: `Detectado: ${categoria} — Cód. ICE ${codigo} — MIXTO ${pct}% + $${valor} por ${unidad}`
  }
}

function vehiculo(codigo: string, categoria: string, tipo: string, pct: number, msg?: string): ResultadoICE {
  return {
    detectado: true, categoria, aplicaIce: "SI",
    iceCodigo: codigo, iceTipo: "AD_VALOREM",
    icePorcentaje: String(pct), iceValor: "", iceUnidad: "",
    tipoVehiculo: tipo,
    mensaje: msg ?? `Detectado: ${categoria} — Cód. ICE ${codigo} — AD VALOREM ${pct}%`
  }
}

// ─── detección principal ─────────────────────────────────────────────────────

export function detectarICE(nombreProducto: string): ResultadoICE {
  if (!nombreProducto?.trim()) return sinICE()

  const n = normalizar(nombreProducto)

  // ── TABACO ─────────────────────────────────────────────────────────────────
  if (contiene(n, "tabaco calentado") || contiene(n, "iqos") ||
      contiene(n, "liquido nicotina") || contiene(n, "pod nicotina") ||
      contiene(n, "vape") || contiene(n, "vaporizador"))
    return adValorem("3682", "TABACO CALENTADO / NICOTINA", 150)

  if ((contiene(n, "cigarrillo") && contiene(n, "negro")) || contiene(n, "cigarrillo negro"))
    return especifico("3021", "CIGARRILLO NEGRO", 0.16, "UNIDAD")

  if (contiene(n, "cigarrillo") || contiene(n, "cigarrillos"))
    return especifico("3011", "CIGARRILLO RUBIO", 0.16, "UNIDAD")

  if (contiene(n, "tabaco") || contiene(n, "cigarro") || contiene(n, "puro"))
    return adValorem("3023", "TABACO / CIGARRO", 150)

  // ── BEBIDAS AZUCARADAS ─────────────────────────────────────────────────────
  if (contiene(n, "energizante") || contiene(n, "energy drink") ||
      contiene(n, "bebida energetica") || contiene(n, "energy"))
    return adValorem("3101", "BEBIDA ENERGIZANTE", 10)

  if ((contiene(n, "gaseosa") || contiene(n, "cola") || contiene(n, "soda")) &&
      (contiene(n, "light") || contiene(n, "diet") || contiene(n, "zero") ||
       contiene(n, "sin azucar") || contiene(n, "bajo azucar")))
    return adValorem("3054", "GASEOSA BAJO AZÚCAR", 10)

  if (contiene(n, "gaseosa") || contiene(n, "cola") || contiene(n, "soda") ||
      contiene(n, "refresco") || contiene(n, "bebida carbonatada"))
    return azucar("3053", "GASEOSA / BEBIDA AZUCARADA", 0.18)

  if (contiene(n, "jugo") || contiene(n, "nectar") || contiene(n, "agua saborizada") ||
      contiene(n, "bebida fruta") || contiene(n, "bebida no alcoholica") ||
      contiene(n, "bebida"))
    return azucar("3111", "BEBIDA NO ALCOHÓLICA", 0.18)

  // ── ALCOHOL ────────────────────────────────────────────────────────────────
  if (contiene(n, "cerveza artesanal") || contiene(n, "craft beer") ||
      (contiene(n, "cerveza") && contiene(n, "artesanal")))
    return especifico("3043", "CERVEZA ARTESANAL", 1.50, "LITRO")

  if (contiene(n, "cerveza"))
    return adValorem("3041", "CERVEZA INDUSTRIAL", 75)

  if (contiene(n, "ron") || contiene(n, "whisky") || contiene(n, "whiskey") ||
      contiene(n, "vodka") || contiene(n, "vino") || contiene(n, "licor") ||
      contiene(n, "aguardiente") || contiene(n, "tequila") || contiene(n, "gin") ||
      contiene(n, "brandy") || contiene(n, "champagne") || contiene(n, "sangria") ||
      contiene(n, "mezcal") || contiene(n, "pisco") || contiene(n, "anisado") ||
      contiene(n, "coctail") || contiene(n, "cocktail") || contiene(n, "bebida alcoholica") ||
      (contiene(n, "bebida") && contiene(n, "alcohol")))
    return mixto("3031", "BEBIDA ALCOHÓLICA", 75, 10.00, "LITRO")

  if (contiene(n, "alcohol"))
    return mixto("3033", "ALCOHOL", 75, 10.00, "LITRO")

  // ── VEHÍCULOS ──────────────────────────────────────────────────────────────
  if (contiene(n, "hibrido") || contiene(n, "electrico") || contiene(n, "hybrid") ||
      contiene(n, "plugin") || contiene(n, "plug-in"))
    return vehiculo("3688", "VEHÍCULO HÍBRIDO ≤$35k (provisional)", "HIBRIDO", 0,
      "VEHÍCULO HÍBRIDO detectado. Código provisional 3688 (ICE=0%). Ingrese el PVP para actualizar el código.")

  if ((contiene(n, "vehiculo") || contiene(n, "auto") || contiene(n, "carro") || contiene(n, "camioneta")) &&
      contiene(n, "senae"))
    return vehiculo("3871", "VEHÍCULO SENAE ≤$20k (provisional)", "SENAE", 5,
      "VEHÍCULO SENAE detectado. Ingrese el PVP para calcular el código correcto.")

  if (contiene(n, "vehiculo") || contiene(n, "automovil") || contiene(n, "carro") ||
      contiene(n, "camioneta") || contiene(n, "suv") || contiene(n, "sedan") ||
      contiene(n, "pickup") || contiene(n, "pick up") || contiene(n, "pick-up") ||
      contiene(n, "jeep") || contiene(n, "furgon") || contiene(n, "van") ||
      contiene(n, "moto") || contiene(n, "motocicleta") || contiene(n, "camion") ||
      contiene(n, "trailer") || contiene(n, "bus"))
    return vehiculo("3073", "VEHÍCULO ≤$20k (provisional)", "CONVENCIONAL", 5,
      "VEHÍCULO detectado. Código provisional 3073 (5%). Ingrese el PVP para calcular el código correcto.")

  // ── LUJO / TRANSPORTE MAYOR ────────────────────────────────────────────────
  if (contiene(n, "avion") || contiene(n, "yate") || contiene(n, "barco") ||
      contiene(n, "lancha") || contiene(n, "helicoptero") || contiene(n, "nave") ||
      contiene(n, "jet"))
    return adValorem("3081", "AVIÓN / YATE / BARCO", 10)

  // ── CONSUMO ────────────────────────────────────────────────────────────────
  if (contiene(n, "perfume") || contiene(n, "colonia") || contiene(n, "fragancia") ||
      contiene(n, "eau de") || contiene(n, "toilette") || contiene(n, "aftershave"))
    return adValorem("3610", "PERFUME / FRAGANCIA", 20)

  if (contiene(n, "videojuego") || contiene(n, "video juego") || contiene(n, "consola juego") ||
      contiene(n, "playstation") || contiene(n, "xbox") || contiene(n, "nintendo switch"))
    return adValorem("3620", "VIDEOJUEGO / CONSOLA", 0)

  if (contiene(n, "arma de fuego") || contiene(n, "pistola") || contiene(n, "rifle") ||
      contiene(n, "municion") || contiene(n, "revolver") || contiene(n, "escopeta") ||
      contiene(n, "arma"))
    return adValorem("3630", "ARMA / MUNICIÓN", 30)

  if ((contiene(n, "foco") && contiene(n, "incandescente")) ||
      (contiene(n, "bombilla") && contiene(n, "incandescente")))
    return adValorem("3640", "FOCO INCANDESCENTE", 100)

  // ── SERVICIOS ──────────────────────────────────────────────────────────────
  if (contiene(n, "membresia") || contiene(n, "afiliacion") ||
      contiene(n, "cuota club") || contiene(n, "suscripcion"))
    return adValorem("3660", "MEMBRESÍA / AFILIACIÓN", 35)

  if ((contiene(n, "telefonia") && (contiene(n, "sociedad") || contiene(n, "empresa") ||
       contiene(n, "corporativa"))) || contiene(n, "plan corporativo"))
    return adValorem("3093", "TELEFONÍA SOCIEDADES", 15)

  if (contiene(n, "tv prepagada") || contiene(n, "television prepagada") ||
      contiene(n, "cable tv") || contiene(n, "cable prepagado") || contiene(n, "satelital"))
    return adValorem("3092", "TV PREPAGADA", 0)

  if (contiene(n, "celular") || contiene(n, "telefono movil") || contiene(n, "smartphone") ||
      contiene(n, "iphone") || contiene(n, "samsung") || contiene(n, "plan movil"))
    return adValorem("3681", "TELEFONÍA MÓVIL PERSONAS NATURALES", 0)

  // ── OTROS ──────────────────────────────────────────────────────────────────
  if (contiene(n, "calefon") || contiene(n, "calentador de agua"))
    return adValorem("3671", "CALEFÓN", 100)

  if (contiene(n, "funda plastica") || contiene(n, "bolsa plastica") ||
      (contiene(n, "funda") && (contiene(n, "plastico") || contiene(n, "plastica"))))
    return especifico("3680", "FUNDA PLÁSTICA", 0.08, "UNIDAD")

  // ── IMPORTACIONES ──────────────────────────────────────────────────────────
  if ((contiene(n, "bebida") || contiene(n, "alcohol")) && contiene(n, "importad"))
    return adValorem("3533", "BEBIDA ALCOHÓLICA IMPORTADA (SENAE)", 75)

  if (contiene(n, "tabaco") && contiene(n, "importad"))
    return adValorem("3544", "TABACO IMPORTADO (SENAE)", 150)

  if (contiene(n, "videojuego") && contiene(n, "importad"))
    return adValorem("3720", "VIDEOJUEGO IMPORTADO (CAE)", 35)

  if (contiene(n, "arma") && contiene(n, "importad"))
    return adValorem("3730", "ARMA IMPORTADA (CAE)", 30)

  if (contiene(n, "foco") && contiene(n, "importad"))
    return adValorem("3740", "FOCO IMPORTADO (CAE)", 100)

  return sinICE()
}

// ─── recalculo por PVP (vehículos) ──────────────────────────────────────────

export function obtenerICEVehiculoPorPrecio(pvp: number, tipoVehiculo: string): ResultadoICE {
  const tipo = (tipoVehiculo ?? "CONVENCIONAL").toUpperCase()

  if (tipo === "HIBRIDO") {
    if (pvp <= 35000) return vehiculo("3688", "VEHÍCULO HÍBRIDO ≤$35k", "HIBRIDO", 0)
    if (pvp <= 40000) return vehiculo("3691", "VEHÍCULO HÍBRIDO $35k-$40k", "HIBRIDO", 8)
    if (pvp <= 50000) return vehiculo("3692", "VEHÍCULO HÍBRIDO $40k-$50k", "HIBRIDO", 14)
    if (pvp <= 60000) return vehiculo("3695", "VEHÍCULO HÍBRIDO $50k-$60k", "HIBRIDO", 20)
    if (pvp <= 70000) return vehiculo("3696", "VEHÍCULO HÍBRIDO $60k-$70k", "HIBRIDO", 26)
    return vehiculo("3698", "VEHÍCULO HÍBRIDO >$70k", "HIBRIDO", 32)
  }

  if (tipo === "SENAE") {
    if (pvp <= 20000) return vehiculo("3871", "VEHÍCULO SENAE ≤$20k", "SENAE", 5)
    if (pvp <= 30000) return vehiculo("3872", "VEHÍCULO SENAE $20k-$30k", "SENAE", 10)
    if (pvp <= 40000) return vehiculo("3873", "VEHÍCULO SENAE $30k-$40k", "SENAE", 15)
    if (pvp <= 50000) return vehiculo("3874", "VEHÍCULO SENAE $40k-$50k", "SENAE", 20)
    if (pvp <= 60000) return vehiculo("3875", "VEHÍCULO SENAE $50k-$60k", "SENAE", 25)
    if (pvp <= 70000) return vehiculo("3876", "VEHÍCULO SENAE $60k-$70k", "SENAE", 30)
    return vehiculo("3877", "VEHÍCULO SENAE >$70k", "SENAE", 35)
  }

  // CONVENCIONAL
  if (pvp <= 20000) return vehiculo("3073", "VEHÍCULO ≤$20k", "CONVENCIONAL", 5)
  if (pvp <= 40000) return vehiculo("3075", "VEHÍCULO $20k-$40k", "CONVENCIONAL", 15)
  if (pvp <= 50000) return vehiculo("3077", "VEHÍCULO $40k-$50k", "CONVENCIONAL", 20)
  if (pvp <= 60000) return vehiculo("3078", "VEHÍCULO $50k-$60k", "CONVENCIONAL", 25)
  if (pvp <= 70000) return vehiculo("3079", "VEHÍCULO $60k-$70k", "CONVENCIONAL", 30)
  return vehiculo("3080", "VEHÍCULO >$70k", "CONVENCIONAL", 35)
}

export function esVehiculo(tv: string): boolean {
  return tv === "CONVENCIONAL" || tv === "HIBRIDO" || tv === "SENAE"
}
