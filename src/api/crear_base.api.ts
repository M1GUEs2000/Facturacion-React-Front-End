import { fetchApi } from "./http";
import type { EmpresaAPI } from "../types/empresa";

// =========================================
// SCRIPT BASE TENANT
// POST /api/crearbase/script
// =========================================
export type SolicitudScriptBase = {
    serverName: string;
    databaseName: string;
    dbUser: string;
    dbPassword: string;
    trustServerCertificate: boolean;
    nombreEmpresa?: string;
    usuario?: string;
    ip?: string;
};

export const ejecutarScriptBase = (data: SolicitudScriptBase) =>
    fetchApi("/crearbase/script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

// =========================================
// INSERTAR EMPRESA (BASE GENERAL)
// POST /api/crearbase/empresa
// =========================================
export const insertarEmpresa = (data: any) =>
    fetchApi("/crearbase/empresa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

// =========================================
// ACTUALIZAR EMPRESA
// PUT /api/crearbase/empresa
// =========================================
export const actualizarEmpresa = (data: any) =>
    fetchApi("/crearbase/empresa", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

// =========================================
// DESACTIVAR EMPRESA
// DELETE /api/crearbase/empresa/{nombre}
// =========================================
export const desactivarEmpresa = (nombreEmpresa: string) =>
    fetchApi(`/crearbase/empresa/${encodeURIComponent(nombreEmpresa)}`, {
        method: "DELETE"
    });

// =========================================
// VALIDAR SI EXISTE BASE
// GET /api/crearbase/existe-base?databaseName=
// =========================================
export const existeBase = (databaseName: string) =>
    fetchApi(
        `/crearbase/existe-base?databaseName=${encodeURIComponent(databaseName)}`
    );

// =========================================
// LISTAR EMPRESAS
// GET /api/crearbase/empresas
// =========================================
export const listarEmpresas = () =>
    fetchApi("/crearbase/empresas");

// =========================================
// EMPRESA EN TENANT (sin sesión activa)
// Usa xEmpresa como X-Empresa override
// =========================================

export const obtenerEmpresasEnTenant = (xEmpresa: string) =>
    fetchApi<any>("/empresas?nombre=", {}, xEmpresa);

export const insertarEmpresaEnTenant = (data: EmpresaAPI, xEmpresa: string) =>
    fetchApi<any>("/empresas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    }, xEmpresa);

export const actualizarEmpresaEnTenant = (data: EmpresaAPI, xEmpresa: string) =>
    fetchApi<any>("/empresas", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    }, xEmpresa);

// =========================================
// CARPETAS POR EMPRESA
// POST /api/crearbase/carpetas/{nombre}
// =========================================
export const crearCarpetasEmpresa = (nombreEmpresa: string) =>
    fetchApi<any>(`/crearbase/carpetas/${encodeURIComponent(nombreEmpresa)}`, {
        method: "POST"
    });

// =========================================
// ELIMINAR EMPRESA COMPLETA (carpetas + BD General)
// DELETE /api/crearbase/empresa-completa/{nombre}
// =========================================
export const eliminarEmpresaCompleta = (nombreEmpresa: string) =>
    fetchApi<any>(`/crearbase/empresa-completa/${encodeURIComponent(nombreEmpresa)}`, {
        method: "DELETE"
    });

// =========================================
// SUBIR ARCHIVO (LOGO O P12) POR EMPRESA
// POST /api/crearbase/subir-archivo
// =========================================
const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

export const subirArchivoEmpresa = async (
    empresa: string,
    tipo: "logo" | "p12",
    file: File
) => {
    const contenidoBase64 = await fileToBase64(file);
    return fetchApi<any>("/crearbase/subir-archivo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            empresa,
            tipo,
            nombreArchivo: file.name,
            contenidoBase64
        })
    });
};