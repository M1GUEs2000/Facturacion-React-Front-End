import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerParametrosFactura,
  esProduccionParametrosFactura,
  cambiarAProduccionParametrosFactura,
  insertarParametrosFactura,
  actualizarParametrosFactura,
  eliminarParametrosFactura
} from "../../api/parametros.api";

import { ParametrosFacturaAPI } from "../../types/parametrosFactura";

export const useParametrosFacturas = () => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<ParametrosFacturaAPI>(
    `${API_URL}/api/v1/parametrosfacturas`
  );

  const parametrosFacturas: ParametrosFacturaAPI[] = data ?? [];

  const getParametrosFactura = useCallback(async (nombre: string) => {

    try {

      const res: any = await obtenerParametrosFactura(nombre);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los parametros.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo los parametros.");
      throw err;

    }

  }, [showError]);

  const esProduccion = useCallback(async (nombre: string) => {

    try {

      const res: any = await esProduccionParametrosFactura(nombre);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo validar el ambiente.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error validando ambiente.");
      throw err;

    }

  }, [showError]);

  const cambiarAProduccion = useCallback(async (nombre: string) => {

    try {
      info("Cambiando a produccion...");

      const res: any = await cambiarAProduccionParametrosFactura(nombre);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo cambiar a produccion.");
        return res;
      }

      success(res?.mensaje || "Parametros cambiados a produccion.");

      await refetch();

      return res;

    } catch (err: any) {

      showError(err?.message || "Error cambiando a produccion.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  const crearParametrosFactura = useCallback(async (data: ParametrosFacturaAPI) => {

    try {
      info("Creando parametros...");

      const res: any = await insertarParametrosFactura(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron crear los parametros.");
        return res;
      }

      success(res?.mensaje || "Parametros creados correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando parametros.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  const editarParametrosFactura = useCallback(async (data: ParametrosFacturaAPI) => {

    try {
      info("Actualizando parametros...");

      const res: any = await actualizarParametrosFactura(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron actualizar los parametros.");
        return res;
      }

      success(res?.mensaje || "Parametros actualizados correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando parametros.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  const borrarParametrosFactura = useCallback(
    async (nombre: string, usuario: string, ip: string) => {

      try {
        info("Eliminando parametros...");

        const res: any = await eliminarParametrosFactura(nombre, usuario, ip);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron eliminar los parametros.");
          return res;
        }

        success(res?.mensaje || "Parametros eliminados correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando parametros.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  return {

    parametrosFacturas,
    loading,
    error,
    refetch,

    getParametrosFactura,
    esProduccion,
    cambiarAProduccion,

    crearParametrosFactura,
    editarParametrosFactura,
    borrarParametrosFactura

  };

};
