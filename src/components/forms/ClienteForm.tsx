import { ClienteUI } from "../../types/cliente";
import {
  inputClass,
  inputDisabledClass,
  fieldWrapperClass,
  labelClass
} from "../../styles/formStyles";

type ClienteFormProps = {
  editingClient: ClienteUI | null
}

export const ClienteForm = ({ editingClient }: ClienteFormProps) => (
  <div className="flex flex-col gap-4">
    <div className="grid grid-cols-2 gap-4">
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Identificación</label>
        <input
          name="id"
          defaultValue={editingClient?.id ?? ""}
          placeholder="0912345678"
          readOnly={!!editingClient}
          className={editingClient ? inputDisabledClass : inputClass}
          required
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Teléfono</label>
        <input
          name="phone"
          defaultValue={editingClient?.phone ?? ""}
          placeholder="0991234567"
          className={inputClass}
        />
      </div>
    </div>

    <div className={fieldWrapperClass}>
      <label className={labelClass}>Nombre Completo</label>
      <input
        name="name"
        defaultValue={editingClient?.name ?? ""}
        placeholder="Ej: Ana García"
        className={inputClass}
      />
    </div>

    <div className={fieldWrapperClass}>
      <label className={labelClass}>Correo</label>
      <input
        name="email"
        type="email"
        defaultValue={editingClient?.email ?? ""}
        placeholder="ejemplo@mail.com"
        className={inputClass}
      />
    </div>

    <div className={fieldWrapperClass}>
      <label className={labelClass}>Dirección</label>
      <input
        name="address"
        defaultValue={editingClient?.address ?? ""}
        placeholder="Calle, Sector, Ciudad"
        className={inputClass}
      />
    </div>
  </div>
);
