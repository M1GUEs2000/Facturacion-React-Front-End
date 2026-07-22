import { useEffect } from "react";
import { ParametrosFacturaAPI } from "../../types/parametrosFactura";
import {
  inputClass,
  comboClass,
  fieldWrapperClass,
  labelClass,
  FormSection
} from "../../styles/formStyles";

type ParametrosFacturaFormProps = {
  p: ParametrosFacturaAPI | null
  aplicaContribuyenteEspecial: boolean
  setAplicaContribuyenteEspecial: (value: boolean) => void
  valorContribuyenteEspecial: string
  setValorContribuyenteEspecial: (value: string) => void
}

export const ParametrosFacturaForm = ({
  p,
  aplicaContribuyenteEspecial,
  setAplicaContribuyenteEspecial,
  valorContribuyenteEspecial,
  setValorContribuyenteEspecial
}: ParametrosFacturaFormProps) => {
  useEffect(() => {
    const valorActual = (p?.contribuyenteEspecial ?? "").trim();
    const tieneValor = valorActual.length > 0;

    setAplicaContribuyenteEspecial(tieneValor);
    setValorContribuyenteEspecial(tieneValor ? valorActual : "");
  }, [p, setAplicaContribuyenteEspecial, setValorContribuyenteEspecial]);

  const contribuyenteRimpeActual = (p?.contribuyenteRimpe ?? "").trim();
  const contribuyenteRimpeInicial =
    contribuyenteRimpeActual.length > 0 &&
    contribuyenteRimpeActual !== "GENERAL"
      ? contribuyenteRimpeActual
      : "";

  return (
    <div className="flex flex-col gap-3">

      <FormSection title="Configuración General" cols={4}>
        <div className={fieldWrapperClass}>
          <label className={labelClass}>Nombre</label>
          <input
            name="nombre"
            defaultValue={p?.nombre ?? ""}
            disabled={!!p}
            className={inputClass}
          />
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Ambiente</label>
          <select name="ambiente" defaultValue={p?.ambiente ?? "1"} className={comboClass}>
            <option value="1">Pruebas</option>
            <option value="2">Produccion</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Tipo Emisión</label>
          <select name="tipoEmision" defaultValue="1" className={comboClass}>
            <option value="1">Emisión Normal</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Agente Retención</label>
          <select name="agenteRetencion" defaultValue={p?.agenteRetencion ?? "NO"} className={comboClass}>
            <option value="SI">SI</option>
            <option value="NO">NO</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Cod Doc</label>
          <select name="codDoc" defaultValue="01" className={comboClass}>
            <option value="01">Factura</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Establecimiento</label>
          <select name="estab" defaultValue={p?.estab ?? "001"} className={comboClass}>
            <option value="001">001</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Punto Emisión</label>
          <select name="puntoEmision" defaultValue={p?.puntoEmision ?? "002"} className={comboClass}>
            <option value="002">002</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Número Dígitos</label>
          <input
            name="numeroDigitos"
            defaultValue={p?.numeroDigitos ?? ""}
            className={inputClass}
          />
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Obligado Contabilidad</label>
          <select name="obligadoContabilidad" defaultValue={p?.obligadoContabilidad ?? "NO"} className={comboClass}>
            <option value="SI">SI</option>
            <option value="NO">NO</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Tipo Ident Comprador</label>
          <select name="tipoIdentComprador" defaultValue={p?.tipoIdentComprador ?? "04"} className={comboClass}>
            <option value="04">RUC</option>
            <option value="05">Cédula</option>
            <option value="06">Pasaporte</option>
            <option value="07">Consumidor Final</option>
            <option value="08">Exterior</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Moneda</label>
          <select name="moneda" defaultValue={p?.moneda ?? "USD"} className={comboClass}>
            <option value="USD">Dólares (USD)</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Código Impuesto</label>
          <select name="codigoImpuesto" defaultValue="2" className={comboClass}>
            <option value="2">IVA</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Código Porcentaje</label>
          <select name="codigoPorcentaje" defaultValue={p?.codigoPorcentaje ?? "4"} className={comboClass}>
            <option value="0">IVA 0%</option>
            <option value="2">IVA 12%</option>
            <option value="3">IVA 14%</option>
            <option value="4">IVA 15%</option>
            <option value="5">IVA 5%</option>
            <option value="6">No Objeto</option>
            <option value="7">Exento</option>
            <option value="8">IVA diferenciado (8%)</option>
            <option value="10">IVA 13%</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Contribuyente RIMPE</label>
          <select
            name="contribuyenteRimpe"
            defaultValue={contribuyenteRimpeInicial}
            className={comboClass}
          >
            <option value="">(Vacío / no aplica)</option>
            <option value={"CONTRIBUYENTE RÉGIMEN RIMPE"}>{"CONTRIBUYENTE RÉGIMEN RIMPE"}</option>
            <option value={"CONTRIBUYENTE NEGOCIO POPULAR - RÉGIMEN RIMPE"}>
              {"CONTRIBUYENTE NEGOCIO POPULAR - RÉGIMEN RIMPE"}
            </option>
          </select>
        </div>
      </FormSection>

      <FormSection title="Contribuyente Especial" cols={2}>
        <div className={fieldWrapperClass}>
          <label className={labelClass}>Aplica Contribuyente Especial</label>
          <select
            name="aplicaContribuyenteEspecial"
            value={aplicaContribuyenteEspecial ? "SI" : "NO"}
            onChange={(e) => {
              const aplica = e.target.value === "SI";
              setAplicaContribuyenteEspecial(aplica);
              if (!aplica) setValorContribuyenteEspecial("");
            }}
            className={comboClass}
          >
            <option value="NO">NO</option>
            <option value="SI">SI</option>
          </select>
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>Resolución Contribuyente Especial</label>
          <input
            name="contribuyenteEspecialValor"
            value={aplicaContribuyenteEspecial ? valorContribuyenteEspecial : "VACIO / NO APLICA"}
            onChange={(e) => setValorContribuyenteEspecial(e.target.value)}
            disabled={!aplicaContribuyenteEspecial}
            required={aplicaContribuyenteEspecial}
            pattern={aplicaContribuyenteEspecial ? "[0-9]{3,13}" : undefined}
            title={aplicaContribuyenteEspecial ? "Ingrese el número de contribuyente especial." : undefined}
            placeholder={aplicaContribuyenteEspecial ? "Ingrese el número de contribuyente especial" : undefined}
            className={inputClass}
          />
        </div>
      </FormSection>

      <FormSection title="Correo SMTP" defaultOpen={false} cols={2}>
        <div className={fieldWrapperClass}>
          <label className={labelClass}>SMTP Server</label>
          <input name="smtpServer" defaultValue={p?.smtpServer ?? ""} className={inputClass} />
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>SMTP Port</label>
          <input name="smtpPort" defaultValue={p?.smtpPort ?? ""} className={inputClass} />
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>SMTP User</label>
          <input name="smtpUser" defaultValue={p?.smtpUser ?? ""} className={inputClass} />
        </div>

        <div className={fieldWrapperClass}>
          <label className={labelClass}>SMTP Pass</label>
          <input name="smtpPass" defaultValue={p?.smtpPass ?? ""} className={inputClass} />
        </div>
      </FormSection>

    </div>
  );
};
