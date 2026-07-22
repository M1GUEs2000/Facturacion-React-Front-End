import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerPendiente,
  obtenerPendientePorNumeroYTipo,
  insertarPendiente,
  actualizarEstadoPendiente,
  eliminarPendiente,
  obtenerEstadoPendiente,
  obtenerEstadoAutorizacionPendiente,
  obtenerEstadoCorreoPendiente,
  obtenerAccionPendiente
} from "../../api/pendientes.api";

import { PendienteAPI } from "../../types/pendiente";

export const usePendientes = () => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<PendienteAPI>(
    `${API_URL}/api/v1/pendientes`
  );

  const pendientes: PendienteAPI[] = data ?? [];

  // ==========================================
  // OBTENER UNO
  // ==========================================

  const getPendiente = useCallback(async (numeroDocumento: string) => {

    try {

      const res: any = await obtenerPendiente(numeroDocumento);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el pendiente.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo pendiente.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // OBTENER POR NUMERO Y TIPO
  // ==========================================

  const getPendientePorNumeroYTipo = useCallback(
    async (numeroDocumento: string, tipo: string) => {

      try {

        const res: any = await obtenerPendientePorNumeroYTipo(
          numeroDocumento,
          tipo
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo obtener el pendiente.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error obteniendo pendiente.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CREAR
  // ==========================================

  const crearPendiente = useCallback(async (data: PendienteAPI) => {

    try {

      info("Creando pendiente...");

      const res: any = await insertarPendiente(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear el pendiente.");
        return res;
      }

      success(res?.mensaje || "Pendiente creado correctamente.");

      await refetch();

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando pendiente.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // ACTUALIZAR ESTADO
  // ==========================================

  const cambiarEstadoPendiente = useCallback(
    async (
      numeroDocumento: string,
      estado: string,
      tipo: string,
      usuario: string,
      ip: string
    ) => {

      try {

        info("Actualizando estado del pendiente...");

        const res: any = await actualizarEstadoPendiente(
          numeroDocumento,
          estado,
          tipo,
          usuario,
          ip
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo actualizar el estado.");
          return res;
        }

        success(res?.mensaje || "Estado actualizado correctamente.");

        await refetch();

        return res;

      } catch (err: any) {

        showError(err?.message || "Error actualizando estado.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  // ==========================================
  // ELIMINAR
  // ==========================================

  const borrarPendiente = useCallback(
    async (
      numeroDocumento: string,
      tipo: string,
      usuario: string,
      ip: string
    ) => {

      try {

        info("Eliminando pendiente...");

        const res: any = await eliminarPendiente(
          numeroDocumento,
          tipo,
          usuario,
          ip
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar el pendiente.");
          return res;
        }

        success(res?.mensaje || "Pendiente eliminado correctamente.");

        await refetch();

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando pendiente.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  // ==========================================
  // ESTADOS
  // ==========================================

  const getEstadoPendiente = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerEstadoPendiente(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el estado.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo estado.");
      throw err;

    }

  }, [showError]);

  const getEstadoAutorizacion = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerEstadoAutorizacionPendiente(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el estado.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo estado.");
      throw err;

    }

  }, [showError]);

  const getEstadoCorreo = useCallback(async (tipo: string) => {

    try {

      const res: any = await obtenerEstadoCorreoPendiente(tipo);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el estado.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo estado.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // ACCION UI
  // ==========================================

  const getAccionPendiente = useCallback(
    async (numeroDocumento: string, tipo: string) => {

      try {

        const res: any = await obtenerAccionPendiente(
          numeroDocumento,
          tipo
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo obtener la acción.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error obteniendo acción.");
        throw err;

      }

    },
    [showError]
  );

  return {

    pendientes,
    loading,
    error,

    getPendiente,
    getPendientePorNumeroYTipo,

    crearPendiente,
    cambiarEstadoPendiente,
    borrarPendiente,

    getEstadoPendiente,
    getEstadoAutorizacion,
    getEstadoCorreo,

    getAccionPendiente

  };

};