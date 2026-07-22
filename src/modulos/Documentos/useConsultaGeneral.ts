import { useState, useCallback } from "react";
import { useNotification } from "../../components/notifications/useNotification";

import { consultarConsultaGeneral } from "../../api/consulta_general.api";

import {
  ConsultaGeneral,
  ConsultaGeneralAPI
} from "../../types/consultaGeneral";

import { obtenerMensajeNotificacion } from "../../utils/notificaciones";

export const useConsultaGeneral = () => {
  const [documentos, setDocumentos] = useState<ConsultaGeneral[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const { error: showError } = useNotification();

  const consultar = useCallback(async (filtros: ConsultaGeneral) => {
    try {
      setLoading(true);
      setError(null);

      const data: ConsultaGeneralAPI[] = await consultarConsultaGeneral(filtros);

      setDocumentos(data ?? []);

      return {
        exito: true,
        mensaje: "Consulta realizada correctamente.",
        data: data ?? []
      };
    } catch (err: any) {
      const mensaje = obtenerMensajeNotificacion(
        null,
        err,
        "Error consultando documentos."
      );

      setError(err);
      showError(mensaje);

      return {
        exito: false,
        mensaje,
        data: []
      };
    } finally {
      setLoading(false);
    }
  }, [showError]);

  return {
    documentos,
    loading,
    error,
    consultar
  };
};