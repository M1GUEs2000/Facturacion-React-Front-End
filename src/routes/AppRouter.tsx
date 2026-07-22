import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { LoginPage } from '../modulos/Login/LoginPage';
import { FacturasPage } from '../modulos/Facturas/FacturasPage';
import { ProductosPage } from '../modulos/Productos/ProductosPage';
import { ClientesPage } from '../modulos/Clientes/ClientesPage';
import { ProveedoresPage } from '../modulos/Proveedores/ProveedoresPage';
import { AnaliticaPage } from '../modulos/Analitica/AnaliticaPage';
import { DocumentosPage } from '../modulos/Documentos/DocumentosPage';
import { NotasCreditoPage } from '../modulos/NotasCredito/NotasCreditoPage';
import { RetencionesPage } from '../modulos/Retenciones/RetencionesPage';
import { FormasPagoPage } from '../modulos/FormasPago/FormasPagoPage';
import { ConfiguracionPage } from '../modulos/Configuracion/ConfiguracionPage';

// Placeholder components for views not yet refactored
const Placeholder = ({ name }: { name: string }) => (
  <div className="p-8 text-slate-500">Vista de {name} en construcción...</div>
);

export const AppRouter = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("usuario")
  );

  const handleLogin = () => setIsLoggedIn(true);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("empresa");
    localStorage.removeItem("usuario");
    localStorage.removeItem("ip");
    setIsLoggedIn(false);
  }, []);

  useEffect(() => {
    const onSessionExpired = () => handleLogout();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "usuario" && !e.newValue) {
        handleLogout();
      }
    };

    window.addEventListener("session-expired", onSessionExpired);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("session-expired", onSessionExpired);
      window.removeEventListener("storage", onStorage);
    };
  }, [handleLogout]);

  return (

    <BrowserRouter>

      <Routes>

        {!isLoggedIn ? (

          <Route path="*" element={<LoginPage onLogin={handleLogin} />} />

        ) : (

          <Route element={<AppLayout onLogout={handleLogout} />}>

            <Route index element={<Navigate to="/pos" replace />} />

            <Route path="/pos" element={<FacturasPage />} />

            <Route path="/productos" element={<ProductosPage />} />

            <Route path="/clientes" element={<ClientesPage />} />

            <Route path="/proveedores" element={<ProveedoresPage />} />

            <Route path="/analitica" element={<AnaliticaPage />} />

            <Route path="/documentos" element={<DocumentosPage />} />

            <Route path="/notas-credito" element={<NotasCreditoPage />} />

            <Route path="/retenciones" element={<RetencionesPage />} />

            <Route path="/formas-pago" element={<FormasPagoPage />} />

            <Route path="/configuracion" element={<ConfiguracionPage />} />

            <Route path="*" element={<Navigate to="/pos" replace />} />

          </Route>

        )}

      </Routes>

    </BrowserRouter>

  );

};