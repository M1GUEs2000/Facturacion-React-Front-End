import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerEmpresa,
  insertarEmpresa,
  actualizarEmpresa,
  eliminarEmpresa,
  actualizarEstadoRucEmpresa
} from "../../api/empresas.api";

import { EmpresaAPI } from "../../types/empresa";

export const useEmpresas = (nombre: string =localStorage.getItem("empresa")) => {
  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<EmpresaAPI>(
    `${API_URL}/api/v1/empresas?nombre=${nombre}`
  );  

  const empresas: EmpresaAPI[] = data ?? [];

  // ==========================================
  // OBTENER EMPRESA
  // ==========================================

  const getEmpresa = useCallback(async (nombre: string) => {

    try {

      const res: any = await obtenerEmpresa(nombre);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener la empresa.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo la empresa.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CREAR
  // ==========================================

  const crearEmpresa = useCallback(async (data: EmpresaAPI) => {

    try {
      info("Creando empresa...");

      const res: any = await insertarEmpresa(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear la empresa.");
        return res;
      }

      success(res?.mensaje || "Empresa creada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando la empresa.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarEmpresa = useCallback(async (data: EmpresaAPI) => {

    try {
      info("Actualizando empresa...");

      const res: any = await actualizarEmpresa(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar la empresa.");
        return res;
      }

      success(res?.mensaje || "Empresa actualizada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando la empresa.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarEmpresa = useCallback(
    async (nombre: string, usuario: string, ip: string) => {

      try {
        info("Eliminando empresa...");

        const res: any = await eliminarEmpresa(nombre, usuario, ip);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar la empresa.");
          return res;
        }

        success(res?.mensaje || "Empresa eliminada correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando la empresa.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  // ==========================================
  // ACTUALIZAR ESTADO RUC
  // ==========================================

  const actualizarEstadoRuc = useCallback(
    async (
      nombreEmpresa: string,
      nuevoEstado: string,
      usuario: string,
      ip: string
    ) => {

      try {
        info("Actualizando estado del RUC...");

        const res: any = await actualizarEstadoRucEmpresa(
          nombreEmpresa,
          nuevoEstado,
          usuario,
          ip
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo actualizar el estado del RUC.");
          return res;
        }

        success(res?.mensaje || "Estado del RUC actualizado correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error actualizando el estado del RUC.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  return {

    empresas,
    loading,
    error,
    refetch,

    getEmpresa,

    crearEmpresa,
    editarEmpresa,
    borrarEmpresa,

    actualizarEstadoRuc

  };

};
