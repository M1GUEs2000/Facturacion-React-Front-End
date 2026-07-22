import { useCallback, useMemo, useState } from "react";
import { useCrearBase } from "./useCrearBase";
import type { EmpresaGeneral, EmpresaUI } from "./loginTypes";

export const useAdminEmpresas = () => {
  const { obtenerEmpresas, crearEmpresa, editarEmpresa, eliminarEmpresa, eliminarEmpresaCompleta, crearCarpetas } = useCrearBase();

  const [empresas, setEmpresas] = useState<EmpresaGeneral[]>([]);
  const [loadingEmpresas, setLoadingEmpresas] = useState(false);
  const [modalEmpresaCreadaOpen, setModalEmpresaCreadaOpen] = useState(false);
  const [empresaRecienCreada, setEmpresaRecienCreada] = useState<EmpresaGeneral | null>(null);

  const empresasUI: EmpresaUI[] = useMemo(() => {
    return (empresas ?? []).map((e) => ({
      nombreEmpresa: e.nombreEmpresa ?? "",
      codigoEmpresa: e.codigoEmpresa ?? "",
      provider: e.provider ?? "",
      serverName: e.serverName ?? "",
      databaseName: e.databaseName ?? "",
      dbUser: e.dbUser ?? "",
      dbPassword: e.dbPassword ?? "",
      trustServerCertificate: e.trustServerCertificate ? "Sí" : "No",
      activa: e.activa ? "Activa" : "Inactiva",
    }));
  }, [empresas]);

  const cargarEmpresas = useCallback(async () => {
    try {
      setLoadingEmpresas(true);
      const res: any = await obtenerEmpresas();
      if (!res?.exito) return;
      const data = res?.modelo ?? res?.data ?? res?.empresas ?? res?.resultado ?? [];
      setEmpresas(Array.isArray(data) ? data : []);
    } finally {
      setLoadingEmpresas(false);
    }
  }, [obtenerEmpresas]);

  const handleCrearEmpresa = useCallback(async (data: EmpresaGeneral) => {
    const res: any = await crearEmpresa(data);
    if (!res?.exito) return res;
    await crearCarpetas(data.nombreEmpresa);
    setEmpresaRecienCreada(data);
    setModalEmpresaCreadaOpen(true);
    await cargarEmpresas();
    return res;
  }, [crearEmpresa, crearCarpetas, cargarEmpresas]);

  const handleEditarEmpresa = useCallback(async (data: EmpresaGeneral) => {
    const res: any = await editarEmpresa(data);
    if (!res?.exito) return res;
    await cargarEmpresas();
    return res;
  }, [editarEmpresa, cargarEmpresas]);

  const handleEliminarEmpresa = useCallback(async (data: { nombreEmpresa: string }) => {
    const res: any = await eliminarEmpresa(data.nombreEmpresa);
    if (!res?.exito) return res;
    await cargarEmpresas();
    return res;
  }, [eliminarEmpresa, cargarEmpresas]);

  const handleEliminarEmpresaCompleta = useCallback(async (nombreEmpresa: string) => {
    const res: any = await eliminarEmpresaCompleta(nombreEmpresa);
    if (!res?.exito) return res;
    await cargarEmpresas();
    return res;
  }, [eliminarEmpresaCompleta, cargarEmpresas]);

  const convertirRowAEmpresaGeneral = useCallback((row: EmpresaUI): EmpresaGeneral => {
    return {
      nombreEmpresa: row.nombreEmpresa ?? "",
      codigoEmpresa: row.codigoEmpresa ?? "",
      provider: row.provider ?? "",
      serverName: row.serverName ?? "",
      databaseName: row.databaseName ?? "",
      dbUser: row.dbUser ?? "",
      dbPassword: (empresas ?? []).find(e => e.nombreEmpresa === row.nombreEmpresa)?.dbPassword ?? "",
      trustServerCertificate: (row.trustServerCertificate ?? "").trim() === "Sí",
      activa: (row.activa ?? "").trim() === "Activa",
    };
  }, [empresas]);

  return {
    empresas,
    empresasUI,
    loadingEmpresas,
    modalEmpresaCreadaOpen,
    setModalEmpresaCreadaOpen,
    empresaRecienCreada,
    cargarEmpresas,
    handleCrearEmpresa,
    handleEditarEmpresa,
    handleEliminarEmpresa,
    handleEliminarEmpresaCompleta,
    convertirRowAEmpresaGeneral,
  };
};
