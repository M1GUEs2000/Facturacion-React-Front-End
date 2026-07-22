import { CrudPage } from "./CrudPage";

import { SecuencialForm } from "../forms/SecuencialForm";
import { useSecuenciales } from "../../modulos/Configuracion/useSecuenciales";
import { SecuencialAPI } from "../../types/secuencial";

export const SecuencialesCrud = () => {

  const catalogoComprobantes = {
    "01": "FACTURA",
    "04": "NOTA DE CRÉDITO",
    "07": "RETENCIÓN"
  };

  const labelComprobante = (tipo?: string) => {
    if (!tipo) return "";
    return catalogoComprobantes[tipo as keyof typeof catalogoComprobantes] ?? tipo;
  };

  const {
    secuenciales,
    loading,
    refetch,
    crearSecuencial,
    editarSecuencial,
    borrarSecuencial
  } = useSecuenciales();

  const columns = [
    {
      key: "tipoComprobante",
      label: "Tipo Comprobante",
      variant: "cliente",
      render: (row: any) => labelComprobante(row.tipoComprobante)
    },
    { key: "secuencial", label: "Secuencial" },
    { key: "codigoNumerico", label: "Codigo Numerico" },
    { key: "fechaActualizacion", label: "Fecha Actualizacion" }
  ] as any;

  const buildPayload = (
    form: HTMLFormElement,
    editing: SecuencialAPI | null
  ) => {
    const fd = new FormData(form);

    return {
      tipoComprobante: editing?.tipoComprobante ?? String(fd.get("tipoComprobante")),
      secuencial: Number(fd.get("secuencial")),
      codigoNumerico: String(fd.get("codigoNumerico")),
      fechaActualizacion: new Date().toISOString(),
      usuario: "ADMIN",
      ip: "0.0.0.0"
    };
  };

  const handleDelete = async (tipo: string) => {
    await borrarSecuencial(
      tipo,
      "ADMIN",
      "0.0.0.0"
    );
  };

  return (
    <CrudPage<SecuencialAPI>
      title="Secuenciales"
      description="Administracion de secuenciales de comprobantes"
      data={secuenciales}
      loading={loading}
      columns={columns}
      keyField="tipoComprobante"
      refreshData={refetch}
      createItem={crearSecuencial}
      updateItem={editarSecuencial}
      deleteItem={handleDelete}
      renderForm={(editingItem) => (
        <SecuencialForm
          secuencial={editingItem}
          catalogoComprobantes={catalogoComprobantes}
          labelComprobante={labelComprobante}
        />
      )}
      buildPayload={buildPayload}
      hideAdd
      hideDelete
      searchTransform={(item, field) =>
        field === "tipoComprobante"
          ? labelComprobante(item.tipoComprobante)
          : String(item[field as keyof SecuencialAPI] ?? "")
      }
    />
  );
};
