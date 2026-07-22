import { useMemo } from "react";

import { CrudPage } from "../../components/crud/CrudPage";
import { ProveedorForm } from "../../components/forms/ProveedorForm";
import { useProveedores } from "./useProveedores";

import { ProveedorAPI } from "../../types/proveedor";
import { LoaderOverlay } from "../../components/common/LoaderOverlay";

export const ProveedoresPage = () => {

  const {
    proveedores,
    loading,
    refetch,
    crearProveedor,
    editarProveedor,
    borrarProveedor
  } = useProveedores();

  const proveedoresUI: ProveedorAPI[] = useMemo(() => {
    return (proveedores ?? []).map(p => ({
      idProveedor: p.idProveedor,
      tipoIdentificacion: p.tipoIdentificacion,
      identificacion: p.identificacion,
      razonSocial: p.razonSocial,
      correo: p.correo,
      direccion: p.direccion,
      telefono: p.telefono,
      tipoPersona: p.tipoPersona,
      esRimpe: p.esRimpe,
      tipoRimpe: p.tipoRimpe,
      esProfesional: p.esProfesional,
      esArrendador: p.esArrendador,
      estado: p.estado
    }));
  }, [proveedores]);

  return (
    <>
    <LoaderOverlay isOpen={loading} mensaje="" />
    <CrudPage<ProveedorAPI>
      title="Proveedores"
      description="Gestione la base de datos de proveedores."
      data={proveedoresUI}
      loading={loading}
      keyField="identificacion"
      columns={[
        { key: "tipoIdentificacion", label: "Tipo ID" },
        { key: "identificacion", label: "Identificacion" },
        { key: "razonSocial", label: "Proveedor", variant: "cliente" },
        { key: "correo", label: "Correo" },
        { key: "telefono", label: "Telefono" },
        { key: "tipoPersona", label: "Tipo Persona" },
        { key: "esRimpe", label: "RIMPE", align: "center" },
        { key: "tipoRimpe", label: "Tipo RIMPE" },
        { key: "esProfesional", label: "Profesional", align: "center" },
        { key: "esArrendador", label: "Arrendador", align: "center" },
        { key: "estado", label: "Estado", align: "center" }
      ]}
      refreshData={refetch}
      createItem={crearProveedor}
      updateItem={editarProveedor}
      deleteItem={(identificacion) => {
        const proveedor = proveedoresUI.find(
          p => p.identificacion === identificacion
        );

        if (!proveedor?.idProveedor) return;

        return borrarProveedor(proveedor.idProveedor);
      }}
      renderForm={(editingProveedor) => (
        <ProveedorForm editingProveedor={editingProveedor} />
      )}
      buildPayload={(form, editingProveedor) => {
        const formData = new FormData(form);

        const payloadBase = {
          tipoIdentificacion: formData.get("tipoIdentificacion") as string,
          identificacion: formData.get("identificacion") as string,
          razonSocial: formData.get("razonSocial") as string,
          correo: formData.get("correo") as string,
          direccion: formData.get("direccion") as string,
          telefono: formData.get("telefono") as string,
          tipoPersona: formData.get("tipoPersona") as string,
          esRimpe: formData.get("esRimpe") === "on",
          tipoRimpe: formData.get("tipoRimpe") as string,
          esProfesional: formData.get("esProfesional") === "on",
          esArrendador: formData.get("esArrendador") === "on",
          estado: formData.get("estado") as string
        };

        if (editingProveedor) {
          return {
            idProveedor: editingProveedor.idProveedor,
            ...payloadBase
          } as ProveedorAPI;
        }

        return payloadBase as ProveedorAPI;
      }}
    />
    </>
  );
};
