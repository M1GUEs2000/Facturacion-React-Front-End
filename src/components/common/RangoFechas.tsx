import React, { useEffect } from "react"

type EstadoOption = {
  value: string
  label: string
}

type Props = {
  fechaInicio: string
  fechaFin: string
  onChange: (inicio: string, fin: string) => void
  estado?: string
  onChangeEstado?: (estado: string) => void
  mostrarEstado?: boolean
  opcionesEstado?: EstadoOption[]
}

const obtenerFechaHoy = () => {
  return new Date().toISOString().split("T")[0]
}

const calcularRango = (dias: number) => {
  const hoy = new Date()
  const inicio = new Date()

  inicio.setDate(hoy.getDate() - dias)

  const fi = inicio.toISOString().split("T")[0]
  const ff = hoy.toISOString().split("T")[0]

  return { fi, ff }
}

export const RangoFechas: React.FC<Props> = ({
  fechaInicio,
  fechaFin,
  onChange,
  estado = "TODOS",
  onChangeEstado,
  mostrarEstado = false,
  opcionesEstado = [
    { value: "TODOS", label: "Todos" },
    { value: "PENDIENTE", label: "Pendiente" },
    { value: "AUTORIZADO", label: "Autorizado" }
  ]
}) => {
  useEffect(() => {
    const hoy = obtenerFechaHoy()

    if (!fechaInicio && !fechaFin) {
      onChange(hoy, hoy)
      return
    }

    if (!fechaInicio && fechaFin) {
      onChange(hoy, fechaFin)
      return
    }

    if (fechaInicio && !fechaFin) {
      onChange(fechaInicio, hoy)
    }
  }, [fechaInicio, fechaFin, onChange])

  const aplicar = (valor: string) => {
    const dias = Number(valor)

    if (dias === -1) {
      onChange("", "")
      return
    }

    if (!valor) return

    const { fi, ff } = calcularRango(dias)
    onChange(fi, ff)
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[140px_minmax(170px,1fr)_minmax(170px,1fr)_140px] gap-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Rango de Fechas
          </label>

          <select
            onChange={(e) => aplicar(e.target.value)}
            className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
          >
            <option value="">Rango</option>
            <option value="7">7 días</option>
            <option value="15">15 días</option>
            <option value="30">1 mes</option>
            <option value="90">3 meses</option>
            <option value="180">6 meses</option>
            <option value="365">1 año</option>
            <option value="-1">Todo</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Fecha Inicio
          </label>

          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => onChange(e.target.value, fechaFin)}
            className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Fecha Fin
          </label>

          <input
            type="date"
            value={fechaFin}
            onChange={(e) => onChange(fechaInicio, e.target.value)}
            className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
          />
        </div>

        {mostrarEstado && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Estado
            </label>

            <select
              value={estado}
              onChange={(e) => onChangeEstado?.(e.target.value)}
              className="w-full rounded-lg border-slate-200 bg-white focus:border-indigo-600 focus:ring-indigo-600 text-sm p-2 outline-none border"
            >
              {opcionesEstado.map((opcion) => (
                <option key={opcion.value} value={opcion.value}>
                  {opcion.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  )
}