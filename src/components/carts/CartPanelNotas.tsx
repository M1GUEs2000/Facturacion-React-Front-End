import React, { useMemo } from "react";
import {
  CheckCircle,
  FileText,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { formatMoney, calcularTotalNotaConImpuestos } from "../../procesos/procesosNotaCredito";
import { ProductoNotaCreditoSolicitud } from "../../types/procesos/notas";
import { calcularLineaConImpuestos } from "../../procesos/helperImpuestos";
import { CartPanelGeneral } from "./CartPanelGeneral";
import { useSecuenciales } from "../../modulos/Configuracion/useSecuenciales";

type Props = {
  productos: ProductoNotaCreditoSolicitud[];
  motivo: string;
  onChangeMotivo: (value: string) => void;
  totalCredito: number;
  tarifaIva?: number;
  numeroFactura: string;
  loadingGenerar: boolean;
  loadingPreview: boolean;
  onGenerar: () => void;
  onPreview: () => void;
  onQuitarProducto: (row: ProductoNotaCreditoSolicitud) => void;
  onLimpiarTodo: () => void;
  disabledGenerar: boolean;
  disabledPreview: boolean;
};

export const CartPanelNotas = ({
  productos,
  motivo,
  onChangeMotivo,
  totalCredito,
  tarifaIva = 0,
  numeroFactura,
  loadingGenerar,
  loadingPreview,
  onGenerar,
  onPreview,
  onQuitarProducto,
  onLimpiarTodo,
  disabledGenerar,
  disabledPreview,
}: Props) => {
  const { getSecuencialFormateado } = useSecuenciales();
  const [secuencialNota, setSecuencialNota] = React.useState("");

  const impuestos = useMemo(
    () => calcularTotalNotaConImpuestos(productos, tarifaIva),
    [productos, tarifaIva]
  );

  const cargarSecuencialNota = async () => {
    try {
      const sec = await getSecuencialFormateado("04");

      if (sec?.exito) {
        setSecuencialNota(sec.data ?? "");
      }
    } catch (err) {
      console.error("Error obteniendo secuencial de nota de crédito", err);
    }
  };

  React.useEffect(() => {
    cargarSecuencialNota();
  }, []);

  return (
    <CartPanelGeneral
      sticky
      documentTitle="Nota de Crédito"
      documentNumber={secuencialNota || "Cargando..."}
      documentNumberLabel="Número"
      onClear={onLimpiarTodo}
      clearTitle="Limpiar nota"
      fieldsContent={
        <div>
          <label className="text-xs font-semibold uppercase text-slate-500">
            Motivo
          </label>

          <textarea
            value={motivo}
            onChange={(e) => onChangeMotivo(e.target.value)}
            className="mt-1 min-h-27.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            placeholder="Escriba aquí la razón de la nota de crédito..."
          />
        </div>
      }
      cartContent={
        productos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
              <ShoppingCart size={22} />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Aún no hay productos en la nota.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {productos.map((producto, index) => {
              const lineImp = calcularLineaConImpuestos(
                producto.total,
                producto.cantidad,
                producto.iva ?? "NO",
                tarifaIva,
                {
                  aplicaIce:    producto.aplicaIce,
                  iceTipo:      producto.iceTipo,
                  icePorcentaje:producto.icePorcentaje,
                  iceValor:     producto.iceValor,
                  iceUnidad:    producto.iceUnidad,
                  azucarGramos: producto.azucarGramos,
                  volumen:      producto.volumen,
                }
              )
              const unitConImp = producto.cantidad > 0
                ? lineImp.totalConImp / producto.cantidad
                : 0
              return (
              <div
                key={`${producto.codigo}-${producto.producto}-${index}`}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-slate-900">
                      {producto.producto}
                    </p>

                    <div className="mt-1 space-y-1 text-sm text-slate-500">
                      <p>Código: {producto.codigo}</p>
                      <p>Cantidad: {producto.cantidad}</p>
                      <p>Valor: {formatMoney(unitConImp)}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuitarProducto(producto)}
                    className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    title="Quitar producto"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="mt-3 border-t border-slate-200 pt-3 text-right">
                  <p className="text-sm text-slate-500">Total</p>
                  <p className="text-xl font-black text-slate-950">
                    {formatMoney(lineImp.totalConImp)}
                  </p>
                </div>
              </div>
              )
            })}
          </div>
        )
      }
      summaryContent={
        <>
          <div className="flex items-center justify-between text-base">
            <span className="text-slate-500">Productos seleccionados</span>
            <span className="font-bold text-slate-900">
              {productos.length}
            </span>
          </div>

          <div className="flex items-center justify-between text-base">
            <span className="text-slate-500">Factura base</span>
            <span className="font-bold text-slate-900">
              {numeroFactura || "---"}
            </span>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-1">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span>{formatMoney(impuestos.subtotalNet)}</span>
            </div>

            {impuestos.totalIce > 0 && (
              <div className="flex justify-between text-sm text-slate-500">
                <span>ICE</span>
                <span>{formatMoney(impuestos.totalIce)}</span>
              </div>
            )}

            {tarifaIva > 0 && (
              <div className="flex justify-between text-sm text-slate-500">
                <span>IVA ({(tarifaIva * 100).toFixed(0)}%)</span>
                <span>{formatMoney(impuestos.totalIva)}</span>
              </div>
            )}

            <div className="flex items-end justify-between gap-4 pt-2">
              <span className="text-xl font-black text-slate-950">
                Total a acreditar
              </span>

              <span className="text-4xl font-black tracking-tight text-blue-600">
                {formatMoney(impuestos.totalConImp)}
              </span>
            </div>
          </div>
        </>
      }
      actionsContent={
        <div className="flex gap-3">
          <button
            onClick={onGenerar}
            disabled={disabledGenerar}
            className={`flex-1 rounded-2xl px-4 py-4 text-sm font-black uppercase tracking-wide transition-all ${
              disabledGenerar
                ? "cursor-not-allowed bg-slate-200 text-slate-400"
                : "bg-blue-600 text-white shadow-sm hover:bg-blue-700"
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <CheckCircle size={20} />
              {loadingGenerar ? "Generando..." : "Generar Nota"}
            </span>
          </button>

          <button
            onClick={onPreview}
            disabled={disabledPreview}
            className={`rounded-2xl border px-5 py-4 text-sm font-black transition-all ${
              disabledPreview
                ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
            title="PDF"
          >
            <span className="flex items-center justify-center gap-2">
              <FileText size={18} />
              {loadingPreview ? "..." : "PDF"}
            </span>
          </button>
        </div>
      }
      footerNote={
        <p className="text-center text-xs font-medium italic text-slate-400">
          Esta acción generará un documento fiscal vinculante.
        </p>
      }
    />
  );
};