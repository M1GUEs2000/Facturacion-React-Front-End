import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle,
  Calculator,
  Users,
  FileText,
  Eye,
} from "lucide-react";

import { Modal } from "../../components/common/Modal";
import { Accordion } from "../../components/common/Accordion";
import { InputSelectProveedor } from "../../components/common/InputSelectProveedor";
import { PanelResumen } from "../../components/common/PanelResumen";

import { useNotification } from "../../components/notifications/useNotification";
import { useProveedores } from "../Proveedores/useProveedores";
import { useProcesoRetencion } from "./useProcesoRetencion";
import { useAbrirDocumentos } from "../Documentos/useAbrirDocumentos";
import { API_URL } from "../../config/api";

import { ProveedorAPI } from "../../types/proveedor";
import { LoaderOverlay } from "../../components/common/LoaderOverlay";

import {
  RETENCIONES_DEFAULTS,
  RETENCIONES_DOCUMENTO_SUSTENTO_CONFIG,
  RETENCIONES_LINEAS_CONFIG,
  RETENCIONES_RESUMEN_HEADER_CONFIG,
  RETENCIONES_RESUMEN_RETENIDO_CONFIG,
  RETENCIONES_RULES,
} from "./retenciones.config";

import {
  DocumentoSustentoState,
  ResumenRetencionState,
  CalculoRetencionState,
  buildResumenFromProveedorAndDocumento,
  buildInitialCalculoFromResumen,
  syncCalculoWithResumen,
  aplicarSeleccionRetencion,
  construirPayloadRetencion,
  validarRetencionCompleta,
  puedeContinuarACalculo,
  normalizarDocumentoInput,
  getCatalogoOptions,
  buildResumenItems,
  getTotalesRetencion,
} from "../../procesos/procesosRetenciones";

const getSessionValue = (key: string) => {
  try {
    return sessionStorage.getItem(key) || localStorage.getItem(key) || "";
  } catch {
    return "";
  }
};

const colSpanClassMap: Record<1 | 2 | 3 | 4, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
};

export const RetencionesPage = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedSupplier, setSelectedSupplier] = useState<ProveedorAPI | null>(null);

  const [isProveedorModalOpen, setIsProveedorModalOpen] = useState(false);
  const [prefillBusquedaProveedor, setPrefillBusquedaProveedor] = useState("");

  const [documentoSustento, setDocumentoSustento] =
    useState<DocumentoSustentoState>(RETENCIONES_DEFAULTS.documentoSustento);

  const [numeroRetencion] = useState("000000160");

  const resumenInicial = useMemo(
    () =>
      buildResumenFromProveedorAndDocumento(
        null,
        RETENCIONES_DEFAULTS.documentoSustento,
        "000000160"
      ),
    []
  );

  const [resumenRetencion, setResumenRetencion] =
    useState<ResumenRetencionState>(resumenInicial);

  const [calculoRetencion, setCalculoRetencion] =
    useState<CalculoRetencionState>(buildInitialCalculoFromResumen(resumenInicial));

  const [showIvaLine, setShowIvaLine] = useState(
    RETENCIONES_RULES.estadoInicial.ivaVisible
  );

  const {
    proveedores,
    loading,
    crearProveedor,
  } = useProveedores();

  const {
    procesarRetencion,
    previewRetencion,
  } = useProcesoRetencion();

  const [loadingGenerar, setLoadingGenerar] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const procesandoRef = useRef(false);
  

  const { error: showError } = useNotification();

const proveedoresUI: ProveedorAPI[] = useMemo(() => {
  const base = (proveedores ?? []).map((p) => ({
    idProveedor: p.idProveedor,
    tipoIdentificacion: p.tipoIdentificacion,
    identificacion: p.identificacion,
    razonSocial: p.razonSocial,
    correo: p.correo,
    direccion: p.direccion,
    telefono: p.telefono,
    tipoPersona: p.tipoPersona,
    esRimpe: p.esRimpe,
    tipoRimpe: p.tipoRimpe,
    esProfesional: p.esProfesional,
    esArrendador: p.esArrendador,
    estado: p.estado,
  }));

  if (!selectedSupplier) return base;

  const yaExiste = base.some(
    (p) =>
      (p.idProveedor && p.idProveedor === selectedSupplier.idProveedor) ||
      p.identificacion === selectedSupplier.identificacion
  );

  if (yaExiste) return base;

  return [selectedSupplier, ...base];
}, [proveedores, selectedSupplier]);

  useEffect(() => {
    const nuevoResumen = buildResumenFromProveedorAndDocumento(
      selectedSupplier,
      documentoSustento,
      numeroRetencion
    );

    setResumenRetencion(nuevoResumen);
    setCalculoRetencion((prev) => syncCalculoWithResumen(prev, nuevoResumen));
  }, [selectedSupplier, documentoSustento, numeroRetencion]);

  const handleOpenCrearProveedor = (textoBusqueda: string) => {
    setPrefillBusquedaProveedor(textoBusqueda);
    setIsProveedorModalOpen(true);
  };

  const handleSubmitCrearProveedor = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload: ProveedorAPI = {
      tipoIdentificacion: formData.get("tipoIdentificacion") as string,
      identificacion: formData.get("identificacion") as string,
      razonSocial: formData.get("razonSocial") as string,
      correo: formData.get("correo") as string,
      direccion: formData.get("direccion") as string,
      telefono: formData.get("telefono") as string,
      tipoPersona: formData.get("tipoPersona") as string,
      esRimpe: formData.get("esRimpe") === "on",
      tipoRimpe: formData.get("tipoRimpe") as string,
      esProfesional: formData.get("esProfesional") === "on",
      esArrendador: formData.get("esArrendador") === "on",
      estado: formData.get("estado") as string,
      idProveedor: 0,
    };

const creado = await crearProveedor(payload);

const proveedorCreado: ProveedorAPI = {
  idProveedor:
    creado?.data?.idProveedor ??
    creado?.proveedor?.idProveedor ??
    creado?.resultado?.idProveedor ??
    creado?.idProveedor ??
    payload.idProveedor ??
    0,

  tipoIdentificacion:
    creado?.data?.tipoIdentificacion ??
    creado?.proveedor?.tipoIdentificacion ??
    creado?.resultado?.tipoIdentificacion ??
    payload.tipoIdentificacion,

  identificacion:
    creado?.data?.identificacion ??
    creado?.proveedor?.identificacion ??
    creado?.resultado?.identificacion ??
    payload.identificacion,

  razonSocial:
    creado?.data?.razonSocial ??
    creado?.proveedor?.razonSocial ??
    creado?.resultado?.razonSocial ??
    payload.razonSocial,

  correo:
    creado?.data?.correo ??
    creado?.proveedor?.correo ??
    creado?.resultado?.correo ??
    payload.correo,

  direccion:
    creado?.data?.direccion ??
    creado?.proveedor?.direccion ??
    creado?.resultado?.direccion ??
    payload.direccion,

  telefono:
    creado?.data?.telefono ??
    creado?.proveedor?.telefono ??
    creado?.resultado?.telefono ??
    payload.telefono,

  tipoPersona:
    creado?.data?.tipoPersona ??
    creado?.proveedor?.tipoPersona ??
    creado?.resultado?.tipoPersona ??
    payload.tipoPersona,

  esRimpe:
    creado?.data?.esRimpe ??
    creado?.proveedor?.esRimpe ??
    creado?.resultado?.esRimpe ??
    payload.esRimpe,

  tipoRimpe:
    creado?.data?.tipoRimpe ??
    creado?.proveedor?.tipoRimpe ??
    creado?.resultado?.tipoRimpe ??
    payload.tipoRimpe,

  esProfesional:
    creado?.data?.esProfesional ??
    creado?.proveedor?.esProfesional ??
    creado?.resultado?.esProfesional ??
    payload.esProfesional,

  esArrendador:
    creado?.data?.esArrendador ??
    creado?.proveedor?.esArrendador ??
    creado?.resultado?.esArrendador ??
    payload.esArrendador,

  estado:
    creado?.data?.estado ??
    creado?.proveedor?.estado ??
    creado?.resultado?.estado ??
    payload.estado,
};

setSelectedSupplier(proveedorCreado);
setIsProveedorModalOpen(false);
setActiveStep(2);
  };

  const handleDocumentoChange = (
    key: keyof DocumentoSustentoState,
    value: string
  ) => {
    const normalizedValue = normalizarDocumentoInput(key, value);

    setDocumentoSustento((prev) => ({
      ...prev,
      [key]: normalizedValue,
    }));
  };

  const handleContinuarDocumento = () => {
    if (!puedeContinuarACalculo(selectedSupplier, documentoSustento)) {
      showError("Complete correctamente el documento sustento antes de continuar.");
      return;
    }

    setActiveStep(3);
  };

  const handleSelectRetencion = (
    lineaKey: "renta" | "iva",
    codigoSeleccionado: string
  ) => {
    const result = aplicarSeleccionRetencion(
      calculoRetencion,
      resumenRetencion,
      lineaKey,
      codigoSeleccionado
    );

    setCalculoRetencion(result.calculo);
    setShowIvaLine(result.showIva);
  };

  const handleGenerarRetencion = async () => {
    if (procesandoRef.current) return;

    const error = validarRetencionCompleta(
      selectedSupplier,
      documentoSustento,
      calculoRetencion
    );

    if (error) {
      showError(error);
      return;
    }

    const usuario =
      getSessionValue("usuario") ||
      getSessionValue("UsuarioActual") ||
      getSessionValue("user") ||
      "ADMIN";

    const ip =
      getSessionValue("ip") ||
      getSessionValue("IPActual") ||
      "127.0.0.1";

    const payload = construirPayloadRetencion(
      selectedSupplier,
      documentoSustento,
      resumenRetencion,
      calculoRetencion,
      usuario,
      ip
    );

    procesandoRef.current = true;
    try {
      await procesarRetencion(payload, () => setLoadingGenerar(true));
    } finally {
      procesandoRef.current = false;
      setLoadingGenerar(false);
    }
  };

const { abrirRetencionPreview } = useAbrirDocumentos();

const obtenerNombreArchivo = (ruta?: string) => {
  if (!ruta) return "";

  return ruta
    .replace(/\\/g, "/")
    .split("/")
    .filter(Boolean)
    .pop() || "";
};

const handleVisualizarPdf = async () => {
  if (procesandoRef.current) return;

  const error = validarRetencionCompleta(
    selectedSupplier,
    documentoSustento,
    calculoRetencion
  );

  if (error) {
    showError(error);
    return;
  }

  const usuario =
    getSessionValue("usuario") ||
    getSessionValue("UsuarioActual") ||
    getSessionValue("user") ||
    "ADMIN";

  const ip =
    getSessionValue("ip") ||
    getSessionValue("IPActual") ||
    "127.0.0.1";

  const payload = construirPayloadRetencion(
    selectedSupplier,
    documentoSustento,
    resumenRetencion,
    calculoRetencion,
    usuario,
    ip
  );

  procesandoRef.current = true;
  try {
    setLoadingPreview(true);
    const res: any = await previewRetencion(payload);

    const nombreArchivo = obtenerNombreArchivo(res?.rutaPdf ?? "");

    if (!nombreArchivo) {
      showError("No se pudo obtener el nombre del PDF preview.");
      return;
    }

    const empresa = getSessionValue("empresa") || localStorage.getItem("empresa") || ""
    const params = new URLSearchParams({ nombreArchivo, empresa })
    window.open(`${API_URL}/api/v1/facturas/retenciones/pdf-preview?${params}`, "_blank")

  } catch (err: any) {
    showError(err?.message || "Error al visualizar PDF preview de retención.");
  } finally {
    procesandoRef.current = false;
    setLoadingPreview(false);
  }
};

  const resumenItems = useMemo(
    () => buildResumenItems(resumenRetencion),
    [resumenRetencion]
  );

  const puedeEntrarDocumento = !!selectedSupplier;
  const puedeEntrarCalculo = puedeContinuarACalculo(
    selectedSupplier,
    documentoSustento
  );

  const rentaOptions = useMemo(() => getCatalogoOptions("RENTA"), []);
  const ivaOptions = useMemo(() => getCatalogoOptions("IVA"), []);

  const totales = useMemo(
    () => getTotalesRetencion(calculoRetencion),
    [calculoRetencion]
  );

  return (
    <>
    <LoaderOverlay isOpen={loading} mensaje="" />
    <LoaderOverlay isOpen={loadingGenerar} mensaje="Generando retención..." variant="process" />
    <LoaderOverlay isOpen={loadingPreview} mensaje="Generando vista previa..." variant="process" />
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="h-full overflow-y-auto p-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Emisión de Retenciones
          </h1>
          <p className="text-slate-500">
            Emita comprobantes de retención de IVA y Fuente para sus proveedores.
          </p>
        </div>

        <div className="space-y-4">
          <Accordion
            title="Seleccionar Proveedor"
            description={
              selectedSupplier
                ? selectedSupplier.razonSocial
                : "Busque y seleccione el proveedor a retener"
            }
            icon={selectedSupplier ? <CheckCircle size={20} /> : <Users size={20} />}
            colorClass={
              activeStep === 1
                ? "bg-indigo-600 text-white"
                : "bg-indigo-600/10 text-indigo-600"
            }
            isOpen={activeStep === 1}
            onToggle={() => setActiveStep(1)}
          >
            <div className="space-y-4 overflow-visible">
              <InputSelectProveedor
                value={selectedSupplier?.identificacion ?? ""}
                proveedores={proveedoresUI}
                disabled={loading}
                onChange={(proveedor) => {
                  setSelectedSupplier(proveedor);

                  if (proveedor) {
                    setActiveStep(2);
                  }
                }}
                onCreateNew={handleOpenCrearProveedor}
                placeholder="Buscar por RUC, cédula o nombre del proveedor..."
              />

              {selectedSupplier && (
                <div className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {selectedSupplier.razonSocial}
                    </p>
                    <p className="text-xs text-slate-500">
                      {selectedSupplier.tipoIdentificacion} - {selectedSupplier.identificacion}
                    </p>
                  </div>

                  <div className="flex size-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                    <Users size={18} />
                  </div>
                </div>
              )}
            </div>
          </Accordion>

          <Accordion
            title="Documento Sustento"
            description="Ingrese manualmente los datos de la factura base"
            icon={<FileText size={20} />}
            colorClass={
              activeStep === 2
                ? "bg-indigo-600 text-white"
                : "bg-indigo-600/10 text-indigo-600"
            }
            isOpen={activeStep === 2}
            onToggle={() => {
              if (puedeEntrarDocumento) {
                setActiveStep(2);
              }
            }}
          >
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-sm">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {RETENCIONES_DOCUMENTO_SUSTENTO_CONFIG.fields.map((field) => {
                    const key = field.key as keyof DocumentoSustentoState;
                    const value = documentoSustento[key] ?? "";
                    const colSpanClass = colSpanClassMap[field.colSpan ?? 1];

                    return (
                      <div
                        key={field.key}
                        className={`space-y-1.5 ${colSpanClass}`}
                      >
                        <label className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                          {field.label}
                        </label>

                        <input
                          type={field.type}
                          value={value}
                          placeholder={field.placeholder}
                          required={field.required}
                          readOnly={field.readOnly}
                          onChange={(e) => handleDocumentoChange(key, e.target.value)}
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-indigo-300 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 read-only:bg-slate-100"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleContinuarDocumento}
                  disabled={!puedeEntrarCalculo}
                  className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Continuar a Cálculo
                </button>
              </div>
            </div>
          </Accordion>

          <Accordion
            title="Parámetros y Cálculo de la Retención"
            description="Resumen del retenido, datos de factura y cálculo de retenciones de RENTA e IVA"
            icon={<Calculator size={20} />}
            colorClass={
              activeStep === 3
                ? "bg-indigo-600 text-white"
                : "bg-indigo-600/10 text-indigo-600"
            }
            isOpen={activeStep === 3}
            onToggle={() => {
              if (puedeEntrarCalculo) {
                setActiveStep(3);
              }
            }}
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 rounded-3xl border border-slate-200 bg-white px-6 py-5 shadow-sm md:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
                  <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                    {RETENCIONES_RESUMEN_HEADER_CONFIG.facturaLabel}
                  </p>
                  <p className="text-xl font-black text-slate-950">
                    {resumenRetencion.numeroFacturaCompleto || "-"}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
                  <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                    {RETENCIONES_RESUMEN_HEADER_CONFIG.retencionLabel}
                  </p>
                  <p className="text-xl font-black text-slate-950">
                    {resumenRetencion.numeroRetencion || "-"}
                  </p>
                </div>
              </div>

              <div className="space-y-3">

                <PanelResumen
                  items={resumenItems}  
                  panelClassName="rounded-3xl border border-slate-200 bg-white shadow-sm"
                  itemClassName="min-h-[68px]"
                  labelClassName="text-[10px] text-slate-400"
                  valueClassName="text-base leading-tight"
                />
              </div>

              <div className="space-y-3">
                <div className="rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-sm">
                  <div className="space-y-8">
                    {RETENCIONES_LINEAS_CONFIG.filter((linea) =>
                      linea.key === "iva" ? showIvaLine : true
                    ).map((linea) => {
                      const state = calculoRetencion[linea.key];
                      const options = linea.key === "renta" ? rentaOptions : ivaOptions;

                      return (
                        <div
                          key={linea.key}
                          className="grid grid-cols-1 gap-4 md:grid-cols-12"
                        >
                          <div className="md:col-span-2">
                            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                              Tipo de impuesto
                            </p>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900">
                              {linea.tipoImpuesto}
                            </div>
                          </div>

                          <div className="md:col-span-4">
                            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                              Tipo de retención
                            </p>
                            <select
                              value={state.codigo}
                              onChange={(e) =>
                                handleSelectRetencion(
                                  linea.key,
                                  e.target.value
                                )
                              }
                              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-600/20"
                            >
                              <option value="">Seleccione...</option>
                              {options.map((item) => (
                                <option
                                  key={`${item.tipo}-${item.codigo}`}
                                  value={item.codigo}
                                >
                                  {item.descripcion}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="md:col-span-1">
                            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                              Código
                            </p>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900">
                              {state.codigo || "-"}
                            </div>
                          </div>

                          <div className="md:col-span-2">
                            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                              Total
                            </p>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900">
                              {state.baseImponible}
                            </div>
                          </div>

                          <div className="md:col-span-1">
                            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                              %
                            </p>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900">
                              {state.porcentajeRetencion}
                            </div>
                          </div>

                          <div className="md:col-span-2">
                            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                              Valor retenido
                            </p>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900">
                              {state.valorRetenido}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 md:grid-cols-3">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
                      <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                        Total retención renta
                      </p>
                      <p className="text-xl font-black text-slate-950">
                        {totales.totalRentaFormatted}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
                      <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                        Total retención IVA
                      </p>
                      <p className="text-xl font-black text-slate-950">
                        {totales.totalIvaFormatted}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4">
                      <p className="mb-1 text-[11px] font-black uppercase tracking-[0.14em] text-indigo-500">
                        Total retenido
                      </p>
                      <p className="text-xl font-black text-indigo-700">
                        {totales.totalRetenidoFormatted}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-slate-100 pt-6 md:flex-row">
                    <button
                      onClick={handleGenerarRetencion}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                    >
                      <CheckCircle size={20} />
                      Generar Retención
                    </button>

                    <button
                      onClick={handleVisualizarPdf}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-black text-slate-900 transition hover:bg-slate-50"
                    >
                      <Eye size={20} />
                      Visualizar PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Accordion>
        </div>
      </div>

      <Modal
        isOpen={isProveedorModalOpen}
        onClose={() => setIsProveedorModalOpen(false)}
        title="Crear proveedor"
      >
        <form onSubmit={handleSubmitCrearProveedor} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Tipo Identificación
              </label>
              <select
                name="tipoIdentificacion"
                defaultValue="RUC"
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="04">RUC</option>
                <option value="05">Cédula</option>
                <option value="06">Pasaporte</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Identificación
              </label>
              <input
                name="identificacion"
                defaultValue={prefillBusquedaProveedor}
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Razón Social
            </label>
            <input
              name="razonSocial"
              className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Correo
              </label>
              <input
                name="correo"
                type="email"
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Teléfono
              </label>
              <input
                name="telefono"
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Dirección
            </label>
            <input
              name="direccion"
              className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Tipo Persona
              </label>
              <select
                name="tipoPersona"
                defaultValue="NATURAL"
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="NATURAL">Natural</option>
                <option value="JURIDICA">Jurídica</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Estado
              </label>
              <select
                name="estado"
                defaultValue="Activo"
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="esRimpe" />
              Es RIMPE
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="esProfesional" />
              Profesional
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="esArrendador" />
              Arrendador
            </label>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Tipo RIMPE
            </label>
            <input
              name="tipoRimpe"
              className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 text-white"
          >
            Guardar proveedor
          </button>
        </form>
      </Modal>
    </motion.div>
    </>
  );
};