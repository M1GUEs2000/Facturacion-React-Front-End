import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Receipt } from "lucide-react";
import { useParametrosFacturas } from "../Configuracion/useParametros";
import { tarifaDesdeCodigoPorcentaje } from "../../procesos/helperImpuestos";

import { DataTable, Column } from "../../components/tablas/DataTable";
import { PanelResumen } from "../../components/common/PanelResumen";
import { useNotasCredito } from "./useNotasCredito";
import { useFacturacion } from "../Facturas/useFacturas";
import { useProductos } from "../Productos/useProductos";
import { useProcesoNotaCredito } from "./useProcesoNotaCredito";
import { InputSelectFactura } from "../../components/common/InputSelectFacturaUnica";
import { CartPanelNotas } from "../../components/carts/CartPanelNotas";
import { useAbrirDocumentos } from "../Documentos/useAbrirDocumentos";
import { API_URL } from "../../config/api";
import { LoaderOverlay } from "../../components/common/LoaderOverlay";

import { getSession } from "../../session";

import {
  FacturaDetalle,
  FacturaOption,
  formatMoney,
  normalizarFacturasUnicas,
  normalizarFacturaPorNumero,
  moverProductoANota,
  quitarProductoDeNota,
  limpiarNota,
  calcularTotalNota,
  validarNotaCredito,
  construirPayloadNotaCredito,
} from "../../procesos/procesosNotaCredito";

import { ProductoNotaCreditoSolicitud } from "../../types/procesos/notas";

export const NotasCreditoPage = () => {
  const { getFacturasUnicas } = useNotasCredito();
  const { getPorNumero } = useFacturacion();
  const { getProducto } = useProductos();
  const { procesarNotaCredito, previewNotaCredito } = useProcesoNotaCredito();
  const { abrirNotaCreditoPreview } = useAbrirDocumentos();
  const { getParametrosFactura } = useParametrosFacturas();

  const session = getSession();
  const usuario = session?.usuario ?? "";
  const ip = session?.ip ?? "";

  const [tarifaIva, setTarifaIva] = useState(0);

  const [loadingFacturas, setLoadingFacturas] = useState(false);
  const [loadingFactura, setLoadingFactura] = useState(false);
  const [loadingGenerar, setLoadingGenerar] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const procesandoRef = useRef(false);

  const [facturas, setFacturas] = useState<FacturaOption[]>([]);
  const [facturaSeleccionada, setFacturaSeleccionada] =
    useState<FacturaDetalle | null>(null);

  const [productosFactura, setProductosFactura] = useState<
    ProductoNotaCreditoSolicitud[]
  >([]);
  const [productosNota, setProductosNota] = useState<
    ProductoNotaCreditoSolicitud[]
  >([]);

  const [motivo, setMotivo] = useState("DEVOLUCION");

  useEffect(() => {
    const cargarTarifa = async () => {
      try {
        const res: any = await getParametrosFactura(session?.empresa ?? "")
        const pfm = res?.data
        if (pfm?.codigoPorcentaje) {
          setTarifaIva(tarifaDesdeCodigoPorcentaje(pfm.codigoPorcentaje))
        }
      } catch {
        // Si falla, display sin IVA
      }
    }
    void cargarTarifa()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const cargarFacturas = async () => {
      try {
        setLoadingFacturas(true);

        const res = await getFacturasUnicas();
        const lista = normalizarFacturasUnicas(res);

        setFacturas(lista);
      } finally {
        setLoadingFacturas(false);
      }
    };

    void cargarFacturas();
  }, [getFacturasUnicas]);

  const columnasProductos: Column[] = useMemo(
    () => [
      {
        key: "codigo",
        label: "Código",
      },
      {
        key: "producto",
        label: "Producto",
      },
      {
        key: "cantidad",
        label: "Cantidad",
        align: "right",
      },
      {
        key: "valor",
        label: "Valor",
        align: "right",
        render: (row: ProductoNotaCreditoSolicitud) => formatMoney(row.valor),
      },
      {
        key: "total",
        label: "Total",
        align: "right",
        render: (row: ProductoNotaCreditoSolicitud) => formatMoney(row.total),
      },
    ],
    []
  );

  const totalCredito = useMemo(() => {
    return calcularTotalNota(productosNota);
  }, [productosNota]);

  const resumenFactura = useMemo(() => {
    return [
      {
        label: "Factura seleccionada",
        value: facturaSeleccionada?.numeroFactura || "---",
      },
      {
        label: "Cliente",
        value: facturaSeleccionada?.cliente || "---",
      },
      {
        label: "Fecha emisión",
        value: facturaSeleccionada?.fecha || "---",
      },
      {
        label: "Monto total",
        value: formatMoney(facturaSeleccionada?.total ?? 0),
      },
    ];
  }, [facturaSeleccionada]);

  const seleccionarFactura = async (numeroFactura: string) => {
    try {
      if (!numeroFactura.trim()) return;

      setLoadingFactura(true);

      const res = await getPorNumero(numeroFactura);
      const detalle = await normalizarFacturaPorNumero(res, getProducto);

      setFacturaSeleccionada(detalle);
      setProductosFactura(detalle.productos);
      setProductosNota([]);
      setMotivo("DEVOLUCION");
    } finally {
      setLoadingFactura(false);
    }
  };

  const handleAgregarProducto = (row: ProductoNotaCreditoSolicitud) => {
    const result = moverProductoANota(row, productosFactura, productosNota);
    setProductosFactura(result.productosFactura);
    setProductosNota(result.productosNota);
  };

  const handleQuitarProducto = (row: ProductoNotaCreditoSolicitud) => {
    const result = quitarProductoDeNota(row, productosNota, productosFactura);
    setProductosNota(result.productosNota);
    setProductosFactura(result.productosFactura);
  };

  const handleLimpiarTodo = () => {
    const result = limpiarNota(productosFactura, productosNota);
    setProductosFactura(result.productosFactura);
    setProductosNota(result.productosNota);
  };

  const limpiarPantalla = () => {
    setFacturaSeleccionada(null);
    setProductosFactura([]);
    setProductosNota([]);
    setMotivo("DEVOLUCION");
  };

  const extraerNombreArchivo = (ruta: string) => {
    if (!ruta?.trim()) return "";

    const rutaNormalizada = ruta.replace(/\\/g, "/");
    const partes = rutaNormalizada.split("/");

    return partes[partes.length - 1] ?? "";
  };

  const handleGenerar = async () => {
    if (procesandoRef.current) return;

    const mensaje = validarNotaCredito(
      facturaSeleccionada?.numeroFactura ?? "",
      motivo,
      productosNota
    );

    if (mensaje) return;

    procesandoRef.current = true;
    try {
      const payload = construirPayloadNotaCredito(
        facturaSeleccionada?.numeroFactura ?? "",
        motivo,
        productosNota,
        usuario,
        ip
      );

      const res = await procesarNotaCredito(payload, () => setLoadingGenerar(true));

      if (!res?.exito) return;

      limpiarPantalla();
    } finally {
      procesandoRef.current = false;
      setLoadingGenerar(false);
    }
  };

  const handlePreview = async () => {
    if (procesandoRef.current) return;

    const mensaje = validarNotaCredito(
      facturaSeleccionada?.numeroFactura ?? "",
      motivo,
      productosNota
    );

    if (mensaje) return;

    procesandoRef.current = true;
    try {
      setLoadingPreview(true);

      const payload = construirPayloadNotaCredito(
        facturaSeleccionada?.numeroFactura ?? "",
        motivo,
        productosNota,
        usuario,
        ip
      );

      const res: any = await previewNotaCredito(payload);

      if (!res?.exito) return;

      const nombreArchivo = extraerNombreArchivo(res?.rutaPdf ?? "");

      if (nombreArchivo) {
        const empresa = getSession().empresa || ""
        const params = new URLSearchParams({ nombreArchivo, empresa })
        window.open(`${API_URL}/api/v1/facturas/notas-credito/pdf-preview?${params}`, "_blank")
      }
    } finally {
      procesandoRef.current = false;
      setLoadingPreview(false);
    }
  };

  const disabledGenerar =
    loadingGenerar ||
    !facturaSeleccionada?.numeroFactura ||
    productosNota.length === 0 ||
    !motivo.trim();

  const disabledPreview =
    loadingPreview ||
    !facturaSeleccionada?.numeroFactura ||
    productosNota.length === 0 ||
    !motivo.trim();

  return (
    <>
    <LoaderOverlay isOpen={loadingFacturas} mensaje="" />
    <LoaderOverlay isOpen={loadingGenerar} mensaje="Generando nota de crédito..." variant="process" />
    <LoaderOverlay isOpen={loadingPreview} mensaje="Generando vista previa..." variant="process" />
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="h-full min-h-0 overflow-y-auto bg-slate-50/40 p-4 md:p-5 lg:p-6"
    >
      <div className="h-full min-h-0 w-full">
        <div className="flex min-h-0 flex-col gap-4 xl:flex-row">
          <div className="w-full xl:basis-[60%] xl:max-w-[60%] xl:min-w-0 flex flex-col gap-4 min-h-0">
            <section className="space-y-3">
              <label className="block text-sm font-bold text-slate-800">
                Buscar Factura
              </label>

              <InputSelectFactura
                value={facturaSeleccionada?.numeroFactura ?? ""}
                onChange={(numeroFactura) => void seleccionarFactura(numeroFactura)}
                facturas={facturas}
                loading={loadingFacturas}
              />
            </section>

            <PanelResumen items={resumenFactura} />

            <section className="flex-1 min-h-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 md:px-6 md:py-5">
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-slate-950">
                    Productos de la Factura
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Haga clic sobre un producto para moverlo al carrito de la
                    nota de crédito.
                  </p>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-500">
                  {productosFactura.length} items
                </span>
              </div>

              <div className="p-4 md:p-6 h-full min-h-0 overflow-auto">
                {!facturaSeleccionada && !loadingFactura && (
                  <div className="flex min-h-55 flex-col items-center justify-center gap-3 text-center text-slate-400">
                    <Receipt size={42} />
                    <p className="text-sm font-medium">
                      Busque una factura para ver sus productos.
                    </p>
                  </div>
                )}

                {loadingFactura && (
                  <div className="flex min-h-55 flex-col items-center justify-center gap-3 text-center text-slate-400">
                    <Receipt size={42} />
                    <p className="text-sm font-medium">
                      Cargando productos de la factura...
                    </p>
                  </div>
                )}

                {!!facturaSeleccionada &&
                  !loadingFactura &&
                  productosFactura.length > 0 && (
                    <DataTable
                      columns={columnasProductos}
                      data={productosFactura}
                      onCellClick={(row) =>
                        handleAgregarProducto(
                          row as ProductoNotaCreditoSolicitud
                        )
                      }
                    />
                  )}

                {!!facturaSeleccionada &&
                  !loadingFactura &&
                  productosFactura.length === 0 && (
                    <div className="flex min-h-55 flex-col items-center justify-center gap-3 text-center text-slate-400">
                      <Receipt size={42} />
                      <p className="text-sm font-medium">
                        No hay más productos disponibles en la factura.
                      </p>
                    </div>
                  )}
              </div>
            </section>
          </div>

          <aside className="w-full xl:basis-[40%] xl:max-w-[40%] xl:min-w-0 min-h-0">
            <CartPanelNotas
              productos={productosNota}
              motivo={motivo}
              onChangeMotivo={setMotivo}
              totalCredito={totalCredito}
              tarifaIva={tarifaIva}
              numeroFactura={facturaSeleccionada?.numeroFactura ?? ""}
              loadingGenerar={loadingGenerar}
              loadingPreview={loadingPreview}
              onGenerar={() => void handleGenerar()}
              onPreview={() => void handlePreview()}
              onQuitarProducto={handleQuitarProducto}
              onLimpiarTodo={handleLimpiarTodo}
              disabledGenerar={disabledGenerar}
              disabledPreview={disabledPreview}
            />
          </aside>
        </div>
      </div>
    </motion.div>
    </>
  );
};