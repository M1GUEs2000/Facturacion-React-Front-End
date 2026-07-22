import { useCallback } from "react";
import { useNotification } from "../../components/notifications/useNotification";
import { useValidarAmbienteProduccion } from "../../hooks/useProduccion";
import { getSession } from "../../session";

import {
  crearNotaCredito,
  previewNotaCredito,
  procesarAutorizacionNotaCredito
} from "../../api/procesos/notas.api";

import { NotaCreditoAPI } from "../../types/procesos/notas";
import { ProcesarPendienteDocumentoAPI } from "@/src/types/procesarPendiente";
import { notificarEstadoDocumento } from "@/src/helpers/helperEstadoDocumento";

export const useProcesoNotaCredito = () => {
  const { success, error: showError, info } = useNotification();
  const { asegurarProduccion } = useValidarAmbienteProduccion();
  const { empresa } = getSession();

  // ==========================================
  // PROCESAR NOTA DE CREDITO
  // ==========================================

  const procesarNotaCredito = useCallback(async (data: NotaCreditoAPI, onStart?: () => void) => {
    if (!empresa) {
      const mensaje = "No se encontró la empresa en sesión.";
      showError(mensaje);

      return {
        exito: false,
        autorizado: false,
        envioCorreoExitoso: false,
        mensaje,
        data: null
      };
    }

    const okProduccion = await asegurarProduccion(empresa);

    if (!okProduccion) {
      return {
        exito: false,
        autorizado: false,
        envioCorreoExitoso: false,
        mensaje: "No se pudo validar o cambiar el ambiente.",
        data: null
      };
    }

    onStart?.();

    try {
      info("Procesando nota de crédito...");

      const res: any = await crearNotaCredito(data);

      const estado = notificarEstadoDocumento({
        res,
        nombreDocumento: "Nota de crédito",
        success,
        info,
        showError
      });

      return {
        ...res,
        exito: estado.exito,
        autorizado: estado.autorizado,
        envioCorreoExitoso: estado.envioCorreoExitoso,
        mensaje: estado.mensaje
      };
    } catch (err: any) {
      showError(err?.message || "Error procesando nota de crédito.");
      throw err;
    }
  }, [empresa, asegurarProduccion, info, success, showError]);

  // ==========================================
  // PREVIEW NOTA DE CREDITO
  // ==========================================

  const preview = useCallback(async (data: NotaCreditoAPI) => {
    try {
      info("Generando preview de nota de crédito...");

      const res: any = await previewNotaCredito(data);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo generar el preview.");
        return res;
      }

      return res;
    } catch (err: any) {
      showError(err?.message || "Error generando preview.");
      throw err;
    }
  }, [info, showError]);

  // ==========================================
  // PROCESAR AUTORIZACION
  // ==========================================

  const procesarAutorizacion = useCallback(async (data: ProcesarPendienteDocumentoAPI, onStart?: () => void) => {
    if (!empresa) {
      const mensaje = "No se encontró la empresa en sesión.";
      showError(mensaje);

      return {
        exito: false,
        autorizado: false,
        envioCorreoExitoso: false,
        mensaje,
        data: null
      };
    }

    const okProduccion = await asegurarProduccion(empresa);

    if (!okProduccion) {
      return {
        exito: false,
        autorizado: false,
        envioCorreoExitoso: false,
        mensaje: "No se pudo validar o cambiar el ambiente.",
        data: null
      };
    }

    onStart?.();

    try {
      info("Procesando autorización de nota de crédito...");

      const res: any = await procesarAutorizacionNotaCredito(data);

      const estado = notificarEstadoDocumento({
        res,
        nombreDocumento: "Nota de crédito",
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
      const mensaje = err?.message || "Error procesando autorización.";
      showError(mensaje);

      return {
        exito: false,
        autorizado: false,
        envioCorreoExitoso: false,
        mensaje,
        data: null
      };
    }
  }, [empresa, asegurarProduccion, info, success, showError]);

  return {
    procesarNotaCredito,
    previewNotaCredito: preview,
    procesarAutorizacionNotaCredito: procesarAutorizacion
  };
};