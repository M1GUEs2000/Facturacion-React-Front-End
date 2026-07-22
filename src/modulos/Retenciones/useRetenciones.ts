import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  insertarRetencion,
  actualizarRetencion,
  eliminarRetencion,
  obtenerRetencion,
  listarRetenciones,
  consultarRetencionesAvanzado
} from "../../api/retenciones.api";

import { RetencionAPI } from "../../types/retenciones";

export const useRetenciones = () => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<RetencionAPI>(
    `${API_URL}/api/v1/retencionestabla`
  );

  const retenciones: RetencionAPI[] = data ?? [];

  // ==========================================
  // OBTENER UNA
  // ==========================================

  const getRetencion = useCallback(async (numero: string) => {

    try {

      const res: any = await obtenerRetencion(numero);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener la retención.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo retención.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // LISTAR
  // ==========================================

  const getRetenciones = useCallback(
    async (top: number = 50, filtro: string = "") => {

      try {

        const res: any = await listarRetenciones(top, filtro);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las retenciones.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error obteniendo retenciones.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSULTA AVANZADA
  // ==========================================

  const consultaAvanzada = useCallback(
    async (
      fechaDesde: string,
      fechaHasta: string,
      sujetoRetenido: string,
      numeroRetencion: string,
      numeroFactura: string
    ) => {

      try {

        const res: any = await consultarRetencionesAvanzado(
          fechaDesde,
          fechaHasta,
          sujetoRetenido,
          numeroRetencion,
          numeroFactura
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo realizar la consulta.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error en consulta avanzada.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CREAR
  // ==========================================

  const crearRetencion = useCallback(async (data: RetencionAPI) => {

    try {

      info("Creando retención...");

      const res: any = await insertarRetencion(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear la retención.");
        return res;
      }

      success(res?.mensaje || "Retención creada correctamente.");

      await refetch();

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando retención.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarRetencion = useCallback(
    async (numero: string, data: RetencionAPI) => {

      try {

        info("Actualizando retención...");

        const res: any = await actualizarRetencion(numero, data);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo actualizar la retención.");
          return res;
        }

        success(res?.mensaje || "Retención actualizada correctamente.");

        await refetch();

        return res;

      } catch (err: any) {

        showError(err?.message || "Error actualizando retención.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarRetencion = useCallback(async (numero: string) => {

    try {

      info("Eliminando retención...");

      const res: any = await eliminarRetencion(numero);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo eliminar la retención.");
        return res;
      }

      success(res?.mensaje || "Retención eliminada correctamente.");

      await refetch();

      return res;

    } catch (err: any) {

      showError(err?.message || "Error eliminando retención.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  return {

    retenciones,
    loading,
    error,

    getRetencion,
    getRetenciones,
    consultaAvanzada,

    crearRetencion,
    editarRetencion,
    borrarRetencion

  };

};