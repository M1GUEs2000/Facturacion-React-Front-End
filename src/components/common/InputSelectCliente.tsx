import React, { useMemo } from "react"
import { InputSelectFiltro, OpcionFiltro } from "./InputSelectFiltro"
import { useClientes } from "../../modulos/Clientes/useClientes"

type Props = {
  value: string
  onChange: (cedula: string) => void
  onClienteNoEncontrado?: (cedula: string) => void
}

export const InputSelectCliente = ({
  value,
  onChange,
  onClienteNoEncontrado
}: Props) => {
  const { clientes = [] } = useClientes()

  const opciones: OpcionFiltro[] = useMemo(
    () =>
      clientes.map((c) => ({
        valor: c.cedula,
        titulo: c.cedula,
        subtitulo: c.nombre
      })),
    [clientes]
  )

  const handleBlurQuery = (query: string) => {
    if (!query) return

    const q = query.toLowerCase()

    const clienteExacto = clientes.find(
      (c) =>
        c.cedula === query ||
        c.nombre.trim().toLowerCase() === q
    )

    if (clienteExacto) {
      onChange(clienteExacto.cedula)
    } else {
      onClienteNoEncontrado?.(query)
    }
  }

  return (
    <InputSelectFiltro
      value={value}
      onChange={onChange}
      opciones={opciones}
      placeholder="Buscar cliente..."
      onBlurQuery={onClienteNoEncontrado ? handleBlurQuery : undefined}
    />
  )
}
