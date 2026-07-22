import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerSecuencial,
  obtenerSecuencialReal,
  obtenerSecuencialFormateado,
  obtenerCodigoNumerico,
  insertarSecuencial,
  actualizarSecuencial,
  incrementarSecuencial,
  eliminarSecuencial
} from "../../api/secuenciales.api";

import { SecuencialAPI } from "../../types/secuencial";

export const useSecuenciales = () => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<SecuencialAPI>(
    `${API_URL}/api/v1/secuenciales`
  );

  const secuenciales: SecuencialAPI[] = data ?? [];

  // ==========================================
  // OBTENER UNO
  // ==========================================

  const getSecuencial = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerSecuencial(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el secuencial.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo secuencial.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // SECUENCIAL REAL
  // ==========================================

  const getSecuencialReal = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerSecuencialReal(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el secuencial real.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo secuencial real.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // SECUENCIAL FORMATEADO
  // ==========================================

  const getSecuencialFormateado = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerSecuencialFormateado(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el secuencial.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo secuencial.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CODIGO NUMERICO
  // ==========================================

  const getCodigoNumerico = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerCodigoNumerico(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el código.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo código.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CREAR
  // ==========================================

  const crearSecuencial = useCallback(async (data: SecuencialAPI) => {

    try {
      info("Creando secuencial...");

      const res: any = await insertarSecuencial(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear el secuencial.");
        return res;
      }

      success(res?.mensaje || "Secuencial creado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando secuencial.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarSecuencial = useCallback(async (data: SecuencialAPI) => {

    try {
      info("Actualizando secuencial...");

      const res: any = await actualizarSecuencial(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar el secuencial.");
        return res;
      }

      success(res?.mensaje || "Secuencial actualizado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando secuencial.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // INCREMENTAR
  // ==========================================

  const aumentarSecuencial = useCallback(async (tipo: string) => {

    try {
      const res: any = await incrementarSecuencial(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo incrementar el secuencial.");
      }

      await refetch();

      return res;

    } catch (err: any) {

      showError(err?.message || "Error incrementando secuencial.");
      throw err;

    }

  }, [showError, refetch]);

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarSecuencial = useCallback(
    async (tipo: string, usuario: string, ip: string) => {

      try {
        info("Eliminando secuencial...");

        const res: any = await eliminarSecuencial(tipo, usuario, ip);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar el secuencial.");
          return res;
        }

        success(res?.mensaje || "Secuencial eliminado correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando secuencial.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  return {

    secuenciales,
    loading,
    error,
    refetch,

    getSecuencial,
    getSecuencialReal,
    getSecuencialFormateado,
    getCodigoNumerico,

    crearSecuencial,
    editarSecuencial,
    aumentarSecuencial,
    borrarSecuencial

  };

};
