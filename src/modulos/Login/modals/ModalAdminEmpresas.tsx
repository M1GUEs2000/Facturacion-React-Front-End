import React from "react";
import { TerminalSquare, Trash2 } from "lucide-react";
import { Modal } from "../../../components/common/Modal";
import { CrudPage } from "../../../components/crud/CrudPage";
import type { EmpresaGeneral, EmpresaUI } from "../loginTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  empresasUI: EmpresaUI[];
  loadingEmpresas: boolean;
  onCrear: (data: EmpresaGeneral) => Promise<any>;
  onEditar: (data: EmpresaGeneral) => Promise<any>;
  onEliminar: (data: { nombreEmpresa: string }) => Promise<any>;
  onEliminarCompleto: (nombreEmpresa: string) => Promise<any>;
  onSeleccionarEmpresa: (row: EmpresaUI) => void;
}

export const ModalAdminEmpresas = ({
  isOpen,
  onClose,
  empresasUI,
  loadingEmpresas,
  onCrear,
  onEditar,
  onEliminar,
  onEliminarCompleto,
  onSeleccionarEmpresa,
}: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Administración de empresas">
      <div className="w-[1400px] max-w-none min-w-[1100px] h-[80vh] overflow-x-auto overflow-y-auto">
        <CrudPage<EmpresaUI>
          title="Empresas"
          description="Administra la base general de empresas registradas."
          data={empresasUI}
          loading={loadingEmpresas}
          keyField="nombreEmpresa"
          columns={[
            { key: "nombreEmpresa", label: "Empresa", variant: "cliente" },
            { key: "codigoEmpresa", label: "Código" },
            { key: "databaseName", label: "Base de datos" },
            { key: "serverName", label: "Servidor" },
            { key: "dbUser", label: "Usuario DB" },
            { key: "activa", label: "Estado" },
            { key: "generarScript", label: "Script" },
          ]}
          createItem={(data) => onCrear(data)}
          updateItem={(data) => onEditar(data)}
          deleteItem={(data) => onEliminar(data)}
          deleteResolver={(row) => ({ nombreEmpresa: row.nombreEmpresa })}
          renderForm={(editingEmpresa) => (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Nombre empresa</label>
                  <input
                    name="nombreEmpresa"
                    defaultValue={editingEmpresa?.nombreEmpresa ?? ""}
                    placeholder="Ej: Mi Empresa"
                    readOnly={!!editingEmpresa}
                    className={`w-full p-2.5 rounded-lg text-sm outline-none ${
                      editingEmpresa
                        ? "bg-slate-100 text-slate-500 cursor-not-allowed"
                        : "bg-slate-50 focus:ring-2 focus:ring-indigo-600"
                    }`}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Código empresa</label>
                  <input
                    name="codigoEmpresa"
                    defaultValue={editingEmpresa?.codigoEmpresa ?? ""}
                    placeholder="EMP001"
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Provider</label>
                <input
                  name="provider"
                  defaultValue={editingEmpresa?.provider ?? "SQL"}
                  placeholder="SQL"
                  className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Server name</label>
                  <input
                    name="serverName"
                    defaultValue={editingEmpresa?.serverName ?? "92.204.64.145"}
                    placeholder="92.204.64.145"
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Database name</label>
                  <input
                    name="databaseName"
                    defaultValue={editingEmpresa?.databaseName ?? ""}
                    placeholder="BaseEmpresa"
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">DB User</label>
                  <input
                    name="dbUser"
                    defaultValue={editingEmpresa?.dbUser ?? ""}
                    placeholder="sa"
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">DB Password</label>
                  <input
                    name="dbPassword"
                    defaultValue={editingEmpresa?.dbPassword ?? "Admin2026*"}
                    placeholder="Admin2026*"
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">TrustServerCertificate</label>
                  <select
                    name="trustServerCertificate"
                    defaultValue={editingEmpresa?.trustServerCertificate ?? "Sí"}
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                  >
                    <option value="Sí">Sí</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Estado</label>
                  <select
                    name="activa"
                    defaultValue={editingEmpresa?.activa ?? "Activa"}
                    className="w-full p-2.5 bg-slate-50 rounded-lg focus:ring-2 focus:ring-indigo-600 text-sm outline-none"
                  >
                    <option value="Activa">Activa</option>
                    <option value="Inactiva">Inactiva</option>
                  </select>
                </div>
              </div>
            </>
          )}
          buildPayload={(form) => {
            const formData = new FormData(form);
            const payload: EmpresaGeneral = {
              nombreEmpresa: (formData.get("nombreEmpresa") as string)?.trim(),
              codigoEmpresa: (formData.get("codigoEmpresa") as string)?.trim(),
              provider: (formData.get("provider") as string)?.trim(),
              serverName: (formData.get("serverName") as string)?.trim(),
              databaseName: (formData.get("databaseName") as string)?.trim(),
              dbUser: (formData.get("dbUser") as string)?.trim(),
              dbPassword: (formData.get("dbPassword") as string)?.trim(),
              trustServerCertificate: ((formData.get("trustServerCertificate") as string) ?? "").trim() === "Sí",
              activa: ((formData.get("activa") as string) ?? "").trim() === "Activa",
            };
            return payload;
          }}
          renderCell={(row, column) => {
            if (column.key === "nombreEmpresa") {
              return <span className="font-semibold text-slate-800">{row.nombreEmpresa}</span>;
            }

            if (column.key === "generarScript") {
              const inactiva = row.activa === "Inactiva";
              return (
                <div className="flex items-center gap-1">
                  {!inactiva && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onSeleccionarEmpresa(row); }}
                      className="inline-flex items-center justify-center rounded-lg p-2 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-800 transition-all"
                      title={`Configurar ${row.nombreEmpresa}`}
                    >
                      <TerminalSquare size={18} />
                    </button>
                  )}
                  {inactiva && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onEliminarCompleto(row.nombreEmpresa); }}
                      className="inline-flex items-center justify-center rounded-lg p-2 text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-all"
                      title={`Eliminar ${row.nombreEmpresa} completamente`}
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              );
            }

            if (column.key === "activa") {
              const isActive = row.activa === "Activa";
              return (
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                    isActive ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {row.activa}
                </span>
              );
            }

            return (row as any)[column.key];
          }}
        />
      </div>
    </Modal>
  );
};
