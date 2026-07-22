import { useCallback, useEffect, useState } from "react";
import { useNotification } from "../../components/notifications/useNotification";
import {
  obtenerEmpresasEnTenant,
  insertarEmpresaEnTenant,
  actualizarEmpresaEnTenant,
  crearCarpetasEmpresa,
  subirArchivoEmpresa,
} from "../../api/crear_base.api";
import type { EmpresaAPI } from "../../types/empresa";
import type { EmpresaGeneral } from "./loginTypes";

export const useConfigurarEmpresa = () => {
  const { success: notifySuccess, error: notifyError } = useNotification();

  const [modalGenerarScriptOpen, setModalGenerarScriptOpen] = useState(false);
  const [empresaSeleccionada, setEmpresaSeleccionada] = useState<EmpresaGeneral | null>(null);
  const [generandoScript, setGenerandoScript] = useState(false);

  const [empresaTenant, setEmpresaTenant] = useState<Partial<EmpresaAPI> | null>(null);
  const [loadingEmpresaTenant, setLoadingEmpresaTenant] = useState(false);
  const [guardandoEmpresa, setGuardandoEmpresa] = useState(false);
  const [empresaTenantExiste, setEmpresaTenantExiste] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [scriptGenerado, setScriptGenerado] = useState(false);

  const [archivoP12, setArchivoP12] = useState<File | null>(null);
  const [archivoLogo, setArchivoLogo] = useState<File | null>(null);

  const abrirConfigurarEmpresa = useCallback((empresa: EmpresaGeneral) => {
    setEmpresaSeleccionada(empresa);
    setScriptGenerado(false);
    setModalGenerarScriptOpen(true);
  }, []);

  // Cargar datos tenant al abrir el modal
  useEffect(() => {
    if (!modalGenerarScriptOpen || !empresaSeleccionada) return;

    setArchivoP12(null);
    setArchivoLogo(null);

    const cargar = async () => {
      setLoadingEmpresaTenant(true);
      setEmpresaTenant(null);
      setEmpresaTenantExiste(false);

      try {
        const res: any = await obtenerEmpresasEnTenant(empresaSeleccionada.nombreEmpresa);
        const lista = res?.modelo ?? res?.data ?? res?.resultado ?? [];

        if (res?.exito && Array.isArray(lista) && lista.length > 0) {
          setEmpresaTenant(lista[0]);
          setEmpresaTenantExiste(true);
          setScriptGenerado(true);
        } else {
          setEmpresaTenant({ nombre: empresaSeleccionada.nombreEmpresa });
          setEmpresaTenantExiste(false);
        }
      } catch {
        setEmpresaTenant({ nombre: empresaSeleccionada.nombreEmpresa });
        setEmpresaTenantExiste(false);
      } finally {
        setLoadingEmpresaTenant(false);
        setFormKey((k) => k + 1);
      }
    };

    cargar();
  }, [modalGenerarScriptOpen, empresaSeleccionada]);

  const handleGenerarScript = useCallback(async (ejecutarCrearBase: (data: any) => Promise<any>) => {
    if (!empresaSeleccionada) return;

    try {
      setGenerandoScript(true);
      const res: any = await ejecutarCrearBase({
        serverName: empresaSeleccionada.serverName,
        databaseName: empresaSeleccionada.databaseName,
        dbUser: empresaSeleccionada.dbUser,
        dbPassword: empresaSeleccionada.dbPassword,
        trustServerCertificate: empresaSeleccionada.trustServerCertificate,
        nombreEmpresa: empresaSeleccionada.nombreEmpresa,
      });
      if (res?.exito) setScriptGenerado(true);
    } finally {
      setGenerandoScript(false);
    }
  }, [empresaSeleccionada]);

  const handleGuardarEmpresaTenant = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!empresaSeleccionada) return;

    const fd = new FormData(e.currentTarget);

    let p12Nombre = String(fd.get("ubicacionArchivoP12_actual") ?? "");
    let logoNombre = String(fd.get("imagen_actual") ?? "");

    if (archivoP12) {
      const res: any = await subirArchivoEmpresa(empresaSeleccionada.nombreEmpresa, "p12", archivoP12);
      if (res?.exito) p12Nombre = res?.modelo ?? res?.data ?? archivoP12.name;
    }
    if (archivoLogo) {
      const res: any = await subirArchivoEmpresa(empresaSeleccionada.nombreEmpresa, "logo", archivoLogo);
      if (res?.exito) logoNombre = res?.modelo ?? res?.data ?? archivoLogo.name;
    }

    const data: EmpresaAPI = {
      nombre: empresaSeleccionada.nombreEmpresa,
      usuarioLogin: String(fd.get("usuarioLogin") ?? ""),
      ruc: String(fd.get("ruc") ?? ""),
      direccion: String(fd.get("direccion") ?? ""),
      telefono: String(fd.get("telefono") ?? ""),
      propietario: String(fd.get("propietario") ?? ""),
      email: String(fd.get("email") ?? ""),
      facturacion: String(fd.get("facturacion") ?? "SI"),
      impresion: String(fd.get("impresion") ?? "SI"),
      claveIngreso: String(fd.get("claveIngreso") ?? ""),
      claveTotales: String(fd.get("claveTotales") ?? ""),
      claveEliminar: String(fd.get("claveEliminar") ?? ""),
      claveConsulta: String(fd.get("claveConsulta") ?? ""),
      claveTabla: String(fd.get("claveTabla") ?? ""),
      ubicacionArchivoP12: p12Nombre,
      contrasena: String(fd.get("contrasena") ?? ""),
      imagen: logoNombre,
      estadoRuc: String(fd.get("estadoRuc") ?? "ACTIVO"),
      usuario: "ADMIN",
      ip: "0.0.0.0",
    };

    try {
      setGuardandoEmpresa(true);
      const fn = empresaTenantExiste ? actualizarEmpresaEnTenant : insertarEmpresaEnTenant;
      const res: any = await fn(data, empresaSeleccionada.nombreEmpresa);

      if (!res?.exito) {
        notifyError(res?.mensaje || "No se pudo guardar los datos de la empresa.");
        return;
      }

      notifySuccess(res?.mensaje || "Datos de empresa guardados correctamente.");
      setEmpresaTenant(data);
      setEmpresaTenantExiste(true);
    } catch (err: any) {
      notifyError(err?.message || "Error guardando los datos de la empresa.");
    } finally {
      setGuardandoEmpresa(false);
    }
  }, [empresaSeleccionada, archivoP12, archivoLogo, empresaTenantExiste, notifySuccess, notifyError]);

  return {
    modalGenerarScriptOpen,
    setModalGenerarScriptOpen,
    empresaSeleccionada,
    generandoScript,
    scriptGenerado,
    empresaTenant,
    loadingEmpresaTenant,
    guardandoEmpresa,
    empresaTenantExiste,
    formKey,
    archivoP12,
    setArchivoP12,
    archivoLogo,
    setArchivoLogo,
    abrirConfigurarEmpresa,
    handleGenerarScript,
    handleGuardarEmpresaTenant,
  };
};
