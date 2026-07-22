import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerProveedor,
  obtenerProveedorPorIdentificacion,
  obtenerProveedoresActivos,
  insertarProveedor,
  actualizarProveedor,
  eliminarProveedor
} from "../../api/proveedores.api";

import { ProveedorAPI } from "../../types/proveedor";

export const useProveedores = () => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<ProveedorAPI>(
    `${API_URL}/api/v1/proveedores`
  );

  const proveedores: ProveedorAPI[] = data ?? [];

  // ==========================================
  // OBTENER UNO
  // ==========================================

  const getProveedor = useCallback(async (id: number) => {

    try {

      const res: any = await obtenerProveedor(id);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el proveedor.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo proveedor.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // OBTENER POR IDENTIFICACION
  // ==========================================

  const getProveedorPorIdentificacion = useCallback(
    async (identificacion: string) => {

      try {

        const res: any = await obtenerProveedorPorIdentificacion(
          identificacion
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo obtener el proveedor.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error obteniendo proveedor.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // OBTENER ACTIVOS
  // ==========================================

  const getProveedoresActivos = useCallback(async () => {

    try {

      const res: any = await obtenerProveedoresActivos();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los proveedores.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo proveedores.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CREAR
  // ==========================================

  const crearProveedor = useCallback(async (data: ProveedorAPI) => {

    try {
      info("Creando proveedor...");

      const res: any = await insertarProveedor(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear el proveedor.");
        return res;
      }

      success(res?.mensaje || "Proveedor creado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando proveedor.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarProveedor = useCallback(async (data: ProveedorAPI) => {

    try {
      info("Actualizando proveedor...");

      const res: any = await actualizarProveedor(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar el proveedor.");
        return res;
      }

      success(res?.mensaje || "Proveedor actualizado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando proveedor.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarProveedor = useCallback(async (id: number) => {

    try {
      info("Eliminando proveedor...");

      const res: any = await eliminarProveedor(id);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo eliminar el proveedor.");
        return res;
      }

      success(res?.mensaje || "Proveedor eliminado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error eliminando proveedor.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  return {

    proveedores,
    loading,
    error,
    refetch,

    getProveedor,
    getProveedorPorIdentificacion,
    getProveedoresActivos,

    crearProveedor,
    editarProveedor,
    borrarProveedor

  };

};
