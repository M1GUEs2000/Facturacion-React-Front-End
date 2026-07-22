import React, { useMemo } from "react"
import { InputSelectFiltro, OpcionFiltro } from "./InputSelectFiltro"
import { useFormasPago } from "../../modulos/FormasPago/useFormaPago"

type Props = {
  value: string
  onChange: (formas: string) => void
}

export const InputSelectFormaPago = ({ value, onChange }: Props) => {
  const { formasPago = [] } = useFormasPago()

  const opciones: OpcionFiltro[] = useMemo(
    () =>
      formasPago.map((fp) => ({
        valor: fp.formas,
        titulo: fp.formas
      })),
    [formasPago]
  )

  return (
    <InputSelectFiltro
      value={value}
      onChange={onChange}
      opciones={opciones}
      placeholder="Buscar forma de pago..."
    />
  )
}
