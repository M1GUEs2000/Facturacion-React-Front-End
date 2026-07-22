import { FormaPago } from "../../types/formaPago";
import {
  inputClass,
  inputDisabledClass,
  fieldWrapperClass,
  labelClass
} from "../../styles/formStyles";

type FormaPagoFormProps = {
  editingMethod: FormaPago | null
}

export const FormaPagoForm = ({ editingMethod }: FormaPagoFormProps) => (
  <div className="flex flex-col gap-4">
    <div className={fieldWrapperClass}>
      <label className={labelClass}>Código SRI</label>
      <input
        name="code"
        defaultValue={editingMethod?.codigo ?? ""}
        placeholder="Ej: 01, 19, 20..."
        className={inputClass}
        required
      />
    </div>

    <div className={fieldWrapperClass}>
      <label className={labelClass}>Descripción</label>
      <input
        name="name"
        defaultValue={editingMethod?.formas ?? ""}
        placeholder="Nombre del método de pago..."
        readOnly={!!editingMethod}
        className={editingMethod ? inputDisabledClass : inputClass}
        required
      />
    </div>
  </div>
);
