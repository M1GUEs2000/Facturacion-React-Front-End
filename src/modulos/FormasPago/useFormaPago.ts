import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerFormaPago,
  obtenerTotalesFormaPago,
  insertarFormaPago,
  actualizarFormaPago,
  eliminarFormaPago
} from "../../api/formas_pago.api";

import { FormaPago, FormaPagoAPI } from "../../types/formaPago";

export const useFormasPago = (filtro: string = "") => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<FormaPago>(
    `${API_URL}/api/v1/formapago?filtro=${filtro}`
  );

  const formasPago: FormaPago[] = data ?? [];

  // ==========================================
  // OBTENER UNA FORMA DE PAGO
  // ==========================================

  const getFormaPago = useCallback(async (formas: string) => {

    try {

  const res: any = await obtenerFormaPago(formas);
      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener la forma de pago.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo la forma de pago.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // TOTALES
  // ==========================================

  const getTotales = useCallback(async (fecha: string) => {

    try {

      const res: any = await obtenerTotalesFormaPago(fecha);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los totales.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo los totales.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CREAR
  // ==========================================

  const crearFormaPago = useCallback(async (data: FormaPagoAPI) => {

    try {
      info("Creando forma de pago...");

      const res: any = await insertarFormaPago(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear la forma de pago.");
        return res;
      }

      success(res?.mensaje || "Forma de pago creada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando la forma de pago.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarFormaPago = useCallback(async (data: FormaPagoAPI) => {

    try {
      info("Actualizando forma de pago...");

      const res: any = await actualizarFormaPago(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar la forma de pago.");
        return res;
      }

      success(res?.mensaje || "Forma de pago actualizada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando la forma de pago.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarFormaPago = useCallback(
    async (formas: string, usuario: string, ip: string) => {

      try {
        info("Eliminando forma de pago...");

        const res: any = await eliminarFormaPago(formas, usuario, ip);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar la forma de pago.");
          return res;
        }

        success(res?.mensaje || "Forma de pago eliminada correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando la forma de pago.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  return {

    formasPago,
    loading,
    error,
    refetch,

    getFormaPago,
    getTotales,

    crearFormaPago,
    editarFormaPago,
    borrarFormaPago

  };

};
