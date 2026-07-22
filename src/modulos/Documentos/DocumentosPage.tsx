import React, { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "motion/react"
import { Search } from "lucide-react"

import { useConsultaGeneral } from "../Documentos/useConsultaGeneral"
import { useAbrirDocumentos } from "../Documentos/useAbrirDocumentos"
import { useProcesoFactura } from "../Facturas/useProcesoFactura"
import { useProcesoNotaCredito } from "../NotasCredito/useProcesoNotaCredito"
import { useProcesoRetencion } from "../Retenciones/useProcesoRetencion"
import { useClientes } from "../Clientes/useClientes"

import { TablaDocumentos } from "../../components/tablas/TablaDocumentos"
import { LoaderOverlay } from "../../components/common/LoaderOverlay"
import { NumeracionTablas } from "../../components/tablas/NumeracionTablas"
import { documentosConfig } from "../Documentos/documentos.config"
import { RangoFechas } from "../../components/common/RangoFechas"
import { Modal } from "../../components/common/Modal"
import { InputSelectCliente } from "../../components/common/InputSelectCliente"
import { InputSelectProducto } from "../../components/common/InputSelectProducto"
import { InputSelectFormaPago } from "../../components/common/InputSelectFormaPago"

import { getSession } from "../../session"
import {
  construirSolicitudPendiente,
  obtenerFechaDocumento,
  obtenerNumeroDocumento
} from "../../procesos/procesosDocumentos"

const normalizarFactura = (row: any) => ({
  fecha: row.fecha ?? row.FECHA ?? "",
  formaPago: row.formaPago ?? row["FORMA DE PAGO"] ?? "",
  producto: row.producto ?? row.PRODUCTOS ?? "",
  cantidad: row.cantidad ?? row.CANTIDAD ?? 0,
  total: row.total ?? row.TOTAL ?? 0,
  cliente: row.cliente ?? row.CLIENTE ?? "",
  cedula: row.cedula ?? row.CEDULA ?? "",
  hora: row.hora ?? row.HORA ?? "",
  numeroFactura: row.numeroFactura ?? row.NUMEROFACTURA ?? "",
  estado: row.estado ?? row.ESTADO ?? "",
  accion: row.accion ?? row.ACCION ?? "",
  claveAcceso: row.claveAcceso ?? row.CLAVEACCESO ?? "",
  rutaXmlFirmado: row.rutaXmlFirmado ?? row.RUTAXMLFIRMADO ?? "",
  fechaRegistro: row.fechaRegistro ?? row.FECHAREGISTRO ?? "",
  intentos: row.intentos ?? row.INTENTOS ?? 0
})

const normalizarRetencion = (row: any) => ({
  numeroRetencion: row.numeroRetencion ?? row.NUMERORETENCION ?? "",
  fechaEmision: row.fechaEmision ?? row.FECHAEMISION ?? "",
  numeroFactura: row.numeroFactura ?? row.NUMEROFACTURA ?? "",
  fechaFactura: row.fechaFactura ?? row.FECHAFACTURA ?? "",
  sujetoRetenido: row.sujetoRetenido ?? row.SUJETORETENIDO ?? "",
  identificacion: row.identificacion ?? row.IDENTIFICACION ?? "",
  totalBaseImponible: row.totalBaseImponible ?? row.TOTALBASEIMPONIBLE ?? 0,
  totalRetencionRenta: row.totalRetencionRenta ?? row.TOTALRETENCIONRENTA ?? 0,
  totalRetencionIVA: row.totalRetencionIVA ?? row.TOTALRETENCIONIVA ?? 0,
  totalRetenido: row.totalRetenido ?? row.TOTALRETENIDO ?? 0,
  estado: row.estado ?? row.ESTADO ?? "",
  accion: row.accion ?? row.ACCION ?? "",
  claveAcceso: row.claveAcceso ?? row.CLAVEACCESO ?? "",
  rutaXmlFirmado: row.rutaXmlFirmado ?? row.RUTAXMLFIRMADO ?? "",
  fechaRegistro: row.fechaRegistro ?? row.FECHAREGISTRO ?? "",
  intentos: row.intentos ?? row.INTENTOS ?? 0
})

const normalizarNotaCredito = (row: any) => ({
  numeroNota: row.numeroNota ?? row.NUMERONOTA ?? "",
  numeroFactura: row.numeroFactura ?? row.NUMEROFACTURA ?? "",
  fechaEmision: row.fechaEmision ?? row.FECHAEMISION ?? "",
  cliente: row.cliente ?? row.CLIENTE ?? "",
  cedula: row.cedula ?? row.CEDULA ?? "",
  total: row.total ?? row.TOTAL ?? 0,
  creditoUsado: row.creditoUsado ?? row.CREDITOUSADO ?? 0,
  motivo: row.motivo ?? row.MOTIVO ?? "",
  estado: row.estado ?? row.ESTADO ?? "",
  accion: row.accion ?? row.ACCION ?? "",
  claveAcceso: row.claveAcceso ?? row.CLAVEACCESO ?? "",
  rutaXmlFirmado: row.rutaXmlFirmado ?? row.RUTAXMLFIRMADO ?? "",
  fechaRegistro: row.fechaRegistro ?? row.FECHAREGISTRO ?? "",
  intentos: row.intentos ?? row.INTENTOS ?? 0
})

const normalizarResultados = (tipo: string, lista: any[]) => {
  if (tipo === "FACTURA") return lista.map(normalizarFactura)
  if (tipo === "RETENCION") return lista.map(normalizarRetencion)
  return lista.map(normalizarNotaCredito)
}

const obtenerAccionDocumento = (row: any) => {
  return String(row.accion ?? row.ACCION ?? "").trim().toUpperCase()
}

const obtenerEstadoDocumento = (row: any) => {
  return String(row.estado ?? row.ESTADO ?? "").trim().toUpperCase()
}

const puedeMostrarArchivosDocumento = (row: any) => {
  const accion = obtenerAccionDocumento(row)

  if (!accion) return true
  if (accion === "ENVIAR_CORREO" || accion === "CORREO") return true

  return false
}

const esFacturaConsumidorFinal = (row: any) => {
  const numeroFactura = String(
    row.numeroFactura ?? row.NUMEROFACTURA ?? ""
  ).trim().toUpperCase()

  return numeroFactura.startsWith("FINAL")
}

export const DocumentosPage = () => {
  const { consultar, loading } = useConsultaGeneral()

  const {
    abrirFacturaPdfFinal,
    abrirFacturaXml,
    abrirNotaCreditoPdfFinal,
    abrirNotaCreditoXml,
    abrirRetencionPdfFinal,
    abrirRetencionXml
  } = useAbrirDocumentos()

  const {
    autorizarFacturaPendiente,
    procesarFacturaConsumidorFinal,
    reprocesarFacturaPendiente
  } = useProcesoFactura()

  const { procesarAutorizacionNotaCredito } = useProcesoNotaCredito()
  const { procesarAutorizacionRetencion } = useProcesoRetencion()
  const { crearCliente } = useClientes()

  const [tipoDocumento, setTipoDocumento] = useState("Facturas")
  const [fechaInicio, setFechaInicio] = useState("")
  const [fechaFin, setFechaFin] = useState("")
  const [filtros, setFiltros] = useState<any>({
    estado: "TODOS"
  })
  const [resultados, setResultados] = useState<any[]>([])

  const [modalConsumidorOpen, setModalConsumidorOpen] = useState(false)
  const [modalClienteOpen, setModalClienteOpen] = useState(false)
  const [filaConsumidor, setFilaConsumidor] = useState<any | null>(null)
  const [cedulaCliente, setCedulaCliente] = useState("")
  const [cedulaNueva, setCedulaNueva] = useState("")
  const [procesandoConsumidor, setProcesandoConsumidor] = useState(false)

  const [loadingProcesar, setLoadingProcesar] = useState(false)
  const [loadingAutorizar, setLoadingAutorizar] = useState(false)
  const [loadingCorreo, setLoadingCorreo] = useState(false)
  const procesandoRef = useRef(false)

  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const tipoKey =
    tipoDocumento === "Facturas"
      ? "FACTURA"
      : tipoDocumento === "Retenciones"
        ? "RETENCION"
        : "NOTA_CREDITO"

  const config = documentosConfig[tipoKey]

  const resultadosConArchivos = useMemo(() => {
    return resultados.map((row) => ({
      ...row,
      __mostrarArchivos: puedeMostrarArchivosDocumento(row)
    }))
  }, [resultados])

  const totalPages = Math.max(1, Math.ceil(resultadosConArchivos.length / pageSize))

  const resultadosPaginados = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return resultadosConArchivos.slice(start, end)
  }, [resultadosConArchivos, currentPage, pageSize])

  useEffect(() => {
    setCurrentPage(1)
  }, [resultadosConArchivos.length])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const consultarDocumentos = async () => {
    try {
      const params: any = {
        tipoDocumento: config.endpoint,
        fechaDesde: fechaInicio,
        fechaHasta: fechaFin
      }

      Object.keys(config.parametros).forEach((key) => {
        const nombreParametroApi = config.parametros[key]
        params[nombreParametroApi] = filtros[key] ?? ""
      })

      const response = await consultar(params) as any

      const lista = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.data?.data)
            ? response.data.data
            : []

      const listaNormalizada = normalizarResultados(tipoKey, lista)

      setResultados(listaNormalizada)
    } catch (error) {
      console.error(error)
      setResultados([])
    }
  }

  const limpiarFiltros = () => {
    setFiltros({
      estado: "TODOS"
    })
    setFechaInicio("")
    setFechaFin("")
    setResultados([])
  }

  const cerrarModalConsumidor = () => {
    setModalConsumidorOpen(false)
    setFilaConsumidor(null)
    setCedulaCliente("")
  }

  const cerrarModalCliente = () => {
    setModalClienteOpen(false)
    setCedulaNueva("")
  }

  const ejecutarProcesoPendiente = async (
    row: any,
    proceso?: "AUTORIZACION" | "PDF" | "CORREO",
    onStart?: () => void
  ) => {
    const { usuario, ip } = getSession()

    const payload = construirSolicitudPendiente(
      tipoKey as "FACTURA" | "NOTA_CREDITO" | "RETENCION",
      row,
      usuario,
      ip,
      proceso
    )

    if (tipoKey === "FACTURA") {
      return await autorizarFacturaPendiente(payload, onStart)
    }

    if (tipoKey === "RETENCION") {
      return await procesarAutorizacionRetencion(payload, onStart)
    }

    return await procesarAutorizacionNotaCredito(payload, onStart)
  }

  const ejecutarFacturaConsumidorFinal = async (row: any, cedula: string, onStart?: () => void) => {
    const { usuario, ip } = getSession()

    const payload = {
      NumeroFactura: String(row.numeroFactura ?? row.NUMEROFACTURA ?? "").trim(),
      Fecha: String(row.fecha ?? row.FECHA ?? "").trim(),
      Hora: String(row.hora ?? row.HORA ?? "").trim(),
      CedulaCliente: String(cedula ?? "").trim(),
      Usuario: usuario,
      Ip: ip
    }

    const res = await procesarFacturaConsumidorFinal(payload, onStart)

    if (res?.exito || res?.autorizado || res?.envioCorreoExitoso) {
      cerrarModalConsumidor()
      cerrarModalCliente()
      await consultarDocumentos()
    }

    return res
  }

  const confirmarProcesarConsumidorFinal = async () => {
    if (!filaConsumidor || !cedulaCliente.trim()) return

    try {
      await ejecutarFacturaConsumidorFinal(filaConsumidor, cedulaCliente.trim(), () => setProcesandoConsumidor(true))
    } finally {
      setProcesandoConsumidor(false)
    }
  }

  const handleCrearCliente = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!filaConsumidor || !cedulaNueva.trim()) return

    const form = new FormData(e.currentTarget)

    const payload = {
      cedula: cedulaNueva.trim(),
      telefono: String(form.get("phone") ?? "").trim(),
      nombre: String(form.get("name") ?? "").trim(),
      correo: String(form.get("email") ?? "").trim(),
      direccion: String(form.get("address") ?? "").trim()
    }

    try {
      const res: any = await crearCliente(payload)

      if (!res?.exito) return

      setCedulaCliente(cedulaNueva.trim())

      await ejecutarFacturaConsumidorFinal(filaConsumidor, cedulaNueva.trim(), () => setProcesandoConsumidor(true))
    } finally {
      setProcesandoConsumidor(false)
    }
  }

  const onProcesar = async (row: any) => {
    if (tipoKey !== "FACTURA") return

    if (esFacturaConsumidorFinal(row)) {
      setFilaConsumidor(row)
      setCedulaCliente("")
      setCedulaNueva("")
      setModalConsumidorOpen(true)
      return
    }

    if (procesandoRef.current) return
    procesandoRef.current = true
    try {
      const { usuario, ip } = getSession()

      const res = await reprocesarFacturaPendiente({
        NumeroFactura: String(row.numeroFactura ?? row.NUMEROFACTURA ?? "").trim(),
        Fecha: String(row.fecha ?? row.FECHA ?? "").trim(),
        Hora: String(row.hora ?? row.HORA ?? "").trim(),
        CedulaCliente: String(row.cedula ?? row.CEDULA ?? "").trim(),
        Usuario: usuario,
        Ip: ip
      }, () => setLoadingProcesar(true))

      if (res?.exito) {
        await consultarDocumentos()
      }
    } finally {
      procesandoRef.current = false
      setLoadingProcesar(false)
    }
  }

  const onAutorizar = async (row: any) => {
    if (procesandoRef.current) return
    procesandoRef.current = true
    try {
      const res = await ejecutarProcesoPendiente(row, "AUTORIZACION", () => setLoadingAutorizar(true))

      if (res?.exito) {
        await consultarDocumentos()
      }
    } finally {
      procesandoRef.current = false
      setLoadingAutorizar(false)
    }
  }

  const onEnviarCorreo = async (row: any) => {
    if (procesandoRef.current) return
    procesandoRef.current = true
    try {
      const res = await ejecutarProcesoPendiente(row, "CORREO", () => setLoadingCorreo(true))

      if (res?.exito) {
        await consultarDocumentos()
      }
    } finally {
      procesandoRef.current = false
      setLoadingCorreo(false)
    }
  }

  const renderAccionesDocumento = (row: any) => {
    const accion = obtenerAccionDocumento(row)

    switch (accion) {
      case "PROCESAR":
        return (
          <button
            type="button"
            onClick={() => onProcesar(row)}
            className="px-3 py-1 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 text-xs font-semibold transition-colors"
          >
            Procesar
          </button>
        )

      case "AUTORIZAR":
        return (
          <button
            type="button"
            onClick={() => onAutorizar(row)}
            className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 text-xs font-semibold transition-colors"
          >
            Autorizar
          </button>
        )

      case "ENVIAR_CORREO":
      case "CORREO":
        return (
          <button
            type="button"
            onClick={() => onEnviarCorreo(row)}
            className="px-3 py-1 rounded-lg bg-violet-100 text-violet-700 hover:bg-violet-200 text-xs font-semibold transition-colors"
          >
            Enviar correo
          </button>
        )

      default: {
        const estado = obtenerEstadoDocumento(row)

        if (estado === "NO_AUTORIZADO") {
          return (
            <span className="inline-flex items-center justify-center text-center leading-tight w-20 min-h-10 px-2 py-1.5 rounded-lg bg-red-100 text-red-700 text-xs font-semibold">
              No autorizado
            </span>
          )
        }

        return null
      }
    }
  }

  const handleVerPdf = (row: any) => {
    if (!puedeMostrarArchivosDocumento(row)) return

    const fecha = obtenerFechaDocumento(tipoKey, row)
    const numeroDocumento = obtenerNumeroDocumento(tipoKey, row)

    if (tipoKey === "FACTURA") {
      abrirFacturaPdfFinal(fecha, numeroDocumento)
      return
    }

    if (tipoKey === "RETENCION") {
      abrirRetencionPdfFinal(fecha, numeroDocumento)
      return
    }

    abrirNotaCreditoPdfFinal(fecha, numeroDocumento)
  }

  const handleVerXml = (row: any) => {
    if (!puedeMostrarArchivosDocumento(row)) return

    const fecha = obtenerFechaDocumento(tipoKey, row)
    const numeroDocumento = obtenerNumeroDocumento(tipoKey, row)

    if (tipoKey === "FACTURA") {
      abrirFacturaXml(fecha, numeroDocumento)
      return
    }

    if (tipoKey === "RETENCION") {
      abrirRetencionXml(fecha, numeroDocumento)
      return
    }

    abrirNotaCreditoXml(fecha, numeroDocumento)
  }

  const filtrosSinEstado = config.filtros.filter((f) => f.campo !== "estado")
  const filtroEstado = config.filtros.find((f) => f.campo === "estado")

  return (
    <>
      <LoaderOverlay isOpen={loading} mensaje="Consultando documentos..." variant="process" />
      <LoaderOverlay isOpen={loadingProcesar} mensaje="Procesando documento..." variant="process" />
      <LoaderOverlay isOpen={loadingAutorizar} mensaje="Autorizando documento..." variant="process" />
      <LoaderOverlay isOpen={loadingCorreo} mensaje="Enviando correo..." variant="process" />
      <LoaderOverlay isOpen={procesandoConsumidor} mensaje="Procesando factura..." variant="process" />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-full overflow-y-auto p-8"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Consulta de Documentos
            </h1>

            <p className="text-slate-500">
              Busca y gestiona tus facturas, notas de crédito y retenciones emitidas.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Search className="text-indigo-600" size={20} />
              Filtros de Búsqueda
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Tipo de Documento
                </label>

                <select
                  value={tipoDocumento}
                  onChange={(e) => {
                    setTipoDocumento(e.target.value)
                    setFiltros({ estado: "TODOS" })
                    setResultados([])
                  }}
                  className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
                >
                  <option>Facturas</option>
                  <option>Notas de Crédito</option>
                  <option>Retenciones</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <RangoFechas
                  fechaInicio={fechaInicio}
                  fechaFin={fechaFin}
                  onChange={(fi, ff) => {
                    setFechaInicio(fi)
                    setFechaFin(ff)
                  }}
                  mostrarEstado={!!filtroEstado}
                  estado={filtros.estado ?? "TODOS"}
                  onChangeEstado={(valor) =>
                    setFiltros({
                      ...filtros,
                      estado: valor
                    })
                  }
                  opcionesEstado={
                    (filtroEstado?.opciones ?? []).map((opcion) => ({
                      value: opcion.value,
                      label: opcion.label
                    }))
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {filtrosSinEstado.map((f) => (
                <div key={f.campo} className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    {f.label}
                  </label>

                  {f.type === "select" ? (
                    <select
                      value={filtros[f.campo] ?? ""}
                      onChange={(e) =>
                        setFiltros({ ...filtros, [f.campo]: e.target.value })
                      }
                      className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
                    >
                      {(f.opciones ?? []).map((opcion) => (
                        <option key={opcion.value} value={opcion.value}>
                          {opcion.label}
                        </option>
                      ))}
                    </select>
                  ) : f.type === "select-cliente" ? (
                    <InputSelectCliente
                      value={filtros[f.campo] ?? ""}
                      onChange={(cedula) =>
                        setFiltros({ ...filtros, [f.campo]: cedula })
                      }
                      onClienteNoEncontrado={() => {}}
                    />
                  ) : f.type === "select-producto" ? (
                    <InputSelectProducto
                      value={filtros[f.campo] ?? ""}
                      onChange={(nombre) =>
                        setFiltros({ ...filtros, [f.campo]: nombre })
                      }
                    />
                  ) : f.type === "select-formapago" ? (
                    <InputSelectFormaPago
                      value={filtros[f.campo] ?? ""}
                      onChange={(formas) =>
                        setFiltros({ ...filtros, [f.campo]: formas })
                      }
                    />
                  ) : (
                    <input
                      type="text"
                      value={filtros[f.campo] ?? ""}
                      onChange={(e) =>
                        setFiltros({ ...filtros, [f.campo]: e.target.value })
                      }
                      className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={consultarDocumentos}
                className="h-10.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <Search size={18} />
                Consultar
              </button>

              <button
                onClick={limpiarFiltros}
                className="h-10.5 px-6 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-lg transition-colors flex items-center justify-center shadow-md"
              >
                Limpiar
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <NumeracionTablas
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

            <TablaDocumentos
              columnas={config.columnas}
              datos={resultadosPaginados}
              loading={loading}
              tipoDocumento={tipoKey}
              renderAcciones={renderAccionesDocumento}
              onVerPdf={handleVerPdf}
              onVerXml={handleVerXml}
            />

            <NumeracionTablas
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </motion.div>

      <Modal
        isOpen={modalConsumidorOpen}
        onClose={cerrarModalConsumidor}
        title="Procesar factura de consumidor final"
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Número de factura
            </label>

            <input
              value={String(
                filaConsumidor?.numeroFactura ??
                filaConsumidor?.NUMEROFACTURA ??
                ""
              )}
              readOnly
              className="w-full rounded-lg bg-slate-100 p-2.5 text-sm text-slate-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Cédula del cliente
            </label>

            <InputSelectCliente
              value={cedulaCliente}
              onChange={setCedulaCliente}
              onClienteNoEncontrado={(cedula) => {
                setCedulaNueva(cedula)
                setModalClienteOpen(true)
              }}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={cerrarModalConsumidor}
              className="px-4 py-2 rounded-lg bg-slate-200 text-slate-800"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={confirmarProcesarConsumidorFinal}
              disabled={!cedulaCliente.trim() || procesandoConsumidor}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white disabled:opacity-50"
            >
              Procesar
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={modalClienteOpen}
        onClose={cerrarModalCliente}
        title="Registrar cliente"
      >
        <form
          onSubmit={handleCrearCliente}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Identificación
              </label>

              <input
                name="id"
                value={cedulaNueva}
                readOnly
                className="w-full rounded-lg bg-slate-100 p-2.5 text-sm text-slate-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">
                Teléfono
              </label>

              <input
                name="phone"
                placeholder="0991234567"
                className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Nombre Completo
            </label>

            <input
              name="name"
              placeholder="Ej: Ana García"
              className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Correo
            </label>

            <input
              name="email"
              type="email"
              placeholder="ejemplo@mail.com"
              className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Dirección
            </label>

            <input
              name="address"
              placeholder="Calle, Sector, Ciudad"
              className="w-full rounded-lg bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <button
            type="submit"
            disabled={procesandoConsumidor}
            className="w-full rounded-lg bg-indigo-600 py-3 text-white disabled:opacity-50"
          >
            Guardar cliente
          </button>
        </form>
      </Modal>
    </>
  )
}