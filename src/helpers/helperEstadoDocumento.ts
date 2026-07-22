type EstadoProcesoDocumentoParams = {
  exito: boolean;
  autorizado?: boolean;
  envioCorreoExitoso?: boolean;
  mensajeBase?: string;
  nombreDocumento: string;
};

type ResultadoEstadoDocumento = {
  todoOk: boolean;
  algoOk: boolean;
  exito: boolean;
  autorizado: boolean;
  envioCorreoExitoso: boolean;
  mensajeFinal: string;
};

type NotificarEstadoDocumentoParams = {
  res: any;
  nombreDocumento: string;
  success: (mensaje: string) => void;
  info: (mensaje: string) => void;
  showError: (mensaje: string) => void;
};

type EstadoNotificadoDocumento = {
  exito: boolean;
  autorizado: boolean;
  envioCorreoExitoso: boolean;
  mensaje: string;
};

export const construirEstadoDocumento = ({
  exito,
  autorizado = false,
  envioCorreoExitoso = false,
  mensajeBase,
  nombreDocumento
}: EstadoProcesoDocumentoParams): ResultadoEstadoDocumento => {
  let mensajeEstado = "";

  if (exito && autorizado && envioCorreoExitoso) {
    mensajeEstado = `${nombreDocumento} procesada, autorizada por SRI y enviada por correo correctamente.`;
  } else if (exito && autorizado && !envioCorreoExitoso) {
    mensajeEstado = `${nombreDocumento} procesada y autorizada por SRI, pero el correo no fue enviado.`;
  } else if (exito && !autorizado && !envioCorreoExitoso) {
    mensajeEstado = `${nombreDocumento} procesada, pero no fue autorizada por SRI y el correo no fue enviado.`;
  } else if (exito && !autorizado && envioCorreoExitoso) {
    mensajeEstado = `${nombreDocumento} procesada, pero no fue autorizada por SRI. El correo fue enviado.`;
  } else if (!exito && !autorizado && !envioCorreoExitoso) {
    mensajeEstado = `No se pudo procesar la ${nombreDocumento.toLowerCase()}, no fue autorizada por SRI y no se envió el correo.`;
  } else if (!exito && autorizado && envioCorreoExitoso) {
    mensajeEstado = `La ${nombreDocumento.toLowerCase()} reporta autorización SRI y envío de correo, pero el proceso general figura como fallido.`;
  } else if (!exito && autorizado && !envioCorreoExitoso) {
    mensajeEstado = `La ${nombreDocumento.toLowerCase()} reporta autorización SRI, pero el proceso general figura como fallido y el correo no fue enviado.`;
  } else if (!exito && !autorizado && envioCorreoExitoso) {
    mensajeEstado = `La ${nombreDocumento.toLowerCase()} no fue procesada correctamente ni autorizada por SRI, pero el correo figura como enviado.`;
  }

  const mensajeFinal = mensajeBase?.trim()
    ? `${mensajeBase} ${mensajeEstado}`
    : mensajeEstado;

  const todoOk = exito && autorizado && envioCorreoExitoso;
  const algoOk = exito || autorizado || envioCorreoExitoso;

  return {
    todoOk,
    algoOk,
    exito,
    autorizado,
    envioCorreoExitoso,
    mensajeFinal
  };
};

export const notificarEstadoDocumento = ({
  res,
  nombreDocumento,
  success,
  info,
  showError
}: NotificarEstadoDocumentoParams): EstadoNotificadoDocumento => {
  const exito = !!res?.exito;
  const autorizado = !!res?.autorizado;
  const envioCorreoExitoso = !!res?.envioCorreoExitoso;

  const resultado = construirEstadoDocumento({
    exito,
    autorizado,
    envioCorreoExitoso,
    mensajeBase: res?.mensaje,
    nombreDocumento
  });

  if (resultado.todoOk) {
    success(resultado.mensajeFinal);
  } else if (resultado.algoOk) {
    info(resultado.mensajeFinal);
  } else {
    showError(resultado.mensajeFinal);
  }

  return {
    exito: resultado.exito,
    autorizado: resultado.autorizado,
    envioCorreoExitoso: resultado.envioCorreoExitoso,
    mensaje: resultado.mensajeFinal
  };
};