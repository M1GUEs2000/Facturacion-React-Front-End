import React, { useMemo, useState, useCallback, useEffect, useRef } from "react"

import { useProductos } from "../Productos/useProductos"
import { useSearch } from "../../hooks/useSearch"
import { useCart } from "../../hooks/useCart"
import { useProcesoFactura } from "./useProcesoFactura"
import { useFacturaQueue } from "./useFacturaQueue"
import { useAbrirDocumentos } from "../Documentos/useAbrirDocumentos"
import { useParametrosFacturas } from "../Configuracion/useParametros"

import { buildFactura } from "../../procesos/procesosFacturacion"
import { tarifaDesdeCodigoPorcentaje } from "../../procesos/helperImpuestos"

import { getSession } from "../../session"
import { API_URL } from "../../config/api"

import { CarruselFormasPago } from "../../components/common/CarruselFormasPago"
import { CartPanel } from "../../components/carts/CartPanelFacturas"
import { DataTable } from "../../components/tablas/DataTable"
import { SearchBar } from "../../components/common/SearchBar"
import { LoaderOverlay } from "../../components/common/LoaderOverlay"
import { useNotification } from "../../components/notifications/useNotification"

import type { Column } from "../../components/tablas/DataTable"
import { Product } from "../../types/producto"
import { FacturaAPI } from "../../types/procesos/facturas"
import { NumeracionTablas } from "../../components/tablas/NumeracionTablas"

const COMENTARIO_DEFAULT = "Gracias por su compra!"
const CLIENTE_DEFAULT = "FINAL"

export const FacturasPage = () => {
  const { productos, loading } = useProductos()

  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    total,
    validarFactura
  } = useCart()

  const { procesarFactura, previewFactura } = useProcesoFactura()
  const { abrirFacturaPreview } = useAbrirDocumentos()
  const { getParametrosFactura } = useParametrosFacturas()
  const { error: showError } = useNotification()

  const session = getSession()

  const [tarifaIva, setTarifaIva] = useState(0)
  const [cedulaCliente, setCedulaCliente] = useState(CLIENTE_DEFAULT)
  const [formaPago, setFormaPago] = useState("EFECTIVO")
  const [comentario, setComentario] = useState(COMENTARIO_DEFAULT)

  const { enqueue, pendientes } = useFacturaQueue<FacturaAPI>(
    async (factura) => {
      return await procesarFactura(factura)
    },
    (factura) => {
      showError(
        `La factura de ${factura.CedulaCliente || "cliente"} ($${factura.TotalVisual}) no pudo procesarse. Verifíquela en Documentos → Pendientes.`
      )
    }
  )

  // Cargar tarifa IVA de la empresa al montar
  useEffect(() => {
    const cargarTarifa = async () => {
      try {
        const res: any = await getParametrosFactura(session?.empresa ?? "")
        const pfm = res?.data
        if (pfm?.codigoPorcentaje) {
          setTarifaIva(tarifaDesdeCodigoPorcentaje(pfm.codigoPorcentaje))
        }
      } catch {
        // Si falla, se queda en 0 (no aplica IVA en display)
      }
    }
    void cargarTarifa()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ==========================================
  // NORMALIZAR PRODUCTOS
  // ==========================================

  const products: Product[] = useMemo(() => {
    return (productos ?? []).map((p: any) => ({
      id:           p.nombre,
      code:         p.codigo,
      name:         p.nombre,
      price:        Number((p.valor ?? "0").replace(",", ".")),
      iva:          p.iva === "SI" ? "SI" : "NO",
      status:       p.estatus ?? "Activo",
      orden:        p.orden  ?? "",
      // ICE
      aplicaIce:    p.aplicaIce    ?? "NO",
      iceCodigo:    p.iceCodigo    ?? "",
      iceTipo:      p.iceTipo      ?? "",
      icePorcentaje:p.icePorcentaje ?? "",
      iceValor:     p.iceValor     ?? "",
      iceUnidad:    p.iceUnidad    ?? "",
      azucarGramos: p.azucarGramos ?? "",
      volumen:      p.volumen      ?? "",
      pvp:          p.pvp          ?? "",
      tipoVehiculo: p.tipoVehiculo ?? "",
    }))
  }, [productos])

  // ==========================================
  // BUSQUEDA
  // ==========================================

  const {
    searchQuery,
    setSearchQuery,
    filteredItems
  } = useSearch<Product>(
    products,
    (p, q) =>
      p.name.toLowerCase().includes(q.toLowerCase())
  )

  // ==========================================
  // COLUMNAS TABLA
  // ==========================================

  const columns: Column[] = [
    {
      key: "name",
      label: "Producto"
    },
    {
      key: "price",
      label: "Precio",
      render: (row: Product) => {
        const precioConIva = row.iva === "SI"
          ? Math.round(row.price * (1 + tarifaIva) * 100) / 100
          : row.price
        return (
          <span className="text-indigo-600 font-semibold">
            ${precioConIva.toFixed(2)}
          </span>
        )
      }
    },
    {
      key: "iva",
      label: "IVA",
      render: (row: Product) => (
        <span
          className={`px-2 py-1 rounded-md text-xs font-semibold ${row.iva === "SI"
              ? "bg-green-100 text-green-700"
              : "bg-slate-100 text-slate-500"
            }`}
        >
          {row.iva}
        </span>
      )
    },
    {
      key: "code",
      label: "Código"
    }
  ]

  // ==========================================
  // CONSTRUIR SNAPSHOT FACTURA
  // ==========================================

  const construirFactura = useCallback((): FacturaAPI => {
    return buildFactura({
      items: cart,
      cedulaCliente: cedulaCliente || CLIENTE_DEFAULT,
      clienteTexto: "FINAL",
      formaPago,
      comentario: comentario?.trim() || COMENTARIO_DEFAULT,
      usuario: session?.empresa ?? "usuario",
      ip: session?.ip ?? "0.0.0.0",
      esFacturaElectronica: true,
      tarifaIva
    })
  }, [
    cart,
    cedulaCliente,
    formaPago,
    comentario,
    session,
    tarifaIva
  ])

  // ==========================================
  // LIMPIAR Y DEJAR LISTO PARA SIGUIENTE FACTURA
  // ==========================================

  const resetFactura = useCallback(() => {
    clearCart()
    setCedulaCliente(CLIENTE_DEFAULT)
    setComentario(COMENTARIO_DEFAULT)
    setFormaPago("EFECTIVO")
  }, [clearCart])

  // ==========================================
  // PROCESAR FACTURA -> ENCOLAR
  // ==========================================

  const procesar = useCallback(async () => {
    const errores = validarFactura(
      cedulaCliente,
      formaPago,
      comentario?.trim() || COMENTARIO_DEFAULT
    )

    if (errores.length > 0) return

    const factura = construirFactura()

    enqueue(factura)

    resetFactura()
  }, [
    validarFactura,
    cedulaCliente,
    formaPago,
    comentario,
    construirFactura,
    enqueue,
    resetFactura
  ])

  const [loadingPreview, setLoadingPreview] = useState(false)
  const procesandoRef = useRef(false)

  // ==========================================
  // PREVIEW PDF
  // ==========================================

  const verPDF = useCallback(async () => {
    if (procesandoRef.current) return

    const errores = validarFactura(
      cedulaCliente,
      formaPago,
      comentario?.trim() || COMENTARIO_DEFAULT
    )

    if (errores.length > 0) return

    const factura = construirFactura()

    procesandoRef.current = true
    try {
      setLoadingPreview(true)

      const res = await previewFactura(factura)

      const rutaPdf = res?.data?.rutaPdf

      if (!rutaPdf) {
        console.error("No vino rutaPdf", res)
        return
      }

      const nombreArchivo = rutaPdf.replace(/\\/g, "/").split("/").pop() || ""

      if (!nombreArchivo) return

      const empresa = getSession().empresa || ""
      const params = new URLSearchParams({ nombreArchivo, empresa })
      window.open(`${API_URL}/api/v1/facturas/pdf-preview?${params}`, "_blank")
    } finally {
      procesandoRef.current = false
      setLoadingPreview(false)
    }
  }, [
    validarFactura,
    cedulaCliente,
    formaPago,
    comentario,
    construirFactura,
    previewFactura,
    abrirFacturaPreview
  ])

  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize))

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return filteredItems.slice(start, end)
  }, [filteredItems, currentPage, pageSize])

  useEffect(() => {
    setCurrentPage(1)
  }, [filteredItems.length])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])


  // ==========================================
  // UI
  // ==========================================

  return (
    <>
    <LoaderOverlay isOpen={loading} mensaje="" />
    <LoaderOverlay isOpen={loadingPreview} mensaje="Generando vista previa..." variant="process" />
    <div className="flex flex-col lg:flex-row gap-4 p-4 lg:h-full lg:min-h-0 lg:overflow-hidden">
      <div className="w-full lg:basis-[60%] lg:max-w-[60%] lg:min-w-0 flex flex-col gap-4 min-h-0">
        <div className="w-full">
          <CarruselFormasPago
            value={formaPago}
            onChange={setFormaPago}
          />
        </div>

        <div className="w-full">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            criteria="nombre"
            onCriteriaChange={() => { }}
            options={[{ value: "nombre", label: "Nombre" }]}
            placeholder="Buscar productos..."
          />
        </div>

        <div className="w-full text-sm text-slate-500">
          Facturas pendientes en cola: {pendientes}
        </div>

        <section className="w-full flex-1 min-h-0 flex flex-col">
          <div className="flex-1 min-h-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="h-full min-h-0 overflow-auto">
              <DataTable<Product>
                columns={columns}
                data={paginatedItems}
                onCellClick={(row) => addToCart(row)}
              />
            </div>
          </div>

          <NumeracionTablas
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            className="mt-2"
          />
        </section>
      </div>

      <div className="w-full lg:basis-[40%] lg:max-w-[40%] lg:min-w-0 min-h-0 overflow-auto">
        <CartPanel
          cart={cart}
          increase={increaseQuantity}
          decrease={decreaseQuantity}
          remove={removeFromCart}
          clear={clearCart}
          total={total}
          tarifaIva={tarifaIva}
          cedulaCliente={cedulaCliente}
          setCedulaCliente={setCedulaCliente}
          formaPago={formaPago}
          comentario={comentario}
          setComentario={setComentario}
          procesarFactura={procesar}
          verPdfFactura={verPDF}
        />
      </div>
    </div>
    </>
  )
}
