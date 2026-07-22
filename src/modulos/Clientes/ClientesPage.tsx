import { useMemo } from "react";

import { CrudPage } from "../../components/crud/CrudPage";
import { ClienteForm } from "../../components/forms/ClienteForm";
import { useClientes } from "../Clientes/useClientes";
import { LoaderOverlay } from "../../components/common/LoaderOverlay";

import { Cliente, ClienteUI } from "../../types/cliente";

export const ClientesPage = () => {

  const {
    clientes,
    loading,
    refetch,
    crearCliente,
    editarCliente,
    borrarCliente
  } = useClientes();

  const clients: ClienteUI[] = useMemo(() => {
    return (clientes ?? []).map(c => ({
      id: c.cedula,
      name: c.nombre,
      email: c.correo,
      address: c.direccion,
      phone: c.telefono
    }));
  }, [clientes]);

  return (
    <>
    <LoaderOverlay isOpen={loading} mensaje="" />
    <CrudPage<ClienteUI>
      title="Clientes"
      description="Administra la base de datos de tus clientes."
      data={clients}
      loading={loading}
      keyField="id"
      columns={[
        { key: "id", label: "Identificacion" },
        { key: "name", label: "Cliente", variant: "cliente" },
        { key: "email", label: "Correo" },
        { key: "address", label: "Direccion" },
        { key: "phone", label: "Telefono" }
      ]}
      refreshData={refetch}
      createItem={(data) => crearCliente(data)}
      updateItem={(data) => editarCliente(data)}
      deleteItem={(data) => borrarCliente(data.cedula, data.nombre)}
      deleteResolver={(row) => ({
        cedula: row.id,
        nombre: row.name
      })}
      renderForm={(editingClient) => (
        <ClienteForm editingClient={editingClient} />
      )}
      buildPayload={(form) => {
        const formData = new FormData(form);

        const payload: Cliente = {
          cedula: (formData.get("id") as string)?.trim(),
          nombre: (formData.get("name") as string)?.trim(),
          correo: (formData.get("email") as string)?.trim(),
          direccion: (formData.get("address") as string)?.trim(),
          telefono: (formData.get("phone") as string)?.trim()
        };

        return payload;
      }}
    />
    </>
  );
};
