import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerCliente,
  insertarCliente,
  actualizarCliente,
  eliminarCliente
} from "../../api/clientes.api";

import { ClienteAPI } from "../../types/cliente";

export const useClientes = (filtro: string = "") => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<ClienteAPI>(
    `${API_URL}/api/v1/clientes?filtro=${filtro}`
  );

  const clientes: ClienteAPI[] = data ?? [];

  // ==========================================
  // OBTENER CLIENTE
  // ==========================================

  const getCliente = useCallback(async (cedula: string) => {

    try {

      const res: any = await obtenerCliente(cedula);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el cliente.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo el cliente.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CREAR
  // ==========================================

  const crearCliente = useCallback(async (data: Partial<ClienteAPI>) => {

    try {
      info("Creando cliente...");

      const res: any = await insertarCliente(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear el cliente.");
        return res;
      }

      success(res?.mensaje || "Cliente creado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando el cliente.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarCliente = useCallback(async (data: Partial<ClienteAPI>) => {

    try {
      info("Actualizando cliente...");

      const res: any = await actualizarCliente(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar el cliente.");
        return res;
      }

      success(res?.mensaje || "Cliente actualizado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando el cliente.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarCliente = useCallback(
    async (cedula: string, nombre: string) => {

      try {
        info("Eliminando cliente...");

        const res: any = await eliminarCliente(cedula, nombre);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar el cliente.");
          return res;
        }

        success(res?.mensaje || "Cliente eliminado correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando el cliente.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  return {

    clientes,
    loading,
    error,
    refetch,

    getCliente,

    crearCliente,
    editarCliente,
    borrarCliente

  };

};
