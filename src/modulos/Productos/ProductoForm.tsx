import { useState, useRef } from "react"
import { Product } from "../../types/producto"
import { detectarICE, obtenerICEVehiculoPorPrecio, esVehiculo, ResultadoICE } from "./useProcesosICE"
import {
  inputClass,
  inputDisabledClass,
  fieldWrapperClass,
  labelClass,
  FormSection
} from "../../styles/formStyles"

// Genera las primeras 11 letras/números del nombre + sufijo de 3 dígitos
function generarCodigo(nombre: string, sufijo: string): string {
  const limpio = nombre
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 11)
  return limpio + sufijo
}

// ─── helpers ────────────────────────────────────────────────────────────────

const fieldSelect = "w-full p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition cursor-pointer"

// ─── state inicial desde producto existente ──────────────────────────────────

function estadoDesde(p: Product | null) {
  return {
    aplicaIce:    p?.aplicaIce    ?? "NO",
    iceCodigo:    p?.iceCodigo    ?? "",
    iceTipo:      p?.iceTipo      ?? "",
    icePorcentaje:p?.icePorcentaje?? "",
    iceValor:     p?.iceValor     ?? "",
    iceUnidad:    p?.iceUnidad    ?? "",
    azucarGramos: p?.azucarGramos ?? "",
    volumen:      p?.volumen      ?? "",
    pvp:          p?.pvp          ?? "",
    tipoVehiculo: p?.tipoVehiculo ?? "NINGUNO",
    mensaje:      "",
    mensajeTipo:  "ok" as "ok" | "warning" | ""
  }
}

function aplicarResultado(r: ResultadoICE, prev: ReturnType<typeof estadoDesde>) {
  if (!r.detectado) return prev
  return {
    ...prev,
    aplicaIce:     r.aplicaIce,
    iceCodigo:     r.iceCodigo,
    iceTipo:       r.iceTipo,
    icePorcentaje: r.icePorcentaje,
    iceValor:      r.iceValor,
    iceUnidad:     r.iceUnidad,
    tipoVehiculo:  r.tipoVehiculo,
    mensaje:       r.mensaje,
    mensajeTipo:   (esVehiculo(r.tipoVehiculo) ? "warning" : "ok") as "ok" | "warning"
  }
}

// ─── component ───────────────────────────────────────────────────────────────

interface Props {
  editingItem: Product | null
}

export function ProductoForm({ editingItem }: Props) {
  const esEdicion = !!editingItem
  const [ice, setIce] = useState(() => estadoDesde(editingItem))
  const [codigo, setCodigo] = useState(editingItem?.code ?? "")

  const sufijoRef = useRef(String(Math.floor(100 + Math.random() * 900)))

  const aplicaICE = ice.aplicaIce === "SI"
  const esAzucar  = ice.iceTipo === "AZUCAR"
  const esVeh     = esVehiculo(ice.tipoVehiculo)

  function handleNombreChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (esEdicion) return
    setCodigo(generarCodigo(e.target.value, sufijoRef.current))
  }

  function handleNombreBlur(e: React.FocusEvent<HTMLInputElement>) {
    if (esEdicion) return
    const nombre = e.target.value
    if (!nombre.trim()) return
    const r = detectarICE(nombre)
    if (r.detectado) setIce(prev => aplicarResultado(r, prev))
  }

  function handlePvpBlur(e: React.FocusEvent<HTMLInputElement>) {
    if (!esVeh) return
    const pvp = parseFloat(e.target.value.replace(",", "."))
    if (isNaN(pvp) || pvp <= 0) return
    const r = obtenerICEVehiculoPorPrecio(pvp, ice.tipoVehiculo)
    if (r.detectado) setIce(prev => ({
      ...prev,
      iceCodigo:     r.iceCodigo,
      icePorcentaje: r.icePorcentaje,
      mensaje:       r.mensaje,
      mensajeTipo:   "ok"
    }))
  }

  function handleTipoVehiculoChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const tv = e.target.value
    setIce(prev => ({ ...prev, tipoVehiculo: tv }))
    const pvp = parseFloat(ice.pvp.replace(",", "."))
    if (tv === "NINGUNO" || isNaN(pvp) || pvp <= 0) return
    const r = obtenerICEVehiculoPorPrecio(pvp, tv)
    if (r.detectado) setIce(prev => ({
      ...prev,
      tipoVehiculo:  tv,
      iceCodigo:     r.iceCodigo,
      icePorcentaje: r.icePorcentaje,
      mensaje:       r.mensaje,
      mensajeTipo:   "ok"
    }))
  }

  return (
    <div className="flex flex-col gap-3">

      {/* ── DATOS DEL PRODUCTO ─────────────────────────────────────────────── */}
      <FormSection title="Datos del Producto" noGrid>
        <div className="space-y-3">
          <div className={fieldWrapperClass}>
            <label className={labelClass}>Nombre</label>
            <input
              name="name"
              defaultValue={editingItem?.name ?? ""}
              placeholder="Nombre del producto"
              readOnly={esEdicion}
              onChange={handleNombreChange}
              onBlur={handleNombreBlur}
              className={esEdicion ? inputDisabledClass : inputClass}
              required
            />
          </div>

          {ice.mensaje && (
            <p className={`text-xs px-3 py-2 rounded-lg ${
              ice.mensajeTipo === "warning"
                ? "bg-orange-50 text-orange-700"
                : "bg-green-50 text-green-700"
            }`}>
              {ice.mensaje}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className={fieldWrapperClass}>
              <label className={labelClass}>Código</label>
              <input
                name="code"
                value={codigo}
                onChange={e => setCodigo(e.target.value)}
                placeholder="Código"
                className={inputClass}
                required
              />
            </div>

            <div className={fieldWrapperClass}>
              <label className={labelClass}>Precio</label>
              <input
                name="price"
                type="number"
                step="0.01"
                defaultValue={editingItem?.price ?? ""}
                placeholder="Precio"
                className={inputClass}
                required
              />
            </div>

            <div className={fieldWrapperClass}>
              <label className={labelClass}>IVA</label>
              <select
                name="iva"
                defaultValue={editingItem?.iva ?? "SI"}
                className={fieldSelect}
              >
                <option value="SI">SI</option>
                <option value="NO">NO</option>
              </select>
            </div>
          </div>

          <div className={fieldWrapperClass}>
            <label className={labelClass}>Estado</label>
            <select
              name="status"
              defaultValue={editingItem?.status ?? "ACTIVO"}
              className={fieldSelect}
            >
              <option value="ACTIVO">ACTIVO</option>
              <option value="INACTIVO">INACTIVO</option>
            </select>
          </div>

          <input type="hidden" name="orden" value="0" />
        </div>
      </FormSection>

      {/* ── IMPUESTO ICE ───────────────────────────────────────────────────── */}
      <FormSection title="Impuesto ICE" defaultOpen={false} noGrid>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              ¿Aplica ICE?
            </span>
            <select
              name="aplicaIce"
              value={ice.aplicaIce}
              onChange={e => setIce(prev => ({ ...prev, aplicaIce: e.target.value }))}
              className="text-sm p-1.5 rounded-lg bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
            >
              <option value="NO">NO aplica</option>
              <option value="SI">SI aplica</option>
            </select>
          </div>

          {aplicaICE && (
            <div className="space-y-3 bg-slate-50 rounded-xl p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Código ICE</label>
                  <input
                    name="iceCodigo"
                    value={ice.iceCodigo}
                    onChange={e => setIce(prev => ({ ...prev, iceCodigo: e.target.value }))}
                    placeholder="ej: 3053"
                    className={inputClass}
                    required
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Tipo ICE</label>
                  <select
                    name="iceTipo"
                    value={ice.iceTipo}
                    onChange={e => setIce(prev => ({ ...prev, iceTipo: e.target.value }))}
                    className={fieldSelect}
                    required
                  >
                    <option value="">— Seleccionar —</option>
                    <option value="AD_VALOREM">AD VALOREM (%)</option>
                    <option value="ESPECIFICO">ESPECÍFICO (valor fijo)</option>
                    <option value="AZUCAR">POR AZÚCAR (gramos)</option>
                    <option value="MIXTO">MIXTO (% + fijo)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Porcentaje %</label>
                  <input
                    name="icePorcentaje"
                    value={ice.icePorcentaje}
                    onChange={e => setIce(prev => ({ ...prev, icePorcentaje: e.target.value }))}
                    placeholder="ej: 75"
                    type="number"
                    step="0.01"
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Valor fijo $</label>
                  <input
                    name="iceValor"
                    value={ice.iceValor}
                    onChange={e => setIce(prev => ({ ...prev, iceValor: e.target.value }))}
                    placeholder="ej: 0.16"
                    type="number"
                    step="0.000001"
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Unidad</label>
                  <select
                    name="iceUnidad"
                    value={ice.iceUnidad}
                    onChange={e => setIce(prev => ({ ...prev, iceUnidad: e.target.value }))}
                    className={fieldSelect}
                  >
                    <option value="">—</option>
                    <option value="UNIDAD">UNIDAD</option>
                    <option value="LITRO">LITRO</option>
                    <option value="100G">100G</option>
                  </select>
                </div>
              </div>

              {esAzucar && (
                <div className={fieldWrapperClass}>
                  <label className={labelClass}>
                    Gramos de azúcar por unidad <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="azucarGramos"
                    value={ice.azucarGramos}
                    onChange={e => setIce(prev => ({ ...prev, azucarGramos: e.target.value }))}
                    placeholder="ej: 27 (gramos por 100ml)"
                    type="number"
                    step="0.01"
                    className={inputClass}
                    required
                  />
                </div>
              )}

              {!esAzucar && (
                <input type="hidden" name="azucarGramos" value={ice.azucarGramos} />
              )}

              <div className={fieldWrapperClass}>
                <label className={labelClass}>Tipo vehículo</label>
                <select
                  name="tipoVehiculo"
                  value={ice.tipoVehiculo}
                  onChange={handleTipoVehiculoChange}
                  className={fieldSelect}
                >
                  <option value="NINGUNO">NINGUNO</option>
                  <option value="CONVENCIONAL">CONVENCIONAL</option>
                  <option value="HIBRIDO">HÍBRIDO / ELÉCTRICO</option>
                  <option value="SENAE">SENAE (importado)</option>
                </select>
              </div>

              {esVeh && (
                <div className={fieldWrapperClass}>
                  <label className={labelClass}>
                    PVP del vehículo <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="pvp"
                    value={ice.pvp}
                    onChange={e => setIce(prev => ({ ...prev, pvp: e.target.value }))}
                    onBlur={handlePvpBlur}
                    placeholder="ej: 25000"
                    type="number"
                    step="0.01"
                    className={inputClass}
                    required
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    Al salir del campo, el código ICE se actualiza según el rango de precio.
                  </p>
                </div>
              )}

              {!esVeh && (
                <input type="hidden" name="pvp" value={ice.pvp} />
              )}

              <div className={fieldWrapperClass}>
                <label className={labelClass}>Volumen (litros, opcional)</label>
                <input
                  name="volumen"
                  value={ice.volumen}
                  onChange={e => setIce(prev => ({ ...prev, volumen: e.target.value }))}
                  placeholder="ej: 0.75"
                  type="number"
                  step="0.001"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {!aplicaICE && (
            <>
              <input type="hidden" name="iceCodigo"     value="" />
              <input type="hidden" name="iceTipo"       value="" />
              <input type="hidden" name="icePorcentaje" value="" />
              <input type="hidden" name="iceValor"      value="" />
              <input type="hidden" name="iceUnidad"     value="" />
              <input type="hidden" name="azucarGramos"  value="" />
              <input type="hidden" name="pvp"           value="" />
              <input type="hidden" name="volumen"       value="" />
              <input type="hidden" name="tipoVehiculo"  value="NINGUNO" />
            </>
          )}
        </div>
      </FormSection>

    </div>
  )
}
