import { useCallback } from "react";

import { useNotification } from "../../components/notifications/useNotification";

import {
  abrirFacturaPdfPreview,
  abrirFacturaPdf,
  abrirFacturaXmlAutorizado,
  abrirNotaCreditoPdfPreview,
  abrirNotaCreditoPdf,
  abrirNotaCreditoXmlAutorizado,
  abrirRetencionPdfPreview,
  abrirRetencionPdf,
  abrirRetencionXmlAutorizado
} from "../../api/documentos.api";

export const useAbrirDocumentos = () => {
  const { error: showError } = useNotification();

  // ==========================================
  // HELPERS
  // ==========================================

  const validarNombreArchivo = useCallback((nombreArchivo: string) => {
    if (!nombreArchivo?.trim()) {
      showError("Nombre de archivo vacío.");
      return false;
    }

    return true;
  }, [showError]);

  const validarBusquedaDocumento = useCallback((
    fecha: string,
    numeroDocumento: string
  ) => {
    if (!fecha?.trim()) {
      showError("Fecha vacía.");
      return false;
    }

    if (!numeroDocumento?.trim()) {
      showError("Número de documento vacío.");
      return false;
    }

    return true;
  }, [showError]);

  // ==========================================
  // FACTURAS
  // ==========================================

  const abrirFacturaPreview = useCallback((nombreArchivo: string) => {
    try {
      if (!validarNombreArchivo(nombreArchivo)) return;

      abrirFacturaPdfPreview(nombreArchivo);
    } catch (err: any) {
      showError(err?.message || "Error abriendo PDF preview de factura.");
      throw err;
    }
  }, [showError, validarNombreArchivo]);

  const abrirFacturaPdfFinal = useCallback((fecha: string, numeroDocumento: string) => {
    try {
      if (!validarBusquedaDocumento(fecha, numeroDocumento)) return;

      abrirFacturaPdf(fecha, numeroDocumento);
    } catch (err: any) {
      showError(err?.message || "Error abriendo PDF de factura.");
      throw err;
    }
  }, [showError, validarBusquedaDocumento]);

  const abrirFacturaXml = useCallback((fecha: string, numeroDocumento: string) => {
    try {
      if (!validarBusquedaDocumento(fecha, numeroDocumento)) return;

      abrirFacturaXmlAutorizado(fecha, numeroDocumento);
    } catch (err: any) {
      showError(err?.message || "Error abriendo XML de factura.");
      throw err;
    }
  }, [showError, validarBusquedaDocumento]);

  // ==========================================
  // NOTAS DE CREDITO
  // ==========================================

  const abrirNotaCreditoPreview = useCallback((nombreArchivo: string) => {
    try {
      if (!validarNombreArchivo(nombreArchivo)) return;

      abrirNotaCreditoPdfPreview(nombreArchivo);
    } catch (err: any) {
      showError(err?.message || "Error abriendo PDF preview de nota de crédito.");
      throw err;
    }
  }, [showError, validarNombreArchivo]);

  const abrirNotaCreditoPdfFinal = useCallback((fecha: string, numeroDocumento: string) => {
    try {
      if (!validarBusquedaDocumento(fecha, numeroDocumento)) return;

      abrirNotaCreditoPdf(fecha, numeroDocumento);
    } catch (err: any) {
      showError(err?.message || "Error abriendo PDF de nota de crédito.");
      throw err;
    }
  }, [showError, validarBusquedaDocumento]);

  const abrirNotaCreditoXml = useCallback((fecha: string, numeroDocumento: string) => {
    try {
      if (!validarBusquedaDocumento(fecha, numeroDocumento)) return;

      abrirNotaCreditoXmlAutorizado(fecha, numeroDocumento);
    } catch (err: any) {
      showError(err?.message || "Error abriendo XML de nota de crédito.");
      throw err;
    }
  }, [showError, validarBusquedaDocumento]);

  // ==========================================
  // RETENCIONES
  // ==========================================

  const abrirRetencionPreview = useCallback((nombreArchivo: string) => {
    try {
      if (!validarNombreArchivo(nombreArchivo)) return;

      abrirRetencionPdfPreview(nombreArchivo);
    } catch (err: any) {
      showError(err?.message || "Error abriendo PDF preview de retención.");
      throw err;
    }
  }, [showError, validarNombreArchivo]);

  const abrirRetencionPdfFinal = useCallback((fecha: string, numeroDocumento: string) => {
    try {
      if (!validarBusquedaDocumento(fecha, numeroDocumento)) return;

      abrirRetencionPdf(fecha, numeroDocumento);
    } catch (err: any) {
      showError(err?.message || "Error abriendo PDF de retención.");
      throw err;
    }
  }, [showError, validarBusquedaDocumento]);

  const abrirRetencionXml = useCallback((fecha: string, numeroDocumento: string) => {
    try {
      if (!validarBusquedaDocumento(fecha, numeroDocumento)) return;

      abrirRetencionXmlAutorizado(fecha, numeroDocumento);
    } catch (err: any) {
      showError(err?.message || "Error abriendo XML de retención.");
      throw err;
    }
  }, [showError, validarBusquedaDocumento]);

  return {
    abrirFacturaPreview,
    abrirFacturaPdfFinal,
    abrirFacturaXml,

    abrirNotaCreditoPreview,
    abrirNotaCreditoPdfFinal,
    abrirNotaCreditoXml,

    abrirRetencionPreview,
    abrirRetencionPdfFinal,
    abrirRetencionXml
  };
};