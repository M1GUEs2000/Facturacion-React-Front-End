import { useCallback } from "react";
import { getSession } from "../../session";
import { useNotification } from "../../components/notifications/useNotification";
import { useValidarAmbienteProduccion } from "../../hooks/useProduccion";

import {
  crearFactura,
  previewFactura,
  autorizarFacturaPendiente,
  procesarFacturaConsumidorFinal,
  reprocesarFacturaPendiente
} from "../../api/procesos/facturas.api";

import {
  FacturaAPI,
  ProcesarFacturaConsumidorFinalAPI
} from "../../types/procesos/facturas";
import { ProcesarPendienteDocumentoAPI } from "@/src/types/procesarPendiente";
import { notificarEstadoDocumento } from "@/src/helpers/helperEstadoDocumento";

type ResultadoValidacion = {
  exito: boolean;
  errores: string[];
};

type ResultadoProceso = {
  exito: boolean;
  autorizado?: boolean;
  envioCorreoExitoso?: boolean;
  mensaje: string;
  data: any;
};

const isEmpty = (value: unknown) => {
  return value === null || value === undefined || String(value).trim() === "";
};

const validarPendienteFactura = (
  data: ProcesarPendienteDocumentoAPI
): ResultadoValidacion => {
  const errores: string[] = [];

  if (isEmpty((data as any)?.tipoDocumento)) {
    errores.push("El tipo de documento es obligatorio.");
  }

  if (isEmpty((data as any)?.numeroDocumento)) {
    errores.push("El número de documento es obligatorio.");
  }

  if (isEmpty((data as any)?.fecha)) {
    errores.push("La fecha es obligatoria.");
  }

  if (isEmpty((data as any)?.usuario) && isEmpty((data as any)?.Usuario)) {
    errores.push("El usuario es obligatorio.");
  }

  return {
    exito: errores.length === 0,
    errores
  };
};

const validarConsumidorFinal = (
  data: ProcesarFacturaConsumidorFinalAPI
): ResultadoValidacion => {
  const errores: string[] = [];

  const items = (data as any)?.items ?? (data as any)?.detalles ?? [];

  if (!Array.isArray(items) || items.length === 0) {
    errores.push("Debe enviar al menos un item.");
  }

  return {
    exito: errores.length === 0,
    errores
  };
};

const construirMensajeValidacion = (errores: string[]) => {
  return errores.join("\n");
};

export const useProcesoFactura = () => {
  const { success, error: showError, info } = useNotification();
  const { asegurarProduccion } = useValidarAmbienteProduccion();

  const responderValidacionFallida = useCallback(
    (errores: string[]): ResultadoProceso => {
      const mensaje = construirMensajeValidacion(errores);
      showError(mensaje);

      return {
        exito: false,
        mensaje,
        data: null
      };
    },
    [showError]
  );

  // ==========================================
  // CREAR FACTURA
  // ==========================================
const { empresa } = getSession();
  const procesarFactura = useCallback(
    async (data: FacturaAPI): Promise<ResultadoProceso> => {
      const okProduccion = await asegurarProduccion(empresa);

      if (!okProduccion) {
        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje: "Proceso cancelado porque el ambiente no está en producción.",
          data: null
        };
      }

      try {
        info("Procesando factura...");

        const res: any = await crearFactura(data);

        const estado = notificarEstadoDocumento({
          res,
          nombreDocumento: "Factura",
          success,
          info,
          showError
        });

        return {
          exito: estado.exito,
          autorizado: estado.autorizado,
          envioCorreoExitoso: estado.envioCorreoExitoso,
          mensaje: estado.mensaje,
          data: res
        };
      } catch (err: any) {
        const mensaje = err?.message || "Error procesando factura.";
        showError(mensaje);

        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje,
          data: null
        };
      }
    },
    [asegurarProduccion, info, success, showError]
  );

  // ==========================================
  // PREVIEW FACTURA
  // ==========================================

  const preview = useCallback(
    async (data: FacturaAPI): Promise<ResultadoProceso> => {
      try {
        info("Generando preview de factura...");

        const res: any = await previewFactura(data);

        if (!res?.exito) {
          showError(res?.mensaje || "No se pudo generar el preview.");
          return {
            exito: false,
            mensaje: res?.mensaje || "No se pudo generar el preview.",
            data: res
          };
        }

        return {
          exito: true,
          mensaje: res?.mensaje || "Preview generado correctamente.",
          data: res
        };
      } catch (err: any) {
        const mensaje = err?.message || "Error generando preview.";
        showError(mensaje);

        return {
          exito: false,
          mensaje,
          data: null
        };
      }
    },
    [info, showError]
  );

  // ==========================================
  // AUTORIZAR FACTURA PENDIENTE
  // ==========================================

  const autorizarPendiente = useCallback(
    async (data: ProcesarPendienteDocumentoAPI, onStart?: () => void): Promise<ResultadoProceso> => {
      const validacion = validarPendienteFactura(data);

      if (!validacion.exito) {
        return responderValidacionFallida(validacion.errores);
      }

      const okProduccion = await asegurarProduccion(empresa);

      if (!okProduccion) {
        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje: "Proceso cancelado porque el ambiente no está en producción.",
          data: null
        };
      }

      onStart?.();

      try {
        info("Autorizando factura pendiente...");

        const res: any = await autorizarFacturaPendiente(data);

        const estado = notificarEstadoDocumento({
          res,
          nombreDocumento: "Factura",
          success,
          info,
          showError
        });

        return {
          exito: estado.exito,
          autorizado: estado.autorizado,
          envioCorreoExitoso: estado.envioCorreoExitoso,
          mensaje: estado.mensaje,
          data: res
        };
      } catch (err: any) {
        const mensaje = err?.message || "Error autorizando factura.";
        showError(mensaje);

        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje,
          data: null
        };
      }
    },
    [asegurarProduccion, info, success, showError, responderValidacionFallida]
  );

  // ==========================================
  // PROCESAR FACTURA CONSUMIDOR FINAL
  // ==========================================

  const procesarConsumidorFinal = useCallback(
    async (data: ProcesarFacturaConsumidorFinalAPI, onStart?: () => void): Promise<ResultadoProceso> => {
      const validacion = validarConsumidorFinal(data);

      if (!validacion.exito) {
        return responderValidacionFallida(validacion.errores);
      }

      const okProduccion = await asegurarProduccion(empresa);

      if (!okProduccion) {
        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje: "Proceso cancelado porque el ambiente no está en producción.",
          data: null
        };
      }

      onStart?.();

      try {
        info("Procesando factura de consumidor final...");

        const res: any = await procesarFacturaConsumidorFinal(data);

        const estado = notificarEstadoDocumento({
          res,
          nombreDocumento: "Factura",
          success,
          info,
          showError
        });

        return {
          exito: estado.exito,
          autorizado: estado.autorizado,
          envioCorreoExitoso: estado.envioCorreoExitoso,
          mensaje: estado.mensaje,
          data: res
        };
      } catch (err: any) {
        const mensaje =
          err?.message || "Error procesando factura de consumidor final.";
        showError(mensaje);

        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje,
          data: null
        };
      }
    },
    [asegurarProduccion, info, success, showError, responderValidacionFallida]
  );

  // ==========================================
  // REPROCESAR FACTURA PENDIENTE NORMAL
  // ==========================================

  const reprocesarPendiente = useCallback(
    async (data: ProcesarFacturaConsumidorFinalAPI, onStart?: () => void): Promise<ResultadoProceso> => {
      const okProduccion = await asegurarProduccion(empresa);

      if (!okProduccion) {
        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje: "Proceso cancelado porque el ambiente no está en producción.",
          data: null
        };
      }

      onStart?.();

      try {
        info("Reprocesando factura pendiente...");

        const res: any = await reprocesarFacturaPendiente(data);

        const estado = notificarEstadoDocumento({
          res,
          nombreDocumento: "Factura",
          success,
          info,
          showError
        });

        return {
          exito: estado.exito,
          autorizado: estado.autorizado,
          envioCorreoExitoso: estado.envioCorreoExitoso,
          mensaje: estado.mensaje,
          data: res
        };
      } catch (err: any) {
        const mensaje = err?.message || "Error reprocesando factura pendiente.";
        showError(mensaje);

        return {
          exito: false,
          autorizado: false,
          envioCorreoExitoso: false,
          mensaje,
          data: null
        };
      }
    },
    [asegurarProduccion, info, success, showError]
  );

  return {
    procesarFactura,
    previewFactura: preview,
    autorizarFacturaPendiente: autorizarPendiente,
    procesarFacturaConsumidorFinal: procesarConsumidorFinal,
    reprocesarFacturaPendiente: reprocesarPendiente
  };
};