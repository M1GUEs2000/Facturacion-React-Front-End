export type RetencionStepKey =
  | "proveedor"
  | "documentoSustento"
  | "calculoRetencion";

export type RetencionFieldType =
  | "text"
  | "number"
  | "date"
  | "select"
  | "readonly";

export type RetencionFieldOption = {
  value: string;
  label: string;
};

export type RetencionFieldConfig = {
  key: string;
  label: string;
  type: RetencionFieldType;
  placeholder?: string;
  required?: boolean;
  readOnly?: boolean;
  colSpan?: 1 | 2 | 3 | 4;
  options?: RetencionFieldOption[];
};

export type RetencionSummaryFieldConfig = {
  key: string;
  label: string;
  colSpan?: 1 | 2 | 3 | 4;
};

export type RetencionCatalogoTipo = "RENTA" | "IVA";

export type RetencionCatalogoItem = {
  tipo: RetencionCatalogoTipo;
  codigo: string;
  descripcion: string;
  porcentaje: number;
};

export type RetencionLineaKey = "renta" | "iva";

export type RetencionLineaConfig = {
  key: RetencionLineaKey;
  tipoImpuesto: RetencionCatalogoTipo;
  labelTipoImpuesto: string;
  comboKey: string;
  codigoKey: string;
  baseKey: string;
  porcentajeKey: string;
  valorRetenidoKey: string;
  totalBaseSource: "baseImponibleRenta" | "baseImponibleIva";
  visibleOnInit: boolean;
  requiresPreviousSelection?: RetencionLineaKey;
};

export type RetencionActionKey = "generarRetencion" | "visualizarPdf";

export type RetencionActionConfig = {
  key: RetencionActionKey;
  label: string;
  requiereRenta: boolean;
  requiereIva: boolean;
  validaAmbiente: boolean;
  ejecutaProcesoElectronico: boolean;
  usaPreview: boolean;
};

export type RetencionResultadoEstado =
  | "ERROR"
  | "PENDIENTE_AUTORIZACION"
  | "AUTORIZADO_SIN_CORREO"
  | "AUTORIZADO";

export type RetencionConceptoBackendMap = {
  tipoImpuestoField: string;
  codigoImpuestoField: string;
  baseImponibleField: string;
  porcentajeRetencionField: string;
  valorRetenidoField: string;
};

export const RETENCIONES_STEPS: Array<{
  key: RetencionStepKey;
  title: string;
  description: string;
}> = [
  {
    key: "proveedor",
    title: "Seleccionar Proveedor",
    description: "Busque y seleccione el proveedor a retener",
  },
  {
    key: "documentoSustento",
    title: "Documento Sustento",
    description: "Ingrese manualmente los datos de la factura base",
  },
  {
    key: "calculoRetencion",
    title: "Parámetros y Cálculo de la Retención",
    description:
      "Resumen del retenido, datos de factura y cálculo de retenciones de RENTA e IVA",
  },
];

export const RETENCIONES_DEFAULTS = {
  proveedor: {
    idProveedor: 0,
    tipoIdentificacion: "RUC",
    identificacion: "",
    razonSocial: "",
    correo: "",
    direccion: "",
    telefono: "",
    tipoPersona: "NATURAL",
    esRimpe: false,
    tipoRimpe: "",
    esProfesional: false,
    esArrendador: false,
    estado: "Activo",
  },

  documentoSustento: {
    fechaFactura: "",
    puntoEmision: "",
    caja: "",
    numeroFactura: "",
    baseImponible: "",
    totalIva: "",
    totalFactura: "",
  },

  resumenRetencion: {
    numeroFacturaCompleto: "",
    numeroRetencion: "",

    clienteSujetoRetenido: "",
    cedulaRucSujeto: "",
    profesional: "NO",
    baseImponibleIva: "0.00",

    tipoPersona: "",
    rimpe: "NO",
    arrendador: "NO",
    baseImponibleRenta: "0.00",

    direccion: "",
    tipoRimpe: "",
    fechaFactura: "",
    totalFactura: "0.00",
  },

  calculoRetencion: {
    renta: {
      tipoRetencionCodigo: "",
      codigo: "",
      baseImponible: "0.00",
      porcentajeRetencion: "0.00",
      valorRetenido: "0.00",
      totalMostrado: "0.00",
    },
    iva: {
      tipoRetencionCodigo: "",
      codigo: "",
      baseImponible: "0.00",
      porcentajeRetencion: "0.00",
      valorRetenido: "0.00",
      totalMostrado: "0.00",
    },
  },
};

export const RETENCIONES_DOCUMENTO_SUSTENTO_CONFIG: {
  key: "documentoSustento";
  title: string;
  description: string;
  fields: RetencionFieldConfig[];
} = {
  key: "documentoSustento",
  title: "Documento Sustento",
  description: "Datos manuales de la factura base",
  fields: [
    {
      key: "fechaFactura",
      label: "Fecha de la Factura",
      type: "date",
      required: true,
      colSpan: 3,
    },
    {
      key: "puntoEmision",
      label: "Punto de Emisión",
      type: "text",
      placeholder: "001",
      required: true,
      colSpan: 1,
    },
    {
      key: "caja",
      label: "Caja",
      type: "text",
      placeholder: "002",
      required: true,
      colSpan: 1,
    },
    {
      key: "numeroFactura",
      label: "Número de Factura",
      type: "text",
      placeholder: "000000090",
      required: true,
      colSpan: 1,
    },
    {
      key: "baseImponible",
      label: "Base Imponible",
      type: "number",
      placeholder: "0.00",
      required: true,
      colSpan: 1,
    },
    {
      key: "totalIva",
      label: "Total IVA",
      type: "number",
      placeholder: "0.00",
      required: true,
      colSpan: 1,
    },
    {
      key: "totalFactura",
      label: "Total Factura",
      type: "number",
      placeholder: "0.00",
      required: true,
      colSpan: 1,
    },
  ],
};

export const RETENCIONES_RESUMEN_HEADER_CONFIG = {
  facturaKey: "numeroFacturaCompleto",
  facturaLabel: "Número de Factura",
  retencionKey: "numeroRetencion",
  retencionLabel: "Número de Retención",
};

export const RETENCIONES_RESUMEN_RETENIDO_CONFIG: {
  fields: RetencionSummaryFieldConfig[];
} = {
  fields: [
    {
      key: "clienteSujetoRetenido",
      label: "Cliente / Sujeto retenido",
    },
    {
      key: "cedulaRucSujeto",
      label: "Cédula / RUC del sujeto",
    },
    {
      key: "profesional",
      label: "Profesional",
    },
    {
      key: "baseImponibleIva",
      label: "Base imponible IVA",
    },
    {
      key: "tipoPersona",
      label: "Tipo de Persona",
    },
    {
      key: "rimpe",
      label: "RIMPE",
    },
    {
      key: "arrendador",
      label: "Arrendador",
    },
    {
      key: "baseImponibleRenta",
      label: "Base imponible renta",
    },
    {
      key: "direccion",
      label: "Dirección",
    },
    {
      key: "tipoRimpe",
      label: "Tipo de RIMPE",
    },
    {
      key: "fechaFactura",
      label: "Fecha de factura",
    },
    {
      key: "totalFactura",
      label: "Total factura",
    },
  ],
};

export const RETENCIONES_CATALOGO: RetencionCatalogoItem[] = [
  // =========================
  // RENTA
  // =========================
  { tipo: "RENTA", codigo: "303", descripcion: "Honorarios profesionales", porcentaje: 10 },
  { tipo: "RENTA", codigo: "303A", descripcion: "Servicios profesionales sociedades", porcentaje: 3 },
  { tipo: "RENTA", codigo: "304", descripcion: "Servicios intelectuales no relacionados", porcentaje: 10 },
  { tipo: "RENTA", codigo: "304A", descripcion: "Comisiones servicios intelectuales", porcentaje: 10 },
  { tipo: "RENTA", codigo: "304B", descripcion: "Notarios y registradores", porcentaje: 10 },
  { tipo: "RENTA", codigo: "304C", descripcion: "Deportistas, árbitros, entrenadores", porcentaje: 8 },
  { tipo: "RENTA", codigo: "304D", descripcion: "Artistas", porcentaje: 8 },
  { tipo: "RENTA", codigo: "304E", descripcion: "Servicios de docencia", porcentaje: 10 },
  { tipo: "RENTA", codigo: "307", descripcion: "Servicios mano de obra", porcentaje: 2 },
  { tipo: "RENTA", codigo: "308", descripcion: "Uso de imagen o renombre", porcentaje: 10 },
  { tipo: "RENTA", codigo: "309", descripcion: "Publicidad y medios", porcentaje: 2.75 },
  { tipo: "RENTA", codigo: "310", descripcion: "Transporte pasajeros o carga", porcentaje: 1 },
  { tipo: "RENTA", codigo: "311", descripcion: "Liquidación de compra", porcentaje: 2 },
  { tipo: "RENTA", codigo: "312", descripcion: "Transferencia bienes muebles", porcentaje: 1.75 },
  { tipo: "RENTA", codigo: "312A", descripcion: "Compras productor", porcentaje: 1 },
  { tipo: "RENTA", codigo: "312C", descripcion: "Compras comercializador", porcentaje: 1.75 },
  { tipo: "RENTA", codigo: "314A", descripcion: "Regalías franquicias PN", porcentaje: 10 },
  { tipo: "RENTA", codigo: "314B", descripcion: "Derechos autor PN", porcentaje: 10 },
  { tipo: "RENTA", codigo: "314C", descripcion: "Regalías franquicias sociedades", porcentaje: 10 },
  { tipo: "RENTA", codigo: "314D", descripcion: "Derechos autor sociedades", porcentaje: 10 },
  { tipo: "RENTA", codigo: "319", descripcion: "Arrendamiento mercantil", porcentaje: 2 },
  { tipo: "RENTA", codigo: "320", descripcion: "Arrendamiento bienes inmuebles", porcentaje: 10 },
  { tipo: "RENTA", codigo: "322", descripcion: "Seguros y reaseguros", porcentaje: 1 },
  { tipo: "RENTA", codigo: "323", descripcion: "Rendimientos financieros", porcentaje: 2 },
  { tipo: "RENTA", codigo: "323E", descripcion: "Depósitos plazo fijo gravados", porcentaje: 2 },
  { tipo: "RENTA", codigo: "323E2", descripcion: "Depósitos plazo fijo exentos", porcentaje: 0 },
  { tipo: "RENTA", codigo: "325", descripcion: "Anticipo dividendos", porcentaje: 25 },
  { tipo: "RENTA", codigo: "325A", descripcion: "Préstamos accionistas", porcentaje: 25 },
  { tipo: "RENTA", codigo: "332", descripcion: "No sujeto a retención", porcentaje: 0 },
  { tipo: "RENTA", codigo: "343", descripcion: "Otras retenciones 1%", porcentaje: 1 },
  { tipo: "RENTA", codigo: "343A", descripcion: "Energía eléctrica", porcentaje: 1 },
  { tipo: "RENTA", codigo: "343B", descripcion: "Construcción", porcentaje: 1.75 },
  { tipo: "RENTA", codigo: "343C", descripcion: "Botellas PET", porcentaje: 2 },
  { tipo: "RENTA", codigo: "3440", descripcion: "Otras retenciones 2.75%", porcentaje: 2.75 },
  { tipo: "RENTA", codigo: "3480", descripcion: "Pronósticos deportivos", porcentaje: 15 },
  { tipo: "RENTA", codigo: "3482", descripcion: "Comisiones sociedades", porcentaje: 3 },

  // =========================
  // IVA
  // =========================
  { tipo: "IVA", codigo: "9", descripcion: "Retención IVA 10%", porcentaje: 10 },
  { tipo: "IVA", codigo: "10", descripcion: "Retención IVA 20%", porcentaje: 20 },
  { tipo: "IVA", codigo: "1", descripcion: "Retención IVA 30%", porcentaje: 30 },
  { tipo: "IVA", codigo: "11", descripcion: "Retención IVA 50%", porcentaje: 50 },
  { tipo: "IVA", codigo: "2", descripcion: "Retención IVA 70%", porcentaje: 70 },
  { tipo: "IVA", codigo: "3", descripcion: "Retención IVA 100%", porcentaje: 100 },
  { tipo: "IVA", codigo: "7", descripcion: "Retención IVA 0%", porcentaje: 0 },
  { tipo: "IVA", codigo: "8", descripcion: "No procede retención", porcentaje: 0 },
];

export const RETENCIONES_LINEAS_CONFIG: RetencionLineaConfig[] = [
  {
    key: "renta",
    tipoImpuesto: "RENTA",
    labelTipoImpuesto: "Tipo de impuesto",
    comboKey: "tipoRetencionCodigo",
    codigoKey: "codigo",
    baseKey: "baseImponible",
    porcentajeKey: "porcentajeRetencion",
    valorRetenidoKey: "valorRetenido",
    totalBaseSource: "baseImponibleRenta",
    visibleOnInit: true,
  },
  {
    key: "iva",
    tipoImpuesto: "IVA",
    labelTipoImpuesto: "Tipo de impuesto",
    comboKey: "tipoRetencionCodigo",
    codigoKey: "codigo",
    baseKey: "baseImponible",
    porcentajeKey: "porcentajeRetencion",
    valorRetenidoKey: "valorRetenido",
    totalBaseSource: "baseImponibleIva",
    visibleOnInit: false,
    requiresPreviousSelection: "renta",
  },
];

export const RETENCIONES_CALCULO_CONFIG = {
  columns: [
    {
      key: "tipoImpuesto",
      label: "Tipo de impuesto",
    },
    {
      key: "tipoRetencion",
      label: "Tipo de retención",
    },
    {
      key: "codigo",
      label: "Código",
    },
    {
      key: "baseImponible",
      label: "Base imponible",
    },
    {
      key: "porcentajeRetencion",
      label: "% Retención",
    },
    {
      key: "valorRetenido",
      label: "Valor retenido",
    },
  ],
  actions: {
    generar: {
      key: "generarRetencion",
      label: "Generar Retención",
      requiereRenta: true,
      requiereIva: true,
      validaAmbiente: true,
      ejecutaProcesoElectronico: true,
      usaPreview: false,
    } satisfies RetencionActionConfig,
    visualizarPdf: {
      key: "visualizarPdf",
      label: "Visualizar PDF",
      requiereRenta: true,
      requiereIva: true,
      validaAmbiente: false,
      ejecutaProcesoElectronico: false,
      usaPreview: true,
    } satisfies RetencionActionConfig,
  },
};

export const RETENCIONES_BACKEND_MAP: Record<
  RetencionLineaKey,
  RetencionConceptoBackendMap
> = {
  renta: {
    tipoImpuestoField: "TIPOIMPUESTO",
    codigoImpuestoField: "CODIGOIMPUESTO",
    baseImponibleField: "BASEIMPONIBLE",
    porcentajeRetencionField: "PORCENTAJERETENCION",
    valorRetenidoField: "VALORRETENIDO",
  },
  iva: {
    tipoImpuestoField: "TIPOIMPUESTO",
    codigoImpuestoField: "CODIGOIMPUESTO",
    baseImponibleField: "BASEIMPONIBLE",
    porcentajeRetencionField: "PORCENTAJERETENCION",
    valorRetenidoField: "VALORRETENIDO",
  },
};

export const RETENCIONES_RULES = {
  formatos: {
    puntoEmisionLength: 3,
    cajaLength: 3,
    numeroFacturaLength: 9,
    decimales: 2,
    usarPuntoDecimalSRI: true,
    porcentajeConDosDecimales: true,
    mostrarCodigoVacioComoGuion: true,
  },

  calculos: {
    formulaValorRetenido: "base * porcentaje / 100",
    redondeoDecimales: 2,
  },

  comportamiento: {
    autocompletarNumeroFacturaCompleto: true,
    usarBaseImponibleRentaEnLineaRenta: true,
    usarBaseImponibleIvaEnLineaIva: true,
    bloquearCodigoManual: true,
    bloquearPorcentajeManual: true,
    bloquearValorRetenidoManual: true,
    mostrarLineaIvaSoloDespuesDeSeleccionarRenta: true,
    limpiarIvaAlCambiarRenta: true,
    recargarOpcionesIvaAlCambiarRenta: true,
  },

  validaciones: {
    requerirRentaEivaParaGenerar: true,
    requerirRentaEivaParaVisualizarPdf: true,
    requerirConceptosValidosParaGenerar: true,
    requerirConceptosValidosParaVisualizarPdf: true,
  },

  ambiente: {
    validarAntesDeGenerar: true,
    advertirSiEsPruebas: true,
    permitirContinuarEnPruebas: true,
    permitirCambiarAProduccion: true,
  },

  estadoInicial: {
    rentaVisible: true,
    ivaVisible: false,
    codigoVacioLabel: "-",
    decimalVacio: "0.00",
  },

  resultados: {
    mostrarMensajesPorEstado: true,
    estados: [
      "ERROR",
      "PENDIENTE_AUTORIZACION",
      "AUTORIZADO_SIN_CORREO",
      "AUTORIZADO",
    ] as RetencionResultadoEstado[],
  },
};