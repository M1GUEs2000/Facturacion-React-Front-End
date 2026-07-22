import { useState } from "react";

import { CrudPage } from "./CrudPage";

import { EmpresasForm } from "../forms/EmpresasForm";
import { useEmpresas } from "../../modulos/Configuracion/useEmpresa";
import { EmpresaAPI } from "../../types/empresa";
import { subirArchivoEmpresa } from "../../api/crear_base.api";

export const EmpresasCrud = () => {

  const {
    empresas,
    loading,
    refetch,
    crearEmpresa,
    editarEmpresa,
    borrarEmpresa
  } = useEmpresas();

  const [p12Subido, setP12Subido] = useState("");
  const [logoSubido, setLogoSubido] = useState("");

  const handleSubirP12 = async (file: File, nombreEmpresa: string) => {
    const res: any = await subirArchivoEmpresa(nombreEmpresa, "p12", file);
    if (res?.exito) setP12Subido(res?.modelo ?? res?.data ?? file.name);
  };

  const handleSubirLogo = async (file: File, nombreEmpresa: string) => {
    const res: any = await subirArchivoEmpresa(nombreEmpresa, "logo", file);
    if (res?.exito) setLogoSubido(res?.modelo ?? res?.data ?? file.name);
  };

  const columns = [
    { key: "nombre", label: "Nombre", variant: "cliente" },
    { key: "usuarioLogin", label: "Usuario" },
    { key: "ruc", label: "RUC" },
    { key: "direccion", label: "Direccion" },
    { key: "telefono", label: "Telefono" },
    { key: "propietario", label: "Propietario" },
    { key: "email", label: "Email" },
    { key: "facturacion", label: "Facturacion" },
    { key: "impresion", label: "Impresion" },
    { key: "estadoRuc", label: "Estado RUC" },
    { key: "claveIngreso", label: "Clave Ingreso" },
    { key: "claveTotales", label: "Clave Totales" },
    { key: "claveEliminar", label: "Clave Eliminar" },
    { key: "claveConsulta", label: "Clave Consulta" },
    { key: "claveTabla", label: "Clave Tabla" }
  ] as any;

  const buildPayload = (
    form: HTMLFormElement,
    editing: EmpresaAPI | null
  ) => {
    const fd = new FormData(form);
    const uploadedP12 = p12Subido;
    const uploadedLogo = logoSubido;
    setP12Subido("");
    setLogoSubido("");

    return {
      nombre: editing?.nombre ?? String(fd.get("nombre")),
      direccion: String(fd.get("direccion")),
      usuarioLogin: String(fd.get("usuarioLogin")),
      claveIngreso: String(fd.get("claveIngreso")),
      claveTotales: String(fd.get("claveTotales")),
      claveEliminar: String(fd.get("claveEliminar")),
      claveConsulta: String(fd.get("claveConsulta")),
      claveTabla: String(fd.get("claveTabla")),
      facturacion: String(fd.get("facturacion")),
      impresion: String(fd.get("impresion")),
      telefono: String(fd.get("telefono")),
      propietario: String(fd.get("propietario")),
      email: String(fd.get("email")),
      ubicacionArchivoP12: uploadedP12 || String(fd.get("ubicacionArchivoP12_actual")),
      contrasena: String(fd.get("contrasena")),
      imagen: uploadedLogo || String(fd.get("imagen_actual")),
      estadoRuc: String(fd.get("estadoRuc")),
      ruc: String(fd.get("ruc")),
      usuario: "ADMIN",
      ip: "0.0.0.0"
    };
  };

  const handleDelete = async (nombre: string) => {
    await borrarEmpresa(
      nombre,
      "ADMIN",
      "0.0.0.0"
    );
  };

  return (
    <CrudPage<EmpresaAPI>
      title="Empresas"
      description="Administracion de empresas"
      data={empresas}
      loading={loading}
      columns={columns}
      keyField="nombre"
      refreshData={refetch}
      createItem={crearEmpresa}
      updateItem={editarEmpresa}
      deleteItem={handleDelete}
      renderForm={(empresa) => (
        <EmpresasForm
          empresa={empresa}
          p12Subido={p12Subido}
          logoSubido={logoSubido}
          handleSubirP12={handleSubirP12}
          handleSubirLogo={handleSubirLogo}
        />
      )}
      buildPayload={buildPayload}
      hideAdd
      hideSearch
      hideDelete
    />
  );
};
