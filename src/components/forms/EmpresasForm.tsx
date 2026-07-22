import { EmpresaAPI } from "../../types/empresa";
import {
  inputClass,
  comboClass,
  fieldWrapperClass,
  labelClass,
  FormSection
} from "../../styles/formStyles";

type EmpresasFormProps = {
  empresa: EmpresaAPI | null
  p12Subido: string
  logoSubido: string
  handleSubirP12: (file: File, nombreEmpresa: string) => Promise<void>
  handleSubirLogo: (file: File, nombreEmpresa: string) => Promise<void>
}

export const EmpresasForm = ({
  empresa,
  p12Subido,
  logoSubido,
  handleSubirP12,
  handleSubirLogo
}: EmpresasFormProps) => (
  <div className="flex flex-col gap-3">

    <FormSection title="Información General">
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Nombre</label>
        <input
          name="nombre"
          defaultValue={empresa?.nombre ?? ""}
          disabled={!!empresa}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>RUC</label>
        <input
          name="ruc"
          defaultValue={empresa?.ruc ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Usuario</label>
        <input
          name="usuarioLogin"
          defaultValue={empresa?.usuarioLogin ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Dirección</label>
        <input
          name="direccion"
          defaultValue={empresa?.direccion ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Teléfono</label>
        <input
          name="telefono"
          defaultValue={empresa?.telefono ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Propietario</label>
        <input
          name="propietario"
          defaultValue={empresa?.propietario ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Email</label>
        <input
          name="email"
          defaultValue={empresa?.email ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Estado RUC</label>
        <select
          name="estadoRuc"
          defaultValue={empresa?.estadoRuc ?? "ACTIVO"}
          className={comboClass}
        >
          <option value="ACTIVO">Activo</option>
          <option value="INACTIVO">Inactivo</option>
        </select>
      </div>
    </FormSection>

    <FormSection title="Configuración">
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Facturación</label>
        <select
          name="facturacion"
          defaultValue={empresa?.facturacion ?? "SI"}
          className={comboClass}
        >
          <option value="SI">Si</option>
          <option value="NO">No</option>
        </select>
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Impresión</label>
        <select
          name="impresion"
          defaultValue={empresa?.impresion ?? "SI"}
          className={comboClass}
        >
          <option value="SI">Si</option>
          <option value="NO">No</option>
        </select>
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Clave Ingreso</label>
        <input
          name="claveIngreso"
          defaultValue={empresa?.claveIngreso ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Clave Totales</label>
        <input
          name="claveTotales"
          defaultValue={empresa?.claveTotales ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Clave Eliminar</label>
        <input
          name="claveEliminar"
          defaultValue={empresa?.claveEliminar ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Clave Consulta</label>
        <input
          name="claveConsulta"
          defaultValue={empresa?.claveConsulta ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Clave Tabla</label>
        <input
          name="claveTabla"
          defaultValue={empresa?.claveTabla ?? ""}
          className={inputClass}
        />
      </div>
    </FormSection>

    <FormSection title="Archivos" defaultOpen={false}>
      <div className={fieldWrapperClass}>
        <label className={labelClass}>Certificado P12</label>
        <input type="hidden" name="ubicacionArchivoP12_actual" value={empresa?.ubicacionArchivoP12 ?? ""} />
        <input type="hidden" name="ubicacionArchivoP12_subido" value={p12Subido} />
        <input
          type="file"
          accept=".p12,.pfx"
          onChange={e => {
            const file = e.target.files?.[0];
            if (file && empresa?.nombre) handleSubirP12(file, empresa.nombre);
          }}
          className={inputClass}
        />
        {(p12Subido || empresa?.ubicacionArchivoP12) && (
          <span className="text-xs text-slate-500 mt-1">
            {p12Subido ? `Subido: ${p12Subido}` : `Actual: ${empresa?.ubicacionArchivoP12}`}
          </span>
        )}
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Contraseña Certificado</label>
        <input
          name="contrasena"
          defaultValue={empresa?.contrasena ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label className={labelClass}>Logo Empresa</label>
        <input type="hidden" name="imagen_actual" value={empresa?.imagen ?? ""} />
        <input type="hidden" name="imagen_subida" value={logoSubido} />
        <input
          type="file"
          accept="image/*"
          onChange={e => {
            const file = e.target.files?.[0];
            if (file && empresa?.nombre) handleSubirLogo(file, empresa.nombre);
          }}
          className={inputClass}
        />
        {(logoSubido || empresa?.imagen) && (
          <span className="text-xs text-slate-500 mt-1">
            {logoSubido ? `Subido: ${logoSubido}` : `Actual: ${empresa?.imagen}`}
          </span>
        )}
      </div>
    </FormSection>

  </div>
);
