import { ProveedorAPI } from "../../types/proveedor";
import {
  inputClass,
  inputDisabledClass,
  comboClass,
  fieldWrapperClass,
  labelClass,
  FormSection
} from "../../styles/formStyles";

type ProveedorFormProps = {
  editingProveedor: ProveedorAPI | null
}

export const ProveedorForm = ({ editingProveedor }: ProveedorFormProps) => (
  <div className="flex flex-col gap-3">

    <FormSection title="Identificación">
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Tipo Identificación</label>
        <select
          name="tipoIdentificacion"
          defaultValue={editingProveedor?.tipoIdentificacion ?? "RUC"}
          className={comboClass}
        >
          <option value="04">RUC</option>
          <option value="05">Cédula</option>
          <option value="06">Pasaporte</option>
        </select>
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Identificación</label>
        <input
          name="identificacion"
          defaultValue={editingProveedor?.identificacion ?? ""}
          readOnly={!!editingProveedor}
          className={editingProveedor ? inputDisabledClass : inputClass}
          required
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Razón Social</label>
        <input
          name="razonSocial"
          defaultValue={editingProveedor?.razonSocial ?? ""}
          className={inputClass}
          required
        />
      </div>
    </FormSection>

    <FormSection title="Contacto">
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Correo</label>
        <input
          name="correo"
          type="email"
          defaultValue={editingProveedor?.correo ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Teléfono</label>
        <input
          name="telefono"
          defaultValue={editingProveedor?.telefono ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Dirección</label>
        <input
          name="direccion"
          defaultValue={editingProveedor?.direccion ?? ""}
          className={inputClass}
        />
      </div>
    </FormSection>

    <FormSection title="Configuración">
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Tipo Persona</label>
        <select
          name="tipoPersona"
          defaultValue={editingProveedor?.tipoPersona ?? "NATURAL"}
          className={comboClass}
        >
          <option value="NATURAL">Natural</option>
          <option value="JURIDICA">Jurídica</option>
        </select>
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Estado</label>
        <select
          name="estado"
          defaultValue={editingProveedor?.estado ?? "Activo"}
          className={comboClass}
        >
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Tipo RIMPE</label>
        <input
          name="tipoRimpe"
          defaultValue={editingProveedor?.tipoRimpe ?? ""}
          className={inputClass}
        />
      </div>

      <div className="md:col-span-3 flex flex-wrap gap-6 pt-1">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            name="esRimpe"
            defaultChecked={editingProveedor?.esRimpe ?? false}
          />
          Es RIMPE
        </label>

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            name="esProfesional"
            defaultChecked={editingProveedor?.esProfesional ?? false}
          />
          Profesional
        </label>

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            name="esArrendador"
            defaultChecked={editingProveedor?.esArrendador ?? false}
          />
          Arrendador
        </label>
      </div>
    </FormSection>

  </div>
);
