import React, { useMemo } from "react";
import {
  InputSelectBuscador,
  InputSelectOption,
} from "./inputSelectBuscador";
import { FacturaOption } from "../../procesos/procesosNotaCredito";

type Props = {
  value: string;
  onChange: (numeroFactura: string | "") => void;
  facturas: FacturaOption[];
  loading?: boolean;
};

export const InputSelectFactura = ({
  value,
  onChange,
  facturas,
  loading = false,
}: Props) => {
  const options = useMemo<InputSelectOption<string>[]>(() => {
    return facturas.map((f) => ({
      value: f.numeroFactura,
      title: f.numeroFactura,
      subtitle: f.cliente
        ? `${f.cliente}${f.fecha ? ` • ${f.fecha}` : ""}`
        : f.fecha || "",
      keywords: [f.numeroFactura, f.cliente || "", f.fecha || ""],
    }));
  }, [facturas]);

  return (
    <InputSelectBuscador<string>
      value={value}
      onChange={onChange}
      options={options}
      disabled={loading}
      placeholder="Ingrese número de factura..."
      emptyMessage={
        loading ? "Cargando facturas..." : "No se encontraron facturas."
      }
    />
  );
};