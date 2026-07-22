import React from "react";
import { FileCode2, Loader2 } from "lucide-react";
import { Modal } from "../../../components/common/Modal";
import type { EmpresaGeneral } from "../loginTypes";
import type { EmpresaAPI } from "../../../types/empresa";
import {
  inputClass,
  inputDisabledClass,
  comboClass,
  fieldWrapperClass,
  labelClass,
} from "../../../styles/formStyles";

const DatoEmpresa = ({ label, value }: { label: string; value?: string | boolean | null }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-3">
    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">{label}</div>
    <div className="text-sm font-semibold text-slate-900 break-all">
      {value != null && value !== "" ? String(value) : <span className="text-slate-300">—</span>}
    </div>
  </div>
);

interface Props {
  isOpen: boolean;
  onClose: () => void;
  empresaSeleccionada: EmpresaGeneral | null;
  generandoScript: boolean;
  scriptGenerado: boolean;
  onGenerarScript: () => void;
  empresaTenant: Partial<EmpresaAPI> | null;
  loadingEmpresaTenant: boolean;
  guardandoEmpresa: boolean;
  empresaTenantExiste: boolean;
  formKey: number;
  archivoP12: File | null;
  setArchivoP12: (f: File | null) => void;
  archivoLogo: File | null;
  setArchivoLogo: (f: File | null) => void;
  onGuardarEmpresaTenant: (e: React.FormEvent<HTMLFormElement>) => void;
}

export const ModalConfigurarEmpresa = ({
  isOpen,
  onClose,
  empresaSeleccionada,
  generandoScript,
  scriptGenerado,
  onGenerarScript,
  empresaTenant,
  loadingEmpresaTenant,
  guardandoEmpresa,
  empresaTenantExiste,
  formKey,
  archivoP12,
  setArchivoP12,
  archivoLogo,
  setArchivoLogo,
  onGuardarEmpresaTenant,
}: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Configurar empresa">
      {loadingEmpresaTenant ? (
        <div className="w-[700px] p-12 text-center">
          <Loader2 className="animate-spin mx-auto text-slate-400" size={32} />
        </div>
      ) : <div className="w-[700px] space-y-6">

        {/* Sección: Base de datos */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Base de datos</div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
            <div className="text-lg font-black text-slate-900">
              {empresaSeleccionada?.nombreEmpresa || "-"}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <DatoEmpresa label="Servidor" value={empresaSeleccionada?.serverName} />
              <DatoEmpresa label="Base de datos" value={empresaSeleccionada?.databaseName} />
              <DatoEmpresa label="Usuario DB" value={empresaSeleccionada?.dbUser} />
              <DatoEmpresa
                label="TrustServerCertificate"
                value={empresaSeleccionada?.trustServerCertificate ? "Sí" : "No"}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onGenerarScript}
            disabled={generandoScript || empresaTenantExiste}
            className="w-full py-3 bg-slate-700 hover:bg-slate-800 text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            title={empresaTenantExiste ? "Esta empresa ya tiene su base configurada" : undefined}
          >
            <FileCode2 size={18} />
            {generandoScript
              ? "Generando..."
              : empresaTenantExiste
                ? "Base ya configurada"
                : "Generar script de tablas"}
          </button>
        </div>

        <div className="border-t border-slate-200" />

        {/* Sección: Datos de la empresa — solo visible tras generar el script */}
        {!scriptGenerado && (
          <p className="text-sm text-slate-400 text-center py-2">
            Genera la estructura de la base para configurar los datos de la empresa.
          </p>
        )}
        {scriptGenerado && <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Datos de la empresa
            </div>
            {loadingEmpresaTenant && <span className="text-xs text-slate-400">Cargando...</span>}
            {!loadingEmpresaTenant && (
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  empresaTenantExiste
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {empresaTenantExiste ? "Registro existente" : "Nuevo registro"}
              </span>
            )}
          </div>

          {!loadingEmpresaTenant && (
            <form key={formKey} onSubmit={onGuardarEmpresaTenant} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Nombre</label>
                  <input
                    name="nombre"
                    defaultValue={empresaSeleccionada?.nombreEmpresa ?? ""}
                    disabled
                    className={inputDisabledClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Usuario</label>
                  <input
                    name="usuarioLogin"
                    defaultValue={empresaTenant?.usuarioLogin ?? "admin"}
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>RUC</label>
                  <input
                    name="ruc"
                    defaultValue={empresaTenant?.ruc ?? ""}
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Dirección</label>
                  <input
                    name="direccion"
                    defaultValue={empresaTenant?.direccion ?? ""}
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Teléfono</label>
                  <input
                    name="telefono"
                    defaultValue={empresaTenant?.telefono ?? ""}
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Propietario</label>
                  <input
                    name="propietario"
                    defaultValue={empresaTenant?.propietario ?? ""}
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Email</label>
                  <input
                    name="email"
                    defaultValue={empresaTenant?.email ?? ""}
                    className={inputClass}
                  />
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Facturación</label>
                  <select
                    name="facturacion"
                    defaultValue={empresaTenant?.facturacion ?? "SI"}
                    className={comboClass}
                  >
                    <option value="SI">Sí</option>
                    <option value="NO">No</option>
                  </select>
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Impresión</label>
                  <select
                    name="impresion"
                    defaultValue={empresaTenant?.impresion ?? "SI"}
                    className={comboClass}
                  >
                    <option value="SI">Sí</option>
                    <option value="NO">No</option>
                  </select>
                </div>

                <div className={fieldWrapperClass}>
                  <label className={labelClass}>Estado RUC</label>
                  <select
                    name="estadoRuc"
                    defaultValue={empresaTenant?.estadoRuc ?? "ACTIVO"}
                    className={comboClass}
                  >
                    <option value="ACTIVO">Activo</option>
                    <option value="INACTIVO">Inactivo</option>
                  </select>
                </div>

              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Claves de acceso
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Clave Ingreso</label>
                    <input
                      name="claveIngreso"
                      defaultValue={empresaTenant?.claveIngreso ?? "admin12345"}
                      className={inputClass}
                    />
                  </div>

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Clave Totales</label>
                    <input
                      name="claveTotales"
                      defaultValue={empresaTenant?.claveTotales ?? ""}
                      className={inputClass}
                    />
                  </div>

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Clave Eliminar</label>
                    <input
                      name="claveEliminar"
                      defaultValue={empresaTenant?.claveEliminar ?? ""}
                      className={inputClass}
                    />
                  </div>

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Clave Consulta</label>
                    <input
                      name="claveConsulta"
                      defaultValue={empresaTenant?.claveConsulta ?? ""}
                      className={inputClass}
                    />
                  </div>

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Clave Tabla</label>
                    <input
                      name="claveTabla"
                      defaultValue={empresaTenant?.claveTabla ?? ""}
                      className={inputClass}
                    />
                  </div>

                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Facturación electrónica
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Archivo P12</label>
                    <input type="hidden" name="ubicacionArchivoP12_actual" value={empresaTenant?.ubicacionArchivoP12 ?? ""} />
                    <input
                      type="file"
                      accept=".p12,.pfx"
                      onChange={(e) => setArchivoP12(e.target.files?.[0] ?? null)}
                      className={inputClass}
                    />
                    {(archivoP12?.name || empresaTenant?.ubicacionArchivoP12) && (
                      <span className="text-xs text-slate-500 mt-1">
                        {archivoP12 ? `Seleccionado: ${archivoP12.name}` : `Actual: ${empresaTenant?.ubicacionArchivoP12}`}
                      </span>
                    )}
                  </div>

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Contraseña certificado</label>
                    <input
                      name="contrasena"
                      defaultValue={empresaTenant?.contrasena ?? ""}
                      className={inputClass}
                    />
                  </div>

                  <div className={fieldWrapperClass}>
                    <label className={labelClass}>Logo empresa</label>
                    <input type="hidden" name="imagen_actual" value={empresaTenant?.imagen ?? ""} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setArchivoLogo(e.target.files?.[0] ?? null)}
                      className={inputClass}
                    />
                    {(archivoLogo?.name || empresaTenant?.imagen) && (
                      <span className="text-xs text-slate-500 mt-1">
                        {archivoLogo ? `Seleccionado: ${archivoLogo.name}` : `Actual: ${empresaTenant?.imagen}`}
                      </span>
                    )}
                  </div>

                </div>
              </div>

              <button
                type="submit"
                disabled={guardandoEmpresa}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {guardandoEmpresa
                  ? "Guardando..."
                  : empresaTenantExiste
                    ? "Actualizar empresa"
                    : "Crear empresa"}
              </button>
            </form>
          )}
        </div>}
      </div>}
    </Modal>
  );
};
