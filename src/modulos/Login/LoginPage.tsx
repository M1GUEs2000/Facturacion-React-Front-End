import React, { useEffect, useState } from "react";
import { Store } from "lucide-react";
import { motion } from "motion/react";

import { useLogin } from "./useLogin";
import { useUsuariosGenerales } from "./useUsuariosGenerales";
import { useCrearBase } from "./useCrearBase";
import { useAdminEmpresas } from "./useAdminEmpresas";
import { useConfigurarEmpresa } from "./useConfigurarEmpresa";
import { useConfirm } from "../../components/notifications/useConfirm";

import { LoginForm } from "./components/LoginForm";
import { ModalRegistroAdmin } from "./modals/ModalRegistroAdmin";
import { ModalAdminEmpresas } from "./modals/ModalAdminEmpresas";
import { ModalEmpresaCreada } from "./modals/ModalEmpresaCreada";
import { ModalConfigurarEmpresa } from "./modals/ModalConfigurarEmpresa";
import { ModalCambiarCredenciales } from "./modals/ModalCambiarCredenciales";

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const { verificarEmpresaLogin, iniciarSesionEmpresa } = useLogin();
  const { confirm } = useConfirm();
  const { loginAdmin } = useUsuariosGenerales();
  const { ejecutarCrearBase } = useCrearBase();

  const {
    empresasUI,
    loadingEmpresas,
    modalEmpresaCreadaOpen,
    setModalEmpresaCreadaOpen,
    empresaRecienCreada,
    cargarEmpresas,
    handleCrearEmpresa,
    handleEditarEmpresa,
    handleEliminarEmpresa,
    handleEliminarEmpresaCompleta,
    convertirRowAEmpresaGeneral,
  } = useAdminEmpresas();

  const {
    modalGenerarScriptOpen,
    setModalGenerarScriptOpen,
    empresaSeleccionada,
    generandoScript,
    scriptGenerado,
    empresaTenant,
    loadingEmpresaTenant,
    guardandoEmpresa,
    empresaTenantExiste,
    formKey,
    archivoP12,
    setArchivoP12,
    archivoLogo,
    setArchivoLogo,
    abrirConfigurarEmpresa,
    handleGenerarScript,
    handleGuardarEmpresaTenant,
  } = useConfigurarEmpresa();

  // Login form state
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarCredenciales, setMostrarCredenciales] = useState(false);
  const [loading, setLoading] = useState(false);

  // Modal registro admin state
  const [modalRegistroOpen, setModalRegistroOpen] = useState(false);
  const [mostrarOpcionesAdmin, setMostrarOpcionesAdmin] = useState(false);
  const [adminUsuario, setAdminUsuario] = useState("");
  const [adminClave, setAdminClave] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);

  // Modal empresas state
  const [modalEmpresasOpen, setModalEmpresasOpen] = useState(false);

  // Modal cambiar credenciales state
  const [modalCambiarCredencialesOpen, setModalCambiarCredencialesOpen] = useState(false);

  useEffect(() => {
    if (modalEmpresasOpen) {
      cargarEmpresas();
    }
  }, [modalEmpresasOpen]);

  // ==========================================
  // LOGIN HANDLERS
  // ==========================================

  const handleContinuarEmpresa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!empresa.trim()) return;
    try {
      setLoading(true);
      const res: any = await verificarEmpresaLogin({ empresa: empresa.trim() });
      if (!res?.exito) return;
      setMostrarCredenciales(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!empresa.trim() || !email.trim() || !password.trim()) return;
    try {
      setLoading(true);
      const res: any = await iniciarSesionEmpresa({
        empresa: empresa.trim(),
        usuario: email.trim(),
        claveIngreso: password.trim(),
      });
      if (!res?.exito) return;

      if (res?.data?.debeCambiarCredenciales) {
        const confirmar = await confirm({
          title: "¡Cambia tus credenciales!",
          text: "Tu cuenta aún usa las credenciales por defecto. Por seguridad, te recomendamos cambiarlas ahora.",
          icon: "warning",
          confirmText: "Cambiar ahora",
          cancelText: "Más tarde",
          confirmButtonColor: "#4f46e5"
        });

        if (confirmar) {
          setModalCambiarCredencialesOpen(true);
          return;
        }
      }

      onLogin();
    } finally {
      setLoading(false);
    }
  };

  const handleCambiarEmpresa = () => {
    setMostrarCredenciales(false);
    setEmail("");
    setPassword("");
  };

  // ==========================================
  // ADMIN HANDLERS
  // ==========================================

  const handleAbrirRegistroEmpresa = () => {
    setModalRegistroOpen(true);
    setMostrarOpcionesAdmin(false);
    setAdminUsuario("");
    setAdminClave("");
  };

  const handleCerrarRegistroEmpresa = () => {
    setModalRegistroOpen(false);
    setMostrarOpcionesAdmin(false);
    setAdminUsuario("");
    setAdminClave("");
  };

  const handleIngresarAdministrador = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUsuario.trim() || !adminClave.trim()) return;
    try {
      setAdminLoading(true);
      const res: any = await loginAdmin({
        nombreUsuario: adminUsuario.trim(),
        contrasena: adminClave.trim(),
      });
      if (!res?.exito) return;
      setModalRegistroOpen(false);
      setModalEmpresasOpen(true);
    } finally {
      setAdminLoading(false);
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
            <div className="p-8 pb-6 text-center">
              <div className="inline-flex items-center justify-center size-16 bg-indigo-600 rounded-2xl text-white mb-6 shadow-lg shadow-indigo-200">
                <Store size={32} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">TuNegocio</h1>
              <p className="text-slate-500 font-medium">Bienvenido de nuevo. Por favor, inicia sesión.</p>
            </div>

            <LoginForm
              empresa={empresa}
              setEmpresa={setEmpresa}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              mostrarCredenciales={mostrarCredenciales}
              loading={loading}
              onContinuarEmpresa={handleContinuarEmpresa}
              onSubmit={handleSubmit}
              onCambiarEmpresa={handleCambiarEmpresa}
              onAbrirRegistro={handleAbrirRegistroEmpresa}
            />
          </div>

          <div className="mt-8 text-center text-slate-400 text-xs font-medium uppercase tracking-widest">
            &copy; 2026 TuNegocio Software. Todos los derechos reservados.
          </div>
        </motion.div>
      </div>

      <ModalRegistroAdmin
        isOpen={modalRegistroOpen}
        onClose={handleCerrarRegistroEmpresa}
        mostrarOpcionesAdmin={mostrarOpcionesAdmin}
        setMostrarOpcionesAdmin={setMostrarOpcionesAdmin}
        adminUsuario={adminUsuario}
        setAdminUsuario={setAdminUsuario}
        adminClave={adminClave}
        setAdminClave={setAdminClave}
        adminLoading={adminLoading}
        onSubmitAdmin={handleIngresarAdministrador}
      />

      <ModalAdminEmpresas
        isOpen={modalEmpresasOpen}
        onClose={() => setModalEmpresasOpen(false)}
        empresasUI={empresasUI}
        loadingEmpresas={loadingEmpresas}
        onCrear={handleCrearEmpresa}
        onEditar={handleEditarEmpresa}
        onEliminar={handleEliminarEmpresa}
        onEliminarCompleto={handleEliminarEmpresaCompleta}
        onSeleccionarEmpresa={(row) => abrirConfigurarEmpresa(convertirRowAEmpresaGeneral(row))}
      />

      <ModalEmpresaCreada
        isOpen={modalEmpresaCreadaOpen}
        onClose={() => setModalEmpresaCreadaOpen(false)}
        empresa={empresaRecienCreada}
      />

      <ModalConfigurarEmpresa
        isOpen={modalGenerarScriptOpen}
        onClose={() => setModalGenerarScriptOpen(false)}
        empresaSeleccionada={empresaSeleccionada}
        generandoScript={generandoScript}
        scriptGenerado={scriptGenerado}
        onGenerarScript={() => handleGenerarScript(ejecutarCrearBase)}
        empresaTenant={empresaTenant}
        loadingEmpresaTenant={loadingEmpresaTenant}
        guardandoEmpresa={guardandoEmpresa}
        empresaTenantExiste={empresaTenantExiste}
        formKey={formKey}
        archivoP12={archivoP12}
        setArchivoP12={setArchivoP12}
        archivoLogo={archivoLogo}
        setArchivoLogo={setArchivoLogo}
        onGuardarEmpresaTenant={handleGuardarEmpresaTenant}
      />

      <ModalCambiarCredenciales
        isOpen={modalCambiarCredencialesOpen}
        onSuccess={() => {
          setModalCambiarCredencialesOpen(false);
          onLogin();
        }}
        onClose={() => {
          setModalCambiarCredencialesOpen(false);
          onLogin();
        }}
      />
    </>
  );
};
