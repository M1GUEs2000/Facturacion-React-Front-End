import { useMemo, useState } from "react"
import { ChevronRight, ChevronLeft } from "lucide-react"

import { CrudPage } from "../../components/crud/CrudPage"
import { ProductoForm } from "../../components/forms/ProductoForm"
import { useProductos } from "./useProductos"

import { ProductoAPI, Product } from "../../types/producto"
import { LoaderOverlay } from "../../components/common/LoaderOverlay"

export const ProductosPage = () => {

  const {
    productos,
    loading,
    refetch,
    crearProducto,
    editarProducto,
    borrarProducto
  } = useProductos()

  const [showIce, setShowIce] = useState(false)

  // ──────────────────────────────────────────────────────────────────────────
  // NORMALIZAR API → UI
  // ──────────────────────────────────────────────────────────────────────────

  const products: Product[] = useMemo(() => {
    return (productos ?? []).map((p: ProductoAPI) => ({
      code:          p.codigo          ?? "",
      name:          p.nombre          ?? "",
      price:         Number((p.valor ?? "0").replace(",", ".")),
      iva:           p.iva === "SI" ? "SI" : "NO",
      status:        p.estatus         ?? "ACTIVO",
      orden:         p.orden           ?? "",
      // ICE
      aplicaIce:     p.aplicaIce       ?? "NO",
      iceCodigo:     p.iceCodigo       ?? "",
      iceTipo:       p.iceTipo         ?? "",
      icePorcentaje: p.icePorcentaje   ?? "",
      iceValor:      p.iceValor        ?? "",
      iceUnidad:     p.iceUnidad       ?? "",
      azucarGramos:  p.azucarGramos    ?? "",
      volumen:       p.volumen         ?? "",
      pvp:           p.pvp             ?? "",
      tipoVehiculo:  p.tipoVehiculo    ?? "NINGUNO",
    }))
  }, [productos])

  // ──────────────────────────────────────────────────────────────────────────
  // BUILD PAYLOAD: form → ProductoAPI
  // ──────────────────────────────────────────────────────────────────────────

  function buildPayload(form: HTMLFormElement, editingItem: Product | null): ProductoAPI {
    const fd = new FormData(form)
    const get = (k: string) => (fd.get(k) as string)?.trim() ?? ""

    return {
      nombre:        editingItem?.name ?? get("name"),
      codigo:        get("code"),
      valor:         get("price"),
      iva:           get("iva"),
      estatus:       get("status"),
      orden:         "0",
      // ICE
      aplicaIce:     get("aplicaIce"),
      iceCodigo:     get("iceCodigo"),
      iceTipo:       get("iceTipo"),
      icePorcentaje: get("icePorcentaje"),
      iceValor:      get("iceValor"),
      iceUnidad:     get("iceUnidad"),
      azucarGramos:  get("azucarGramos"),
      volumen:       get("volumen"),
      pvp:           get("pvp"),
      tipoVehiculo:  get("tipoVehiculo"),
    }
  }

  // ──────────────────────────────────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────────────────────────────────

  return (
    <>
    <LoaderOverlay isOpen={loading} mensaje="" />
    <CrudPage<Product>

      title="Productos"
      description="Administre los productos del sistema."

      data={products}
      loading={loading}
      keyField="name"

      columns={[
        // ── COLUMNAS BASE ─────────────────────────────────────────────────────
        { key: "code",  label: "Código" },
        { key: "name",  label: "Producto", variant: "cliente", width: "320px" },
        {
          key: "price", label: "Precio", align: "right",
          render: (row: Product) => `$${Number(row.price).toFixed(2)}`
        },
        {
          key: "iva", label: "IVA", align: "center",
          render: (row: Product) => (
            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
              row.iva === "SI" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
            }`}>{row.iva}</span>
          )
        },
        {
          key: "status", label: "Estado", align: "center",
          render: (row: Product) => (
            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
              row.status === "ACTIVO" ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-500"
            }`}>{row.status}</span>
          )
        },
        // ── PESTAÑA ICE ───────────────────────────────────────────────────────
        {
          key: "__ice_toggle__",
          label: "",
          renderLabel: () => (
            <button
              onClick={() => setShowIce(v => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 border border-orange-200 rounded-lg text-xs font-semibold whitespace-nowrap hover:bg-orange-100 transition-colors"
            >
              {showIce ? <ChevronLeft size={13} /> : <ChevronRight size={13} />}
              {showIce ? "Ocultar ICE" : "Ver ICE"}
            </button>
          ),
          render: () => null
        },
        // ── COLUMNAS ICE (visibles solo si showIce) ───────────────────────────
        ...(!showIce ? [] : [
          {
            key: "aplicaIce", label: "ICE", align: "center",
            render: (row: Product) => (
              <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                row.aplicaIce === "SI" ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-400"
              }`}>{row.aplicaIce}</span>
            )
          },
          {
            key: "iceTipo", label: "Tipo ICE", align: "center",
            render: (row: Product) => row.iceTipo || "—"
          },
          {
            key: "iceCodigo", label: "Cód. ICE", align: "center",
            render: (row: Product) => row.iceCodigo || "—"
          },
          {
            key: "icePorcentaje", label: "ICE %", align: "right",
            render: (row: Product) => row.icePorcentaje ? `${row.icePorcentaje}%` : "—"
          },
          {
            key: "iceValor", label: "ICE $", align: "right",
            render: (row: Product) => row.iceValor ? `$${row.iceValor}` : "—"
          },
          {
            key: "iceUnidad", label: "Unidad", align: "center",
            render: (row: Product) => row.iceUnidad || "—"
          },
          {
            key: "azucarGramos", label: "Azúcar g", align: "right",
            render: (row: Product) => row.azucarGramos || "—"
          },
          {
            key: "volumen", label: "Volumen L", align: "right",
            render: (row: Product) => row.volumen || "—"
          },
          {
            key: "tipoVehiculo", label: "Vehículo", align: "center",
            render: (row: Product) => row.tipoVehiculo && row.tipoVehiculo !== "NINGUNO" ? row.tipoVehiculo : "—"
          },
          {
            key: "pvp", label: "PVP $", align: "right",
            render: (row: Product) => row.pvp ? `$${row.pvp}` : "—"
          },
        ])
      ]}

      refreshData={refetch}
      createItem={crearProducto}
      updateItem={editarProducto}
      deleteItem={(nombre) => borrarProducto(nombre, "", "")}

      renderForm={(editingItem) => (
        <ProductoForm editingItem={editingItem} />
      )}

      buildPayload={buildPayload}

    />
    </>
  )
}
