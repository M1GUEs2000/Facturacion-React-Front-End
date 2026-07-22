import { SecuencialAPI } from "../../types/secuencial";
import {
  inputClass,
  comboClass,
  fieldWrapperClass,
  labelClass
} from "../../styles/formStyles";

type SecuencialFormProps = {
  secuencial: SecuencialAPI | null
  catalogoComprobantes: Record<string, string>
  labelComprobante: (tipo?: string) => string
}

export const SecuencialForm = ({
  secuencial,
  catalogoComprobantes,
  labelComprobante
}: SecuencialFormProps) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className={fieldWrapperClass}>
      <label className={labelClass}>Tipo Comprobante</label>

      {secuencial ? (
        <input
          value={labelComprobante(secuencial.tipoComprobante)}
          disabled
          className={inputClass}
        />
      ) : (
        <select
          name="tipoComprobante"
          defaultValue="01"
          className={comboClass}
        >
          {Object.entries(catalogoComprobantes).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      )}
    </div>

    <div className={fieldWrapperClass}>
      <label className={labelClass}>Secuencial</label>
      <input
        name="secuencial"
        type="number"
        defaultValue={secuencial?.secuencial ?? 1}
        className={inputClass}
      />
    </div>

    <div className={fieldWrapperClass}>
      <label className={labelClass}>Codigo Numerico</label>
      <input
        name="codigoNumerico"
        defaultValue={secuencial?.codigoNumerico ?? ""}
        className={inputClass}
      />
    </div>
  </div>
);
