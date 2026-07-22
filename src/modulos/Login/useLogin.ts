import { useCallback } from "react";

import { useNotification } from "../../components/notifications/useNotification";

import {
  login,
  loginConUsuario
} from "../../api/login.api";

import {
  verificarEmpresa
} from "../../api/login_empresa.api";

import { cambiarCredenciales as apiCambiarCredenciales } from "../../api/empresa.api";

import { LoginAPI } from "../../types/login";
import { loginEmpresas } from "../../types/loginEmpresas";

export const useLogin = () => {

  const { success, error: showError, info } = useNotification();

  // ==========================================
  // LOGIN SOLO CLAVE
  // ==========================================

  const iniciarSesion = useCallback(async (clave: string) => {

    try {

      info("Validando acceso...");

      const res: any = await login(clave);

      if (!res?.exito) {
        showError(res?.mensaje || "Clave incorrecta.");
        return res;
      }

      success(res?.mensaje || "Acceso correcto.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error en el login.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // LOGIN USUARIO + CLAVE
  // ==========================================

  const iniciarSesionUsuario = useCallback(async (data: Partial<LoginAPI>) => {

    try {

      info("Validando usuario...");

      const res: any = await loginConUsuario(data);

      if (!res?.exito) {
        showError(res?.mensaje || "Usuario o clave incorrectos.");
        return res;
      }

      // ==========================================
      // GUARDAR CONTEXTO DE SESION
      // ==========================================

      const empresa = res?.data?.empresa || data?.usuario || "";
      const usuario = empresa;
      const ip = res?.data?.ip || data?.ip || "";

      localStorage.setItem("empresa", empresa);
      localStorage.setItem("usuario", usuario);
      localStorage.setItem("ip", ip);
      localStorage.setItem("token", res?.data?.token || "");

      success(res?.mensaje || "Acceso correcto.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error en el login.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // VERIFICAR EMPRESA EN BASE GENERAL
  // ==========================================

  const verificarEmpresaLogin = useCallback(async (data: Partial<loginEmpresas>) => {

    try {

      info("Verificando empresa...");

      const res: any = await verificarEmpresa(data);

      if (!res?.exito) {
        showError(res?.mensaje || "La empresa no existe o está inactiva.");
        return res;
      }

      success(res?.mensaje || "Empresa encontrada.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error verificando la empresa.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // LOGIN POR EMPRESA
  // PRIMERO VERIFICA EMPRESA
  // LUEGO HACE EL LOGIN NORMAL DE USUARIO
  // ==========================================

  const iniciarSesionEmpresa = useCallback(async (data: Partial<loginEmpresas>) => {

    try {

      info("Verificando empresa...");

      const res_empresa: any = await verificarEmpresa({
        empresa: data?.empresa
      });

      if (!res_empresa?.exito) {
        showError(res_empresa?.mensaje || "La empresa no existe o está inactiva.");
        return res_empresa;
      }

      // Guardar empresa ANTES del login para que fetchApi envíe X-Empresa
      localStorage.setItem("empresa", data?.empresa || "");

      info("Validando usuario...");

      const res_login: any = await loginConUsuario({
        usuario: data?.usuario,
        claveIngreso: data?.claveIngreso,
        ip: "0"
      });

      if (!res_login?.exito) {
        showError(res_login?.mensaje || "Usuario o clave incorrectos.");
        return res_login;
      }

      // ==========================================
      // GUARDAR CONTEXTO DE SESION
      // ==========================================

      const empresa = data?.empresa || "";
      const usuario = empresa;
      const ip = res_login?.data?.ip || "";

      localStorage.setItem("empresa", empresa);
      localStorage.setItem("usuario", usuario);
      localStorage.setItem("ip", ip);
      localStorage.setItem("token", res_login?.data?.token || "");

      success(res_login?.mensaje || "Acceso correcto.");

      return res_login;

    } catch (err: any) {

      showError(err?.message || "Error en el login por empresa.");
      throw err;

    }

  }, [info, success, showError]);

  // ==========================================
  // CAMBIAR CREDENCIALES
  // ==========================================

  const cambiarCredenciales = useCallback(async (nuevoUsuario: string, nuevaClave: string) => {

    try {

      info("Actualizando credenciales...");

      const res: any = await apiCambiarCredenciales(nuevoUsuario, nuevaClave);

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron actualizar las credenciales.");
        return res;
      }

      success("Credenciales actualizadas correctamente.");

      return res;

    } catch (err: any) {

      showError(err?.message || "Error actualizando credenciales.");
      throw err;

    }

  }, [info, success, showError]);

  return {
    iniciarSesion,
    iniciarSesionUsuario,
    verificarEmpresaLogin,
    iniciarSesionEmpresa,
    cambiarCredenciales
  };

};