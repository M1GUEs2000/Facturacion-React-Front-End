import React, { createContext } from "react";
import { toast, Toaster } from "sonner";

export const NotificationContext = createContext<any>(null);

export const NotificationProvider = ({ children }: any) => {
  const success = (mensaje: string) => {
    toast.success(mensaje);
  };

  const error = (mensaje: string) => {
    toast.error(mensaje);
  };

  const info = (mensaje: string) => {
    toast.info(mensaje);
  };

  return (
    <NotificationContext.Provider value={{ success, error, info }}>
      {children}

      <Toaster
        position="top-right"
        richColors
        closeButton
        expand
        duration={3000}
        toastOptions={{
          classNames: {
            toast: "text-md min-h-[70px] px-4 py-3",
            title: "text-md font-semibold",
            description: "text-base",
            closeButton: "scale-110"
          }
        }}
      />
    </NotificationContext.Provider>
  );
};