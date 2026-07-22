import { useCallback } from "react";
import { useNotification } from "../../components/notifications/useNotification";

import {
  insertarNotaCredito,
  actualizarNotaCredito,
  eliminarNotaCredito,
  obtenerNotaCredito,
  listarNotasCredito,
  obtenerNotasPorFechas,
  obtenerNotasPorCliente,
  obtenerPorNumeroFechas,
  obtenerPorClienteNumero,
  insertarDetalleNotaCredito,
  obtenerDetalleNotaCredito,
  eliminarDetalleNotaCredito,
  renombrarNotaCredito,
  obtenerFacturasUnicas
} from "../../api/notascredito.api";

import {
  NotaCreditoAPI,
  NotaCreditoDetalleAPI
} from "../../types/notasCredito";

export const useNotasCredito = () => {

  const { success, error: showError, info } = useNotification();

  // ==========================================
  // CREAR
  // ==========================================

  const crearNotaCredito = useCallback(async (data: NotaCreditoAPI) => {

    try {

      info("Creando nota de crédito...");

      const res: any = await insertarNotaCredito(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear la nota de crédito.");
        return res;
      }

      success(res?.mensaje || "Nota de crédito creada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando la nota de crédito.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // EDITAR
  // ==========================================

  const editarNotaCredito = useCallback(async (data: NotaCreditoAPI) => {

    try {

      info("Actualizando nota de crédito...");

      const res: any = await actualizarNotaCredito(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar la nota.");
        return res;
      }

      success(res?.mensaje || "Nota actualizada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando la nota.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // ELIMINAR
  // ==========================================

  const borrarNotaCredito = useCallback(
    async (numeroNota: string, usuario: string, ip: string) => {

      try {

        info("Eliminando nota de crédito...");

        const res: any = await eliminarNotaCredito(numeroNota, usuario, ip);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar la nota.");
          return res;
        }

        success(res?.mensaje || "Nota eliminada correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando la nota.");
        throw err;

      }

    },
    [info, success, showError]
  );

  // ==========================================
  // CONSULTAR UNA
  // ==========================================

  const getNotaCredito = useCallback(async (numeroNota: string) => {

    try {

      const res: any = await obtenerNotaCredito(numeroNota);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener la nota.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error consultando la nota.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // LISTAR
  // ==========================================

  const getListado = useCallback(
    async (top: number = 20, filtro: string = "") => {

      try {

        const res: any = await listarNotasCredito(top, filtro);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las notas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando las notas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSULTAR POR FECHAS
  // ==========================================

  const getPorFechas = useCallback(
    async (fd: string, fh: string) => {

      try {

        const res: any = await obtenerNotasPorFechas(fd, fh);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las notas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando notas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSULTAR POR CLIENTE
  // ==========================================

  const getPorCliente = useCallback(
    async (fd: string, fh: string, cedula: string) => {

      try {

        const res: any = await obtenerNotasPorCliente(fd, fh, cedula);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las notas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando notas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSULTAR NUMERO + FECHAS
  // ==========================================

  const getPorNumeroFechas = useCallback(
    async (fd: string, fh: string, numeroNota: string) => {

      try {

        const res: any = await obtenerPorNumeroFechas(fd, fh, numeroNota);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las notas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando notas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSULTAR CLIENTE + NUMERO
  // ==========================================

  const getPorClienteNumero = useCallback(
    async (
      fd: string,
      fh: string,
      cedula: string,
      numeroNota: string
    ) => {

      try {

        const res: any = await obtenerPorClienteNumero(
          fd,
          fh,
          cedula,
          numeroNota
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las notas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando notas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // DETALLE
  // ==========================================

  const insertarDetalle = useCallback(
    async (data: NotaCreditoDetalleAPI) => {

      try {

        info("Insertando detalle...");

        const res: any = await insertarDetalleNotaCredito(data);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo insertar el detalle.");
          return res;
        }

        success(res?.mensaje || "Detalle insertado correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error insertando detalle.");
        throw err;

      }

    },
    [info, success, showError]
  );

  const getDetalle = useCallback(async (numeroNota: string) => {

    try {

      const res: any = await obtenerDetalleNotaCredito(numeroNota);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el detalle.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo detalle.");
      throw err;

    }

  }, [showError]);

  const borrarDetalle = useCallback(async (numeroNota: string) => {

    try {

      info("Eliminando detalle...");

      const res: any = await eliminarDetalleNotaCredito(numeroNota);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo eliminar el detalle.");
        return res;
      }

      success(res?.mensaje || "Detalle eliminado correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error eliminando detalle.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // RENOMBRAR
  // ==========================================

  const renombrarNota = useCallback(
    async (vieja: string, nueva: string) => {

      try {

        info("Renombrando nota...");

        const res: any = await renombrarNotaCredito(vieja, nueva);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo renombrar la nota.");
          return res;
        }

        success(res?.mensaje || "Nota renombrada correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error renombrando nota.");
        throw err;

      }

    },
    [info, success, showError]
  );

  // ==========================================
  // FACTURAS UNICAS
  // ==========================================

  const getFacturasUnicas = useCallback(async () => {

    try {

      const res: any = await obtenerFacturasUnicas();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener las facturas.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo facturas.");
      throw err;

    }

  }, [showError]);

  return {

    crearNotaCredito,
    editarNotaCredito,
    borrarNotaCredito,

    getNotaCredito,
    getListado,

    getPorFechas,
    getPorCliente,
    getPorNumeroFechas,
    getPorClienteNumero,

    insertarDetalle,
    getDetalle,
    borrarDetalle,

    renombrarNota,

    getFacturasUnicas

  };

};