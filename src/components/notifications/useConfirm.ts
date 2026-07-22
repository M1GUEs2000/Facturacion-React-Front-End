import { useContext } from "react";
import { ConfirmContext } from "./ConfirmProvider";

export const useConfirm = () => {
  const context = useContext(ConfirmContext);

  if (!context) {
    throw new Error("useConfirm debe usarse dentro de ConfirmProvider");
  }

  return context;
};