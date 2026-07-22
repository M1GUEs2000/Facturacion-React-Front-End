import { useMemo } from "react";

import { CrudPage } from "../../components/crud/CrudPage";
import { FormaPagoForm } from "../../components/forms/FormaPagoForm";
import { useFormasPago } from "./useFormaPago";

import { FormaPago, FormaPagoAPI } from "../../types/formaPago";
import { LoaderOverlay } from "../../components/common/LoaderOverlay";

export const FormasPagoPage = () => {

  const {
    formasPago,
    loading,
    refetch,
    crearFormaPago,
    editarFormaPago,
    borrarFormaPago
  } = useFormasPago();

  const paymentMethods: FormaPago[] = useMemo(() => {
    return (formasPago ?? []).map((f: FormaPago) => ({
      formas: f.formas,
      codigo: f.codigo,
      imagen: f.imagen
    }));
  }, [formasPago]);

  return (
    <>
    <LoaderOverlay isOpen={loading} mensaje="" />
    <CrudPage<FormaPago>
      title="Formas de Pago"
      description="Gestione los metodos de pago autorizados por el SRI."
      data={paymentMethods}
      loading={loading}
      keyField="formas"
      columns={[
        { key: "codigo", label: "Codigo SRI" },
        { key: "formas", label: "Descripcion", variant: "cliente" }
      ]}
      refreshData={refetch}
      createItem={(data) => crearFormaPago(data)}
      updateItem={(data) => editarFormaPago(data)}
      deleteItem={(formas) => borrarFormaPago(formas, "", "")}
      renderForm={(editingMethod) => (
        <FormaPagoForm editingMethod={editingMethod} />
      )}
      buildPayload={(form, editingMethod) => {
        const formData = new FormData(form);

        const payload: FormaPagoAPI = {
          formas: (formData.get("name") as string)?.trim(),
          codigo: (formData.get("code") as string)?.trim(),
          imagen: editingMethod?.imagen || ""
        };

        return payload;
      }}
    />
    </>
  );
};
