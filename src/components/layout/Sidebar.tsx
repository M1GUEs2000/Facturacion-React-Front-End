import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Store,
  Receipt,
  ChevronDown,
  ChevronLeft,
  Search,
  Settings,
  CreditCard,
  FileText,
  Users,
  Truck,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  onLogout: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

export const Sidebar = ({
  onLogout,
  collapsed,
  onToggleCollapsed
}: SidebarProps) => {
  const [isFuncionesOpen, setIsFuncionesOpen] = useState(true);
  const [isConsultasOpen, setIsConsultasOpen] = useState(true);
  const navigate = useNavigate();
  const empresa = localStorage.getItem("empresa") || "Empresa";

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `w-full flex items-center rounded-lg transition-colors ${
      collapsed
        ? 'justify-center px-2 py-3'
        : 'gap-3 px-3 py-2'
    } text-sm font-medium ${
      isActive
        ? 'bg-indigo-600/10 text-indigo-600'
        : 'text-slate-700 hover:bg-slate-100'
    }`;

  const subNavItemClass = ({ isActive }: { isActive: boolean }) =>
    `w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
      isActive
        ? 'text-indigo-600 font-semibold'
        : 'text-slate-600 hover:text-indigo-600'
    }`;

  return (
    <aside
      className={`shrink-0 border-r border-slate-200 bg-white overflow-y-auto flex flex-col transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className={`${collapsed ? 'p-3' : 'p-6'}`}>
        <div className={`flex items-center ${collapsed ? 'justify-center mb-6' : 'justify-between mb-8'}`}>
          <div
            className={`flex items-center cursor-pointer ${collapsed ? 'justify-center' : 'gap-3'}`}
            onClick={() => navigate('/')}
          >
            <div className="size-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shrink-0">
              <Store size={24} />
            </div>

            {!collapsed && (
              <div>
                <h1 className="text-lg font-bold leading-none">{empresa}</h1>
                <p className="text-xs text-slate-500">Administración</p>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              title="Replegar sidebar"
            >
              <ChevronLeft size={18} />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center mb-6">
            <button
              type="button"
              onClick={onToggleCollapsed}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              title="Expandir sidebar"
            >
              <motion.div
                animate={{ rotate: 180 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronLeft size={18} />
              </motion.div>
            </button>
          </div>
        )}

        <nav className="space-y-1">
          <div>
            <button
              onClick={() => !collapsed && setIsFuncionesOpen(!isFuncionesOpen)}
              className={`w-full flex items-center rounded-lg transition-colors text-sm font-medium text-slate-700 hover:bg-slate-100 ${
                collapsed ? 'justify-center px-2 py-3' : 'justify-between px-3 py-2'
              }`}
              title={collapsed ? 'Funciones' : undefined}
            >
              <div className={`flex items-center ${collapsed ? '' : 'gap-3'}`}>
                <Receipt size={20} />
                {!collapsed && <span>Funciones</span>}
              </div>

              {!collapsed && (
                <motion.div
                  animate={{ rotate: isFuncionesOpen ? 0 : -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={18} />
                </motion.div>
              )}
            </button>

            {!collapsed && (
              <AnimatePresence initial={false}>
                {isFuncionesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-1 ml-9 space-y-1">
                      <NavLink to="/pos" className={subNavItemClass}>
                        Facturas (POS)
                      </NavLink>
                      <NavLink to="/notas-credito" className={subNavItemClass}>
                        Notas de Crédito
                      </NavLink>
                      <NavLink to="/retenciones" className={subNavItemClass}>
                        Retenciones
                      </NavLink>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          <div>
            <button
              onClick={() => !collapsed && setIsConsultasOpen(!isConsultasOpen)}
              className={`w-full flex items-center rounded-lg transition-colors text-sm font-medium text-slate-700 hover:bg-slate-100 ${
                collapsed ? 'justify-center px-2 py-3' : 'justify-between px-3 py-2'
              }`}
              title={collapsed ? 'Consultas' : undefined}
            >
              <div className={`flex items-center ${collapsed ? '' : 'gap-3'}`}>
                <Search size={20} />
                {!collapsed && <span>Consultas</span>}
              </div>

              {!collapsed && (
                <motion.div
                  animate={{ rotate: isConsultasOpen ? 0 : -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={18} />
                </motion.div>
              )}
            </button>

            {!collapsed && (
              <AnimatePresence initial={false}>
                {isConsultasOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-1 ml-9 space-y-1">
                      <NavLink to="/documentos" className={subNavItemClass}>
                        <FileText size={14} /> Documentos
                      </NavLink>
                      <NavLink to="/clientes" className={subNavItemClass}>
                        <Users size={14} /> Clientes
                      </NavLink>
                      <NavLink to="/proveedores" className={subNavItemClass}>
                        <Truck size={14} /> Proveedores
                      </NavLink>
                      <NavLink to="/productos" className={subNavItemClass}>
                        <Store size={14} /> Productos
                      </NavLink>
                      <NavLink to="/formas-pago" className={subNavItemClass}>
                        <CreditCard size={14} /> Formas de Pago
                      </NavLink>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          <NavLink
            to="/configuracion"
            className={navItemClass}
            title={collapsed ? 'Configuración' : undefined}
          >
            <Settings size={20} />
            {!collapsed && <span>Configuración</span>}
          </NavLink>
        </nav>
      </div>

      <div className={`${collapsed ? 'p-3' : 'p-6'} mt-auto border-t border-slate-100`}>
        <button
          onClick={onLogout}
          className={`w-full flex items-center text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all group ${
            collapsed
              ? 'justify-center px-2 py-3'
              : 'gap-3 px-3 py-3'
          }`}
          title={collapsed ? 'Cerrar Sesión' : undefined}
        >
          <div className="size-8 bg-red-100 text-red-600 rounded-lg flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all shrink-0">
            <LogOut size={18} />
          </div>
          {!collapsed && <span>Cerrar Sesión</span>}
        </button>
      </div>
    </aside>
  );
};