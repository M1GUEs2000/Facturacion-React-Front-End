import React, { useMemo } from "react"
import { InputSelectFiltro, OpcionFiltro } from "./InputSelectFiltro"
import { useProductos } from "../../modulos/Productos/useProductos"

type Props = {
  value: string
  onChange: (nombre: string) => void
}

export const InputSelectProducto = ({ value, onChange }: Props) => {
  const { productos = [] } = useProductos()

  const opciones: OpcionFiltro[] = useMemo(
    () =>
      productos.map((p) => ({
        valor: p.nombre,
        titulo: p.nombre,
        subtitulo: p.codigo || undefined
      })),
    [productos]
  )

  return (
    <InputSelectFiltro
      value={value}
      onChange={onChange}
      opciones={opciones}
      placeholder="Buscar producto..."
    />
  )
}
