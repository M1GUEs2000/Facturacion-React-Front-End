import React from "react";
import { ArrowRight, User, KeyRound } from "lucide-react";
import { Modal } from "../../../components/common/Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mostrarOpcionesAdmin: boolean;
  setMostrarOpcionesAdmin: (v: boolean) => void;
  adminUsuario: string;
  setAdminUsuario: (v: string) => void;
  adminClave: string;
  setAdminClave: (v: string) => void;
  adminLoading: boolean;
  onSubmitAdmin: (e: React.FormEvent) => void;
}

export const ModalRegistroAdmin = ({
  isOpen,
  onClose,
  mostrarOpcionesAdmin,
  setMostrarOpcionesAdmin,
  adminUsuario,
  setAdminUsuario,
  adminClave,
  setAdminClave,
  adminLoading,
  onSubmitAdmin,
}: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Registrar nueva empresa">
      {!mostrarOpcionesAdmin ? (
        <div className="space-y-4 min-w-[420px]">
          <button
            type="button"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-4 text-left transition-all"
          >
            <div className="font-bold text-slate-900">Contactarse con administrador</div>
            <div className="text-sm text-slate-500 mt-1">Opción placeholder</div>
          </button>

          <button
            type="button"
            onClick={() => setMostrarOpcionesAdmin(true)}
            className="w-full rounded-2xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 p-4 text-left transition-all"
          >
            <div className="font-bold text-indigo-700">Opciones de administrador</div>
            <div className="text-sm text-indigo-500 mt-1">Ingresar como administrador</div>
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmitAdmin} className="space-y-4 min-w-[420px]">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Usuario administrador
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <User size={18} />
              </div>
              <input
                type="text"
                value={adminUsuario}
                onChange={(e) => setAdminUsuario(e.target.value)}
                placeholder="admin"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl outline-none transition-all text-slate-900 font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Clave administrador
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <KeyRound size={18} />
              </div>
              <input
                type="password"
                value={adminClave}
                onChange={(e) => setAdminClave(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl outline-none transition-all text-slate-900 font-medium"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setMostrarOpcionesAdmin(false)}
              className="w-full py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-2xl font-bold transition-all"
            >
              Volver
            </button>
            <button
              type="submit"
              disabled={adminLoading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {adminLoading ? "Ingresando..." : "Entrar"}
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
