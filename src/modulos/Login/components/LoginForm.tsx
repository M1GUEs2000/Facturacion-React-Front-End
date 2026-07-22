import React from "react";
import { Building2, Mail, Lock, ArrowRight } from "lucide-react";

interface Props {
  empresa: string;
  setEmpresa: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  mostrarCredenciales: boolean;
  loading: boolean;
  onContinuarEmpresa: (e: React.FormEvent) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCambiarEmpresa: () => void;
  onAbrirRegistro: () => void;
}

export const LoginForm = ({
  empresa,
  setEmpresa,
  email,
  setEmail,
  password,
  setPassword,
  mostrarCredenciales,
  loading,
  onContinuarEmpresa,
  onSubmit,
  onCambiarEmpresa,
  onAbrirRegistro,
}: Props) => {
  if (!mostrarCredenciales) {
    return (
      <form onSubmit={onContinuarEmpresa} className="p-8 pt-0 space-y-5">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            Ingrese su empresa
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Building2 size={18} />
            </div>
            <input
              type="text"
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              placeholder="Nombre de la empresa"
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl outline-none transition-all text-slate-900 font-medium"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? "Validando..." : "Continuar"}
          <ArrowRight size={20} />
        </button>

        <button
          type="button"
          onClick={onAbrirRegistro}
          className="w-full py-3 text-indigo-600 hover:text-indigo-700 font-bold transition-all"
        >
          Registrar nueva empresa
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="p-8 pt-0 space-y-5">
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
          Empresa
        </label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Building2 size={18} />
          </div>
          <input
            type="text"
            value={empresa}
            readOnly
            className="w-full pl-12 pr-4 py-3.5 bg-slate-100 border-2 border-transparent rounded-2xl outline-none transition-all text-slate-900 font-medium cursor-not-allowed"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
          Usuario
        </label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Mail size={18} />
          </div>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin"
            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl outline-none transition-all text-slate-900 font-medium"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
          Contraseña
        </label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Lock size={18} />
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-indigo-600 focus:bg-white rounded-2xl outline-none transition-all text-slate-900 font-medium"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCambiarEmpresa}
          disabled={loading}
          className="w-full py-4 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-2xl font-bold transition-all transform active:scale-[0.98] disabled:opacity-60"
        >
          Cambiar empresa
        </button>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? "Ingresando..." : "Iniciar Sesión"}
          <ArrowRight size={20} />
        </button>
      </div>
    </form>
  );
};
