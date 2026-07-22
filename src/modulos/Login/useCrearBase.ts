import { useCallback } from "react";

import { useNotification } from "../../components/notifications/useNotification";

import {
    ejecutarScriptBase,
    insertarEmpresa,
    actualizarEmpresa,
    desactivarEmpresa,
    existeBase,
    listarEmpresas,
    crearCarpetasEmpresa,
    eliminarEmpresaCompleta as apiEliminarEmpresaCompleta,
    type SolicitudScriptBase
} from "../../api/crear_base.api";

export const useCrearBase = () => {
    const { success, error: showError, info } = useNotification();

    // ==========================================
    // EJECUTAR SCRIPT BASE
    // ==========================================
    const ejecutarCrearBase = useCallback(
        async (data: SolicitudScriptBase) => {
            try {
                info("Creando estructura de base...");

                const res: any = await ejecutarScriptBase(data);

                if (!res?.exito) {
                    showError(
                        res?.mensaje || "No se pudo crear la estructura de la base."
                    );
                    return res;
                }

                success(
                    res?.mensaje ||
                    "Estructura de base creada correctamente."
                );

                return res;
            } catch (err: any) {
                showError(
                    err?.message || "Error creando la estructura de la base."
                );
                throw err;
            }
        },
        [info, success, showError]
    );

    // ==========================================
    // INSERTAR EMPRESA
    // ==========================================
    const crearEmpresa = useCallback(async (data: any) => {
        try {
            info("Registrando empresa...");

            const res: any = await insertarEmpresa(data);

            if (!res?.exito) {
                showError(res?.mensaje || "No se pudo registrar la empresa.");
                return res;
            }

            success(res?.mensaje || "Empresa registrada correctamente.");

            return res;
        } catch (err: any) {
            showError(err?.message || "Error registrando la empresa.");
            throw err;
        }
    }, [info, success, showError]);

    // ==========================================
    // ACTUALIZAR EMPRESA
    // ==========================================
    const editarEmpresa = useCallback(async (data: any) => {
        try {
            info("Actualizando empresa...");

            const res: any = await actualizarEmpresa(data);

            if (!res?.exito) {
                showError(res?.mensaje || "No se pudo actualizar la empresa.");
                return res;
            }

            success(res?.mensaje || "Empresa actualizada correctamente.");

            return res;
        } catch (err: any) {
            showError(err?.message || "Error actualizando la empresa.");
            throw err;
        }
    }, [info, success, showError]);

    // ==========================================
    // DESACTIVAR EMPRESA
    // ==========================================
    const eliminarEmpresa = useCallback(async (nombreEmpresa: string) => {
        try {
            info("Desactivando empresa...");

            const res: any = await desactivarEmpresa(nombreEmpresa);

            if (!res?.exito) {
                showError(res?.mensaje || "No se pudo desactivar la empresa.");
                return res;
            }

            success(res?.mensaje || "Empresa desactivada correctamente.");

            return res;
        } catch (err: any) {
            showError(err?.message || "Error desactivando la empresa.");
            throw err;
        }
    }, [info, success, showError]);

    // ==========================================
    // VALIDAR BASE
    // ==========================================
    const validarBase = useCallback(async (databaseName: string) => {
        try {
            const res: any = await existeBase(databaseName);

            if (!res?.exito) {
                showError(res?.mensaje || "Error validando la base.");
                return res;
            }

            return res;
        } catch (err: any) {
            showError(err?.message || "Error validando la base.");
            throw err;
        }
    }, [showError]);

    const obtenerEmpresas = useCallback(async () => {
        try {
            const res: any = await listarEmpresas();

            if (!res?.exito) {
                showError(res?.mensaje || "No se pudo obtener las empresas.");
                return res;
            }

            return res;
        } catch (err: any) {
            showError(err?.message || "Error obteniendo empresas.");
            throw err;
        }
    }, [showError]);

    // ==========================================
    // CREAR CARPETAS
    // ==========================================
    const crearCarpetas = useCallback(async (nombreEmpresa: string) => {
        try {
            const res: any = await crearCarpetasEmpresa(nombreEmpresa);
            if (!res?.exito) {
                showError(res?.mensaje || "No se pudieron crear las carpetas.");
            }
            return res;
        } catch (err: any) {
            showError(err?.message || "Error creando carpetas.");
            throw err;
        }
    }, [showError]);

    // ==========================================
    // ELIMINAR EMPRESA COMPLETA
    // ==========================================
    const eliminarEmpresaCompleta = useCallback(async (nombreEmpresa: string) => {
        try {
            info("Eliminando empresa...");
            const res: any = await apiEliminarEmpresaCompleta(nombreEmpresa);
            if (!res?.exito) {
                showError(res?.mensaje || "No se pudo eliminar la empresa.");
                return res;
            }
            success(res?.mensaje || "Empresa eliminada correctamente.");
            return res;
        } catch (err: any) {
            showError(err?.message || "Error eliminando la empresa.");
            throw err;
        }
    }, [info, success, showError]);

    return {
        ejecutarCrearBase,

        crearEmpresa,
        editarEmpresa,
        eliminarEmpresa,
        eliminarEmpresaCompleta,

        crearCarpetas,
        validarBase,
        obtenerEmpresas
    };
};