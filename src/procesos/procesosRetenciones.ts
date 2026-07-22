import { ProveedorAPI } from "../types/proveedor";
import { RetencionAPI, ConceptoRetencionSolicitud } from "../types/procesos/retenciones";
import {
  RETENCIONES_CATALOGO,
  RETENCIONES_DEFAULTS,
  RETENCIONES_RULES,
} from "../modulos/Retenciones/retenciones.config";

export type DocumentoSustentoState =
  typeof RETENCIONES_DEFAULTS.documentoSustento;

export type ResumenRetencionState =
  typeof RETENCIONES_DEFAULTS.resumenRetencion;

export type CalculoRetencionState =
  typeof RETENCIONES_DEFAULTS.calculoRetencion;

export type RetencionLineaKey = "renta" | "iva";

export type RetencionSeleccionResultado = {
  codigo: string;
  descripcion: string;
  porcentajeRetencion: string;
  baseImponible: string;
  valorRetenido: string;
  totalMostrado: string;
};

export const toNumber = (
  value: string | number | null | undefined
): number => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  const normalized = String(value ?? "")
    .replace(",", ".")
    .trim();

  const parsed = parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const toFixedSri = (
  value: string | number,
  decimals = RETENCIONES_RULES.calculos.redondeoDecimales
): string => {
  return toNumber(value).toFixed(decimals);
};

export const onlyDigits = (value: string): string => {
  return String(value ?? "").replace(/\D/g, "");
};

export const padLeft = (value: string, length: number): string => {
  const digits = onlyDigits(value);
  return digits.slice(0, length).padStart(length, "0");
};

export const formatDateDisplay = (value: string): string => {
  if (!value) return "";

  const parts = value.split("-");
  if (parts.length !== 3) return value;

  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export const normalizeDateForApi = (value: string): string => {
  if (!value) return "";

  if (value.includes("-")) {
    const parts = value.split("-");
    if (parts.length === 3) {
      const [year, month, day] = parts;
      return `${year.padStart(4, "0")}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
  }

  if (value.includes("/")) {
    const parts = value.split("/");
    if (parts.length === 3) {
      const [day, month, year] = parts;
      return `${year.padStart(4, "0")}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
  }

  return value;
};

export const buildNumeroFacturaCompleto = (
  puntoEmision: string,
  caja: string,
  numeroFactura: string
): string => {
  const pe = padLeft(
    puntoEmision,
    RETENCIONES_RULES.formatos.puntoEmisionLength
  );
  const ca = padLeft(
    caja,
    RETENCIONES_RULES.formatos.cajaLength
  );
  const nf = padLeft(
    numeroFactura,
    RETENCIONES_RULES.formatos.numeroFacturaLength
  );

  return `${pe}-${ca}-${nf}`;
};

export const getCatalogoOptions = (tipo: "RENTA" | "IVA") => {
  return RETENCIONES_CATALOGO.filter((item) => item.tipo === tipo);
};

export const getCatalogoByCodigo = (
  tipo: "RENTA" | "IVA",
  codigo: string
) => {
  return RETENCIONES_CATALOGO.find(
    (item) => item.tipo === tipo && item.codigo === codigo
  );
};

export const buildResumenFromProveedorAndDocumento = (
  proveedor: ProveedorAPI | null,
  documento: DocumentoSustentoState,
  numeroRetencion: string
): ResumenRetencionState => {
  const totalFactura = toNumber(documento.totalFactura);
  const totalIva = toNumber(documento.totalIva);
  const baseImponible = toNumber(documento.baseImponible);

  return {
    numeroFacturaCompleto: buildNumeroFacturaCompleto(
      documento.puntoEmision,
      documento.caja,
      documento.numeroFactura
    ),
    numeroRetencion,

    clienteSujetoRetenido: proveedor?.razonSocial ?? "",
    cedulaRucSujeto: proveedor?.identificacion ?? "",
    profesional: proveedor?.esProfesional ? "SI" : "NO",
    baseImponibleIva: toFixedSri(totalIva),

    tipoPersona:
      proveedor?.tipoPersona === "JURIDICA"
        ? "JURIDICA"
        : proveedor?.tipoPersona === "NATURAL"
        ? "PN"
        : proveedor?.tipoPersona ?? "",
    rimpe: proveedor?.esRimpe ? "SI" : "NO",
    arrendador: proveedor?.esArrendador ? "SI" : "NO",
    baseImponibleRenta: toFixedSri(baseImponible),

    direccion: proveedor?.direccion ?? "",
    tipoRimpe: proveedor?.tipoRimpe ?? "",
    fechaFactura: formatDateDisplay(documento.fechaFactura),
    totalFactura: toFixedSri(totalFactura),
  };
};

export const buildRetencionSeleccion = (
  lineaKey: RetencionLineaKey,
  codigoSeleccionado: string,
  resumen: ResumenRetencionState
): RetencionSeleccionResultado | null => {
  const tipo = lineaKey === "renta" ? "RENTA" : "IVA";
  const item = getCatalogoByCodigo(tipo, codigoSeleccionado);

  if (!item) return null;

  const base =
    lineaKey === "renta"
      ? toNumber(resumen.baseImponibleRenta)
      : toNumber(resumen.baseImponibleIva);

  const porcentaje = item.porcentaje;

  const valorRetenido = Number(
    (base * porcentaje / 100).toFixed(
      RETENCIONES_RULES.calculos.redondeoDecimales
    )
  );

  return {
    codigo: item.codigo,
    descripcion: item.descripcion,
    porcentajeRetencion: toFixedSri(porcentaje),
    baseImponible: toFixedSri(base),
    valorRetenido: toFixedSri(valorRetenido),
    totalMostrado: toFixedSri(valorRetenido),
  };
};

export const buildInitialCalculoFromResumen = (
  resumen: ResumenRetencionState
): CalculoRetencionState => {
  return {
    renta: {
      ...RETENCIONES_DEFAULTS.calculoRetencion.renta,
      baseImponible: toFixedSri(resumen.baseImponibleRenta),
    },
    iva: {
      ...RETENCIONES_DEFAULTS.calculoRetencion.iva,
      baseImponible: toFixedSri(resumen.baseImponibleIva),
    },
  };
};

export const resetRentaFromResumen = (
  resumen: ResumenRetencionState
): CalculoRetencionState["renta"] => {
  return {
    ...RETENCIONES_DEFAULTS.calculoRetencion.renta,
    baseImponible: toFixedSri(resumen.baseImponibleRenta),
  };
};

export const resetIvaFromResumen = (
  resumen: ResumenRetencionState
): CalculoRetencionState["iva"] => {
  return {
    ...RETENCIONES_DEFAULTS.calculoRetencion.iva,
    baseImponible: toFixedSri(resumen.baseImponibleIva),
  };
};

export const syncCalculoWithResumen = (
  calculo: CalculoRetencionState,
  resumen: ResumenRetencionState
): CalculoRetencionState => {
  return {
    renta: {
      ...calculo.renta,
      baseImponible: toFixedSri(resumen.baseImponibleRenta),
      valorRetenido: calculo.renta.codigo
        ? toFixedSri(
            toNumber(resumen.baseImponibleRenta) *
              toNumber(calculo.renta.porcentajeRetencion) /
              100
          )
        : calculo.renta.valorRetenido,
      totalMostrado: calculo.renta.codigo
        ? toFixedSri(
            toNumber(resumen.baseImponibleRenta) *
              toNumber(calculo.renta.porcentajeRetencion) /
              100
          )
        : calculo.renta.totalMostrado,
    },
    iva: {
      ...calculo.iva,
      baseImponible: toFixedSri(resumen.baseImponibleIva),
      valorRetenido: calculo.iva.codigo
        ? toFixedSri(
            toNumber(resumen.baseImponibleIva) *
              toNumber(calculo.iva.porcentajeRetencion) /
              100
          )
        : calculo.iva.valorRetenido,
      totalMostrado: calculo.iva.codigo
        ? toFixedSri(
            toNumber(resumen.baseImponibleIva) *
              toNumber(calculo.iva.porcentajeRetencion) /
              100
          )
        : calculo.iva.totalMostrado,
    },
  };
};

export const updateLineaCalculo = (
  calculo: CalculoRetencionState,
  lineaKey: RetencionLineaKey,
  seleccion: RetencionSeleccionResultado
): CalculoRetencionState => {
  return {
    ...calculo,
    [lineaKey]: {
      ...calculo[lineaKey],
      tipoRetencionCodigo: seleccion.descripcion,
      codigo: seleccion.codigo,
      baseImponible: seleccion.baseImponible,
      porcentajeRetencion: seleccion.porcentajeRetencion,
      valorRetenido: seleccion.valorRetenido,
      totalMostrado: seleccion.totalMostrado,
    },
  };
};

export const buildResumenItems = (resumen: ResumenRetencionState) => {
  return [
    {
      label: "Cliente / Sujeto retenido",
      value: resumen.clienteSujetoRetenido || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Cédula / RUC del sujeto",
      value: resumen.cedulaRucSujeto || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Profesional",
      value: resumen.profesional || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Base imponible IVA",
      value: resumen.baseImponibleIva || RETENCIONES_RULES.estadoInicial.decimalVacio,
    },
    {
      label: "Tipo de Persona",
      value: resumen.tipoPersona || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "RIMPE",
      value: resumen.rimpe || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Arrendador",
      value: resumen.arrendador || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Base imponible renta",
      value: resumen.baseImponibleRenta || RETENCIONES_RULES.estadoInicial.decimalVacio,
    },
    {
      label: "Dirección",
      value: resumen.direccion || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Tipo de RIMPE",
      value: resumen.tipoRimpe || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Fecha de factura",
      value: resumen.fechaFactura || RETENCIONES_RULES.estadoInicial.codigoVacioLabel,
    },
    {
      label: "Total factura",
      value: resumen.totalFactura || RETENCIONES_RULES.estadoInicial.decimalVacio,
    },
  ];
};

export const validarDocumentoSustento = (
  documento: DocumentoSustentoState
): string | null => {
  if (!documento.fechaFactura?.trim()) {
    return "Debe ingresar la fecha de la factura.";
  }

  if (!documento.puntoEmision?.trim()) {
    return "Debe ingresar el punto de emisión.";
  }

  if (!documento.caja?.trim()) {
    return "Debe ingresar la caja.";
  }

  if (!documento.numeroFactura?.trim()) {
    return "Debe ingresar el número de factura.";
  }

  if (!documento.baseImponible?.toString().trim()) {
    return "Debe ingresar la base imponible.";
  }

  if (!documento.totalIva?.toString().trim()) {
    return "Debe ingresar el total IVA.";
  }

  if (!documento.totalFactura?.toString().trim()) {
    return "Debe ingresar el total factura.";
  }

  return null;
};

export const validarCalculoRetencion = (
  calculo: CalculoRetencionState
): string | null => {
  if (!calculo.renta.codigo) {
    return "Debe seleccionar RENTA.";
  }

  if (!calculo.iva.codigo) {
    return "Debe seleccionar IVA.";
  }

  return null;
};

export const validarRetencionCompleta = (
  proveedor: ProveedorAPI | null,
  documento: DocumentoSustentoState,
  calculo: CalculoRetencionState
): string | null => {
  if (!proveedor) {
    return "Debe seleccionar un proveedor.";
  }

  const errorDocumento = validarDocumentoSustento(documento);
  if (errorDocumento) {
    return errorDocumento;
  }

  const errorCalculo = validarCalculoRetencion(calculo);
  if (errorCalculo) {
    return errorCalculo;
  }

  return null;
};

export const construirConceptosRetencion = (
  calculo: CalculoRetencionState
): ConceptoRetencionSolicitud[] => {
  const conceptos: ConceptoRetencionSolicitud[] = [];

  if (calculo.renta.codigo) {
    conceptos.push({
      codigo: calculo.renta.codigo,
      descripcion: calculo.renta.tipoRetencionCodigo,
      baseImponible: toNumber(calculo.renta.baseImponible),
      porcentaje: toNumber(calculo.renta.porcentajeRetencion),
      valorRetenido: toNumber(calculo.renta.valorRetenido),
      tipoImpuesto: "RENTA",
    });
  }

  if (calculo.iva.codigo) {
    conceptos.push({
      codigo: calculo.iva.codigo,
      descripcion: calculo.iva.tipoRetencionCodigo,
      baseImponible: toNumber(calculo.iva.baseImponible),
      porcentaje: toNumber(calculo.iva.porcentajeRetencion),
      valorRetenido: toNumber(calculo.iva.valorRetenido),
      tipoImpuesto: "IVA",
    });
  }

  return conceptos;
};

export const getTotalesRetencion = (calculo: CalculoRetencionState) => {
  const totalRenta = toNumber(calculo.renta.valorRetenido);
  const totalIva = toNumber(calculo.iva.valorRetenido);
  const totalRetenido = totalRenta + totalIva;

  return {
    totalRenta,
    totalIva,
    totalRetenido,
    totalRentaFormatted: toFixedSri(totalRenta),
    totalIvaFormatted: toFixedSri(totalIva),
    totalRetenidoFormatted: toFixedSri(totalRetenido),
  };
};

export const construirPayloadRetencion = (
  proveedor: ProveedorAPI | null,
  documento: DocumentoSustentoState,
  resumen: ResumenRetencionState,
  calculo: CalculoRetencionState,
  usuario: string,
  ip: string
): RetencionAPI => {
  const conceptos = construirConceptosRetencion(calculo);

  return {
    tipoIdentificacion: proveedor?.tipoIdentificacion ?? "",
    identificacion: proveedor?.identificacion ?? "",
    razonSocial: proveedor?.razonSocial ?? "",
    direccion: proveedor?.direccion ?? "",
    telefono: proveedor?.telefono ?? "",
    correo: proveedor?.correo ?? "",
    tipoPersona: proveedor?.tipoPersona ?? "",
    esRimpe: proveedor?.esRimpe ?? false,
    tipoRimpe: proveedor?.tipoRimpe ?? "",
    esProfesional: proveedor?.esProfesional ?? false,
    esArrendador: proveedor?.esArrendador ?? false,

    numeroFactura: resumen.numeroFacturaCompleto,
    numeroRetencion: resumen.numeroRetencion,
    fechaFactura: normalizeDateForApi(documento.fechaFactura),

    baseImponible: toNumber(documento.baseImponible),
    iva: toNumber(documento.totalIva),
    total: toNumber(documento.totalFactura),

    tipoOperacion: "RETENCION",
    conceptos,

    usuario,
    ip,
  };
};

export const puedeContinuarACalculo = (
  proveedor: ProveedorAPI | null,
  documento: DocumentoSustentoState
): boolean => {
  if (!proveedor) return false;
  return validarDocumentoSustento(documento) === null;
};

export const puedeGenerarRetencion = (
  proveedor: ProveedorAPI | null,
  documento: DocumentoSustentoState,
  calculo: CalculoRetencionState
): boolean => {
  return validarRetencionCompleta(proveedor, documento, calculo) === null;
};

export const getLineaVisibleState = (
  calculo: CalculoRetencionState
) => {
  return {
    showRenta: true,
    showIva:
      !!calculo.renta.codigo ||
      !RETENCIONES_RULES.comportamiento.mostrarLineaIvaSoloDespuesDeSeleccionarRenta,
  };
};

export const aplicarSeleccionRetencion = (
  calculoActual: CalculoRetencionState,
  resumen: ResumenRetencionState,
  lineaKey: RetencionLineaKey,
  codigoSeleccionado: string
) => {
  const seleccion = buildRetencionSeleccion(
    lineaKey,
    codigoSeleccionado,
    resumen
  );

  if (!seleccion) {
    return {
      calculo: calculoActual,
      showIva: getLineaVisibleState(calculoActual).showIva,
    };
  }

  let nextCalculo = updateLineaCalculo(
    calculoActual,
    lineaKey,
    seleccion
  );

  let showIva = getLineaVisibleState(nextCalculo).showIva;

  if (
    lineaKey === "renta" &&
    RETENCIONES_RULES.comportamiento.mostrarLineaIvaSoloDespuesDeSeleccionarRenta
  ) {
    showIva = true;

    if (RETENCIONES_RULES.comportamiento.limpiarIvaAlCambiarRenta) {
      nextCalculo = {
        ...nextCalculo,
        iva: resetIvaFromResumen(resumen),
      };
    }
  }

  return {
    calculo: nextCalculo,
    showIva,
  };
};

export const normalizarDocumentoInput = (
  key: keyof DocumentoSustentoState,
  value: string
): string => {
  if (key === "puntoEmision") {
    return onlyDigits(value).slice(0, RETENCIONES_RULES.formatos.puntoEmisionLength);
  }

  if (key === "caja") {
    return onlyDigits(value).slice(0, RETENCIONES_RULES.formatos.cajaLength);
  }

  if (key === "numeroFactura") {
    return onlyDigits(value).slice(0, RETENCIONES_RULES.formatos.numeroFacturaLength);
  }

  return value;
};