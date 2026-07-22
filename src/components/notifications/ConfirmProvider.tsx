import React, { createContext } from "react";
import Swal, { SweetAlertIcon } from "sweetalert2";

type ConfirmOptions = {
  title: string;
  text?: string;
  icon?: SweetAlertIcon;
  confirmText?: string;
  cancelText?: string;
  confirmButtonColor?: string;
  cancelButtonColor?: string;
};

type ConfirmContextType = {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
};

export const ConfirmContext = createContext<ConfirmContextType | null>(null);

export const ConfirmProvider = ({ children }: any) => {
  const confirm = async ({
    title,
    text = "",
    icon = "question",
    confirmText = "Sí",
    cancelText = "No",
    confirmButtonColor = "#2563eb",
    cancelButtonColor = "#64748b"
  }: ConfirmOptions): Promise<boolean> => {
    const result = await Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      reverseButtons: false,
      focusCancel: true,
      confirmButtonColor,
      cancelButtonColor,
      customClass: {
        popup: "rounded-2xl",
        title: "text-lg font-bold text-slate-800",
        htmlContainer: "text-sm text-slate-500",
        confirmButton: "rounded-lg px-4 py-2",
        cancelButton: "rounded-lg px-4 py-2"
      }
    });

    return result.isConfirmed;
  };

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
    </ConfirmContext.Provider>
  );
};