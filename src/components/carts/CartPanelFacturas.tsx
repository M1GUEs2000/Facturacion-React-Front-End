import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingCart,
  X,
  IdCard
} from "lucide-react";
import { calcularIceLinea, calcularLineaConImpuestos } from "../../procesos/helperImpuestos";

import { CartItem } from "../../types/producto";
import { InputSelectCliente } from "../common/InputSelectCliente";
import { Modal } from "../Modal";
import { CartPanelGeneral } from "./CartPanelGeneral";

import { useClientes } from "../../modulos/Clientes/useClientes";
import { useSecuenciales } from "../../modulos/Configuracion/useSecuenciales";

interface Props {
  cart: CartItem[]
  increase: (id: string) => void
  decrease: (id: string) => void
  remove: (id: string) => void
  clear: () => void

  total: number
  tarifaIva?: number

  cedulaCliente: string
  setCedulaCliente: (v: string) => void

  formaPago: string

  comentario: string
  setComentario: (v: string) => void

  procesarFactura: () => void
  verPdfFactura: () => void
}

const COMENTARIO_DEFAULT = "Gracias por su compra!";
const CLIENTE_DEFAULT = "FINAL";

export const CartPanel = ({
  cart,
  increase,
  decrease,
  remove,
  clear,
  total,
  tarifaIva = 0,
  cedulaCliente,
  setCedulaCliente,
  formaPago,
  comentario,
  setComentario,
  procesarFactura,
  verPdfFactura
}: Props) => {
  const { crearCliente } = useClientes();
  const { getSecuencialFormateado } = useSecuenciales();

  const [modalClienteOpen, setModalClienteOpen] = useState(false);
  const [cedulaNueva, setCedulaNueva] = useState("");
  const [secuencialFactura, setSecuencialFactura] = useState("");
  const [vendiendo, setVendiendo] = useState(false);

  const cargarSecuencial = async () => {
    try {
      const sec = await getSecuencialFormateado("01");

      if (sec?.exito) {
        setSecuencialFactura(sec.data ?? "");
      }
    } catch (err) {
      console.error("Error obteniendo secuencial", err);
    }
  };

  React.useEffect(() => {
    cargarSecuencial();
  }, []);

  React.useEffect(() => {
    if (!comentario || !comentario.trim()) {
      setComentario(COMENTARIO_DEFAULT);
    }
  }, [comentario, setComentario]);

  const abrirRegistroCliente = (cedula: string) => {
    setCedulaNueva(cedula);
    setModalClienteOpen(true);
  };

  const handleCrearCliente = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      cedula: (formData.get("id") as string)?.trim(),
      nombre: (formData.get("name") as string)?.trim(),
      correo: (formData.get("email") as string)?.trim(),
      direccion: (formData.get("address") as string)?.trim(),
      telefono: (formData.get("phone") as string)?.trim()
    };

    const res: any = await crearCliente(payload);

    if (res?.exito) {
      setModalClienteOpen(false);
      setCedulaCliente(payload.cedula);
    }
  };

  const limpiarParaNuevaFactura = async () => {
    clear();
    setCedulaCliente(CLIENTE_DEFAULT);
    setComentario(COMENTARIO_DEFAULT);
    await cargarSecuencial();
  };

  const clienteValido = !!cedulaCliente?.trim();
  const comentarioValido = !!comentario?.trim();
  const carritoValido = cart.length > 0;

  const disabledVender =
    vendiendo ||
    !clienteValido ||
    !comentarioValido ||
    !carritoValido;

  const handleVender = async () => {
    if (disabledVender) return;

    setVendiendo(true);

    try {
      await Promise.resolve(procesarFactura());
    } catch (err) {
      console.error("Error procesando factura", err);
    } finally {
      await limpiarParaNuevaFactura();
      setVendiendo(false);
    }
  };

  const handleLimpiarManual = async () => {
    clear();
    setCedulaCliente(CLIENTE_DEFAULT);
    setComentario(COMENTARIO_DEFAULT);
    await cargarSecuencial();
  };

  // Totales con IVA e ICE para display
  const impuestos = useMemo(() => {
    let totalIce = 0
    let totalIva = 0
    let totalConImp = 0

    cart.forEach(item => {
      const lineNet = item.price * item.quantity
      const res = calcularLineaConImpuestos(lineNet, item.quantity, item.iva, tarifaIva, item)
      totalIce    += res.iceValor
      totalIva    += res.ivaValor
      totalConImp += res.totalConImp
    })

    return {
      subtotalNet: total,
      totalIce:    Math.round(totalIce    * 100) / 100,
      totalIva:    Math.round(totalIva    * 100) / 100,
      totalConImp: Math.round(totalConImp * 100) / 100,
    }
  }, [cart, total, tarifaIva])

  const subtotal = total;

  return (
    <>
      <CartPanelGeneral
        documentTitle="Factura"
        documentNumber={secuencialFactura || "Cargando..."}
        documentNumberLabel="Número"
        onClear={handleLimpiarManual}
        clearTitle="Limpiar factura"
fieldsContent={
<div className="flex flex-wrap gap-4">
  <div className="min-w-45 flex-1">
    <label className="text-xs font-semibold uppercase text-slate-500">
      Cédula del cliente
    </label>

    <div className="mt-1">
      <InputSelectCliente
        value={cedulaCliente || CLIENTE_DEFAULT}
        onChange={setCedulaCliente}
        onClienteNoEncontrado={abrirRegistroCliente}
      />
    </div>
  </div>

  <div className="min-w-45 flex-1">
    <label className="text-xs font-semibold uppercase text-slate-500">
      Comentario
    </label>

    <input
      value={comentario}
      onChange={(e) => setComentario(e.target.value)}
      className="mt-1 w-full rounded-lg bg-slate-50 px-3 py-2 text-sm"
      placeholder="Notas adicionales..."
    />
  </div>
</div>
}
        cartContent={
          <div className="space-y-4">
            <AnimatePresence>
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-slate-400 opacity-50">
                  <ShoppingCart size={48} />
                  <p className="text-sm">El carrito está vacío</p>
                </div>
              ) : (
                cart.map((item) => {
                  const lineNet = item.price * item.quantity
                  const lineImp = calcularLineaConImpuestos(lineNet, item.quantity, item.iva, tarifaIva, item)
                  const unitConImp = item.quantity > 0 ? lineImp.totalConImp / item.quantity : 0
                  return (
                 <motion.div
  key={item.id}
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -20 }}
  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
>
  <div className="min-w-0 flex-1">
    <p className="wrap-break-word text-sm font-semibold text-slate-800">
      {item.name}
    </p>

    <p className="mt-1 text-xs text-slate-400">
      ${unitConImp.toFixed(2)} c/u
    </p>

    <div className="mt-3 flex items-center gap-2">
      <button
        type="button"
        onClick={() => decrease(item.id)}
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200 text-slate-700 transition hover:bg-slate-300"
      >
        -
      </button>

      <span className="min-w-8 text-center text-sm font-bold text-slate-800">
        {item.quantity}
      </span>

      <button
        type="button"
        onClick={() => increase(item.id)}
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-700"
      >
        +
      </button>
    </div>
  </div>

  <div className="flex shrink-0 flex-col items-end gap-3">
    <span className="font-semibold text-slate-800">
      ${lineImp.totalConImp.toFixed(2)}
    </span>

    <button
      type="button"
      onClick={() => remove(item.id)}
      className="text-slate-400 transition hover:text-red-500"
      title="Eliminar producto"
    >
      <X size={16} />
    </button>
  </div>
</motion.div>
                  )
                })
              )}
            </AnimatePresence>
          </div>
        }
        summaryContent={
          <>
            <div className="flex justify-between text-sm text-slate-500">
              <span>Forma de pago</span>
              <span className="font-semibold text-slate-700">
                {formaPago}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-lg font-bold">
                TOTAL
              </span>

              <span className="text-right text-2xl font-black text-indigo-600 lg:text-3xl wrap-break-word">
                ${impuestos.totalConImp.toFixed(2)}
              </span>
            </div>
          </>
        }
        actionsContent={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleVender}
              disabled={disabledVender}
              className="flex-1 rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-400"
            >
              {vendiendo ? "PROCESANDO..." : "VENDER"}
            </button>

            <button
              type="button"
              onClick={verPdfFactura}
              className="shrink-0 rounded-xl bg-slate-200 px-4 font-semibold hover:bg-slate-300"
            >
              PDF
            </button>
          </div>
        }
      />

      <Modal
        isOpen={modalClienteOpen}
        onClose={() => setModalClienteOpen(false)}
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
            className="w-full rounded-lg bg-indigo-600 py-3 text-white"
          >
            Guardar cliente
          </button>
        </form>
      </Modal>
    </>
  );
};