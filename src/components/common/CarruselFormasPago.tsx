import React from "react";
import { CreditCard, Banknote, Landmark } from "lucide-react";

import { useFormasPago } from "../../modulos/FormasPago/useFormaPago";
import { FormaPago } from "../../types/formaPago";

type Props = {
  value?: string;
  onChange?: (forma: string) => void;
};

export const CarruselFormasPago = ({ value, onChange }: Props) => {

  const { formasPago, loading } = useFormasPago();

  const [selected, setSelected] = React.useState<string | undefined>(value);

  const handleSelect = (forma: FormaPago) => {

    const id = forma.formas;

    setSelected(id);

    if (onChange) {
      onChange(id);
    }
  };

  // ======================================================
  // ICONOS POR TIPO
  // ======================================================

  const getIcon = (nombre: string) => {

    const n = nombre.toLowerCase();

    if (n.includes("efectivo")) return <Banknote size={18} />;
    if (n.includes("tarjeta")) return <CreditCard size={18} />;
    if (n.includes("transferencia")) return <Landmark size={18} />;

    return <CreditCard size={18} />;
  };

  if (loading) {
    return (
      <div className="flex gap-3">
        <div className="text-slate-400 text-sm">Cargando formas de pago...</div>
      </div>
    );
  }

  return (

    <div className="flex gap-3 overflow-x-auto">

      {formasPago.map((forma) => {

        const id = forma.formas;

        const active = selected === id;

        return (

          <button
            key={id}
            onClick={() => handleSelect(forma)}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-xl border
              transition-all duration-200 whitespace-nowrap
              ${
                active
                  ? "bg-blue-600 text-white border-blue-600 shadow"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }
            `}
          >

            {getIcon(forma.formas)}

            {forma.formas}

          </button>

        );

      })}

    </div>

  );

};