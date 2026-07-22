import { useCallback } from "react";
import { API_URL } from "../../config/api";

import { useNotification } from "../../components/notifications/useNotification";

import {
  insertarFacturacion,
  eliminarFacturacion,
  eliminarPorSecuencial,
  obtenerPorNumero,
  obtenerFacturasPorFechas,
  obtenerFacturasPorCliente,
  obtenerPendientes,
  obtenerConsumidorFinal,
  obtenerClientesFacturacion,
  obtenerProductosFacturacion,
  obtenerFormasPagoFacturacion,
  obtenerSecuencialPendiente,
  obtenerSecuencialConsumidor
} from "../../api/facturas.api";

import { FacturacionAPI } from "../../types/facturas";

export const useFacturacion = () => {

  const { success, error: showError, info } = useNotification();

  // ==========================================
  // INSERTAR
  // ==========================================

  const crearFactura = useCallback(async (data: FacturacionAPI) => {

    try {

      info("Creando factura...");

      const res: any = await insertarFacturacion(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear la factura.");
        return res;
      }

      success(res?.mensaje || "Factura creada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error creando la factura.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // ELIMINAR
  // ==========================================

  const borrarFactura = useCallback(async (data: FacturacionAPI) => {

    try {

      info("Eliminando factura...");

      const res: any = await eliminarFacturacion(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo eliminar la factura.");
        return res;
      }

      success(res?.mensaje || "Factura eliminada correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error eliminando la factura.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // ELIMINAR POR SECUENCIAL
  // ==========================================

  const borrarPorSecuencial = useCallback(
    async (numeroFactura: string, usuario: string, ip: string) => {

      try {

        info("Eliminando factura por secuencial...");

        const res: any = await eliminarPorSecuencial(
          numeroFactura,
          usuario,
          ip
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo eliminar la factura.");
          return res;
        }

        success(res?.mensaje || "Factura eliminada correctamente.");

        return res;

      } catch (err: any) {

        showError(err?.message || "Error eliminando la factura.");
        throw err;

      }

    },
    [info, success, showError]
  );

  // ==========================================
  // CONSULTAR POR NUMERO
  // ==========================================

  const getPorNumero = useCallback(async (numeroFactura: string) => {

    try {

      const res: any = await obtenerPorNumero(numeroFactura);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener la factura.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error consultando la factura.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // CONSULTAR POR FECHAS
  // ==========================================

  const getPorFechas = useCallback(
    async (desde: string, hasta: string) => {

      try {

        const res: any = await obtenerFacturasPorFechas(desde, hasta);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las facturas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando las facturas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSULTAR POR CLIENTE
  // ==========================================

  const getPorCliente = useCallback(
    async (desde: string, hasta: string, cliente: string) => {

      try {

        const res: any = await obtenerFacturasPorCliente(
          desde,
          hasta,
          cliente
        );

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener las facturas.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando las facturas.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // PENDIENTES
  // ==========================================

  const getPendientes = useCallback(
    async (desde: string, hasta: string) => {

      try {

        const res: any = await obtenerPendientes(desde, hasta);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudieron obtener los pendientes.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando pendientes.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // CONSUMIDOR FINAL
  // ==========================================

  const getConsumidorFinal = useCallback(
    async (desde: string, hasta: string) => {

      try {

        const res: any = await obtenerConsumidorFinal(desde, hasta);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo obtener consumidor final.");
        }

        return res;

      } catch (err: any) {

        showError(err?.message || "Error consultando consumidor final.");
        throw err;

      }

    },
    [showError]
  );

  // ==========================================
  // LISTAS AUXILIARES
  // ==========================================

  const getClientes = useCallback(async () => {

    try {

      const res: any = await obtenerClientesFacturacion();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los clientes.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo clientes.");
      throw err;

    }

  }, [showError]);

  const getProductos = useCallback(async () => {

    try {

      const res: any = await obtenerProductosFacturacion();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los productos.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo productos.");
      throw err;

    }

  }, [showError]);

  const getFormasPago = useCallback(async () => {

    try {

      const res: any = await obtenerFormasPagoFacturacion();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener las formas de pago.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo formas de pago.");
      throw err;

    }

  }, [showError]);

  // ==========================================
  // SECUENCIALES
  // ==========================================

  const getSecuencialPendiente = useCallback(async () => {

    try {

      const res: any = await obtenerSecuencialPendiente();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el secuencial pendiente.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo secuencial.");
      throw err;

    }

  }, [showError]);

  const getSecuencialConsumidor = useCallback(async () => {

    try {

      const res: any = await obtenerSecuencialConsumidor();

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el secuencial.");
      }

      return res;

    } catch (err: any) {

      showError(err?.message || "Error obteniendo secuencial.");
      throw err;

    }

  }, [showError]);

  return {

    crearFactura,
    borrarFactura,
    borrarPorSecuencial,

    getPorNumero,
    getPorFechas,
    getPorCliente,
    getPendientes,
    getConsumidorFinal,

    getClientes,
    getProductos,
    getFormasPago,

    getSecuencialPendiente,
    getSecuencialConsumidor

  };

};