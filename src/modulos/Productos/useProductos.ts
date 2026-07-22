import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useFetch } from "../../hooks/useFetch";
import { useNotification } from "../../components/notifications/useNotification";

import {
  obtenerProducto,
  obtenerProductosOrden,
  obtenerEstados,
  insertarProducto,
  actualizarProducto,
  eliminarProducto
} from "../../api/productos.api";

import { ProductoAPI } from "../../types/producto";

export const useProductos = () => {

  const { success, error: showError, info } = useNotification();

  const { data, loading, error, refetch } = useFetch<ProductoAPI>(
    `${API_URL}/api/v1/productos`
  );

  const productos: ProductoAPI[] = data ?? [];

  // ==========================================
  // OBTENER UNO
  // ==========================================

  const getProducto = useCallback(async (nombre: string) => {

    try {

      const res: any = await obtenerProducto(nombre);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el producto.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo producto.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // OBTENER ORDEN
  // ==========================================

  const getProductosOrden = useCallback(async () => {

    try {

      const res: any = await obtenerProductosOrden();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los productos.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo productos.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // OBTENER ESTADOS
  // ==========================================

  const getEstados = useCallback(async () => {

    try {

      const res: any = await obtenerEstados();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los estados.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo estados.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CREAR
  // ==========================================

  const crearProducto = useCallback(async (data: ProductoAPI) => {

    try {
      info("Creando producto...");

      const res: any = await insertarProducto(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear el producto.");
        return res;
      }

      success(res?.mensaje || "Producto creado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando producto.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarProducto = useCallback(async (data: ProductoAPI) => {

    try {
      info("Actualizando producto...");

      const res: any = await actualizarProducto(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar el producto.");
        return res;
      }

      success(res?.mensaje || "Producto actualizado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando producto.");
      throw err;

    }

  }, [info, success, showError, refetch]);

  // ==========================================
  // BORRAR
  // ==========================================

  const borrarProducto = useCallback(
    async (nombre: string, usuario: string, ip: string) => {

      try {
        info("Eliminando producto...");

        const res: any = await eliminarProducto(
          nombre,
          usuario,
          ip
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar el producto.");
          return res;
        }

        success(res?.mensaje || "Producto eliminado correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando producto.");
        throw err;

      }

    },
    [info, success, showError, refetch]
  );

  return {

    productos,
    loading,
    error,
    refetch,

    getProducto,
    getProductosOrden,
    getEstados,

    crearProducto,
    editarProducto,
    borrarProducto

  };

};
