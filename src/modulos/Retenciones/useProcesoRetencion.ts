import { useCallback } from "react";
import { useNotification } from "../../components/notifications/useNotification";
import { useValidarAmbienteProduccion } from "../../hooks/useProduccion";
import { getSession } from "../../session";

import {
  crearRetencion,
  previewRetencion,
  procesarAutorizacionRetencion
} from "../../api/procesos/retenciones.api";

import {
  RetencionAPI,
  AutorizarRetencionAPI
} from "../../types/procesos/retenciones";
import { ProcesarPendienteDocumentoAPI } from "@/src/types/procesarPendiente";
import { notificarEstadoDocumento } from "@/src/helpers/helperEstadoDocumento";

export const useProcesoRetencion = () => {
  const { success, error: showError, info } = useNotification();
  const { asegurarProduccion } = useValidarAmbienteProduccion();
  const { empresa } = getSession();

  // ==========================================
  // PROCESAR RETENCION
  // ==========================================

  const procesarRetencion = useCallback(async (data: RetencionAPI, onStart?: () => void) => {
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
      info("Procesando retención...");

      const res: any = await crearRetencion(data);

      const estado = notificarEstadoDocumento({
        res,
        nombreDocumento: "Retención",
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
      showError(err?.message || "Error procesando retención.");
      throw err;
    }
  }, [empresa, asegurarProduccion, info, success, showError]);

  // ==========================================
  // PREVIEW RETENCION
  // ==========================================

  const preview = useCallback(async (data: RetencionAPI) => {
    try {
      info("Generando preview de retención...");

      const res: any = await previewRetencion(data);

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
      info("Procesando autorización de retención...");

      const res: any = await procesarAutorizacionRetencion(data);

      const estado = notificarEstadoDocumento({
        res,
        nombreDocumento: "Retención",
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
    procesarRetencion,
    previewRetencion: preview,
    procesarAutorizacionRetencion: procesarAutorizacion
  };
};