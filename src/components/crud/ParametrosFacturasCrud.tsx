import { useState } from "react";

import { CrudPage } from "./CrudPage";

import { ParametrosFacturaForm } from "../forms/ParametrosFacturaForm";
import { useParametrosFacturas } from "../../modulos/Configuracion/useParametros";
import { ParametrosFacturaAPI } from "../../types/parametrosFactura";

export const ParametrosFacturasCrud = () => {

  const {
    parametrosFacturas,
    loading,
    refetch,
    crearParametrosFactura,
    editarParametrosFactura,
    borrarParametrosFactura
  } = useParametrosFacturas();

  const [aplicaContribuyenteEspecial, setAplicaContribuyenteEspecial] = useState(false);
  const [valorContribuyenteEspecial, setValorContribuyenteEspecial] = useState("");

  const columns = [
    { key: "nombre", label: "Nombre", variant: "cliente" },
    { key: "ambiente", label: "Ambiente" },
    { key: "tipoEmision", label: "Tipo Emision" },
    { key: "agenteRetencion", label: "Agente Retencion" },
    { key: "contribuyenteRimpe", label: "RIMPE" },
    { key: "codDoc", label: "Cod Doc" },
    { key: "estab", label: "Establecimiento" },
    { key: "puntoEmision", label: "Punto Emision" },
    { key: "numeroDigitos", label: "N Digitos" },
    { key: "contribuyenteEspecial", label: "Contribuyente Especial" },
    { key: "obligadoContabilidad", label: "Obligado Contabilidad" },
    { key: "tipoIdentComprador", label: "Tipo Ident Comprador" },
    { key: "moneda", label: "Moneda" },
    { key: "codigoImpuesto", label: "Codigo Impuesto" },
    { key: "codigoPorcentaje", label: "Codigo Porcentaje" }
  ] as any;

  const buildPayload = (
    form: HTMLFormElement,
    editing: ParametrosFacturaAPI | null
  ) => {
    const fd = new FormData(form);

    return {
      nombre: editing?.nombre ?? String(fd.get("nombre")),
      ambiente: String(fd.get("ambiente")),
      tipoEmision: "1",
      agenteRetencion: String(fd.get("agenteRetencion")),
      contribuyenteRimpe: String(fd.get("contribuyenteRimpe") ?? ""),
      codDoc: "01",
      estab: String(fd.get("estab")),
      puntoEmision: String(fd.get("puntoEmision")),
      numeroDigitos: String(fd.get("numeroDigitos")),
      contribuyenteEspecial:
        String(fd.get("aplicaContribuyenteEspecial")) === "SI"
          ? String(fd.get("contribuyenteEspecialValor") ?? "").trim()
          : "",
      obligadoContabilidad: String(fd.get("obligadoContabilidad")),
      tipoIdentComprador: String(fd.get("tipoIdentComprador")),
      moneda: String(fd.get("moneda")),
      codigoImpuesto: "2",
      codigoPorcentaje: String(fd.get("codigoPorcentaje")),
      smtpServer: String(fd.get("smtpServer")),
      smtpPort: String(fd.get("smtpPort")),
      smtpUser: String(fd.get("smtpUser")),
      smtpPass: String(fd.get("smtpPass")),
      fechaActualizacion: new Date().toISOString(),
      usuario: "ADMIN",
      ip: "0.0.0.0"
    };
  };

  const handleDelete = async (nombre: string) => {
    await borrarParametrosFactura(
      nombre,
      "ADMIN",
      "0.0.0.0"
    );
  };

  return (
    <CrudPage<ParametrosFacturaAPI>
      title="Parametros Facturacion"
      description="Configuracion de parametros de facturacion electronica"
      data={parametrosFacturas}
      loading={loading}
      columns={columns}
      keyField="nombre"
      refreshData={refetch}
      createItem={crearParametrosFactura}
      updateItem={editarParametrosFactura}
      deleteItem={handleDelete}
      renderForm={(editingItem) => (
        <ParametrosFacturaForm
          key={editingItem?.nombre ?? "nuevo"}
          p={editingItem}
          aplicaContribuyenteEspecial={aplicaContribuyenteEspecial}
          setAplicaContribuyenteEspecial={setAplicaContribuyenteEspecial}
          valorContribuyenteEspecial={valorContribuyenteEspecial}
          setValorContribuyenteEspecial={setValorContribuyenteEspecial}
        />
      )}
      buildPayload={buildPayload}
      hideAdd
      hideSearch
      hideDelete
    />
  );
};
