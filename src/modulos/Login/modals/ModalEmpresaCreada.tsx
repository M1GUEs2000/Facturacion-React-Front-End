import React from "react";
import { Modal } from "../../../components/common/Modal";
import type { EmpresaGeneral } from "../loginTypes";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  empresa: EmpresaGeneral | null;
}

const DatoEmpresa = ({ label, value }: { label: string; value?: string | boolean | null }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-3">
    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">{label}</div>
    <div className="text-sm font-semibold text-slate-900 break-all">
      {value != null && value !== "" ? String(value) : <span className="text-slate-300">—</span>}
    </div>
  </div>
);

export const ModalEmpresaCreada = ({ isOpen, onClose, empresa }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Datos de la empresa añadida">
      <div className="min-w-[520px] space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <DatoEmpresa label="Nombre empresa" value={empresa?.nombreEmpresa} />
          <DatoEmpresa label="Código empresa" value={empresa?.codigoEmpresa} />
          <DatoEmpresa label="Provider" value={empresa?.provider} />
          <DatoEmpresa label="Server name" value={empresa?.serverName} />
          <DatoEmpresa label="Database name" value={empresa?.databaseName} />
          <DatoEmpresa label="DB User" value={empresa?.dbUser} />
          <DatoEmpresa label="DB Password" value={empresa?.dbPassword} />
          <DatoEmpresa label="TrustServerCertificate" value={empresa?.trustServerCertificate ? "Sí" : "No"} />
          <DatoEmpresa label="Estado" value={empresa?.activa ? "Activa" : "Inactiva"} />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold"
        >
          Cerrar
        </button>
      </div>
    </Modal>
  );
};
