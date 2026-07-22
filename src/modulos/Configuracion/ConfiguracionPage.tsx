import React, { useState } from "react";
import { motion } from "motion/react";

import {
  Building2,
  FileSpreadsheet,
  Calculator
} from "lucide-react";

import { Accordion } from "../../components/common/Accordion";
import { EmpresasCrud } from "../../components/crud/EmpresasCrud";
import { ParametrosFacturasCrud } from "../../components/crud/ParametrosFacturasCrud";
import { SecuencialesCrud } from "../../components/crud/SecuencialesCrud";

export const ConfiguracionPage = () => {

  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggle = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="h-full overflow-y-auto p-8"
    >
      <div className="max-w-4xl mx-auto space-y-8">

        {/* HEADER */}

        <div className="flex flex-col gap-2">

          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Configuración
          </h1>

          <p className="text-slate-500">
            Administre la información principal del sistema.
          </p>

        </div>


        <div className="space-y-4">

          {/* EMPRESAS */}

          <Accordion
            title="Empresas"
            description="Información legal de la empresa"
            icon={<Building2 size={24} />}
            colorClass="bg-indigo-600/10 text-indigo-600"
            isOpen={activeSection === "empresas"}
            onToggle={() => toggle("empresas")}
          >

            <EmpresasCrud />

          </Accordion>


          {/* PARAMETROS */}

          <Accordion
            title="Parámetros del Sistema"
            description="Configuración general de facturación"
            icon={<FileSpreadsheet size={24} />}
            colorClass="bg-emerald-50 text-emerald-600"
            isOpen={activeSection === "parametros"}
            onToggle={() => toggle("parametros")}
          >

            <ParametrosFacturasCrud />

          </Accordion>


          {/* SECUENCIALES */}

          <Accordion
            title="Secuenciales del SRI"
            description="Gestione los números secuenciales de comprobantes"
            icon={<Calculator size={24} />}
            colorClass="bg-amber-50 text-amber-600"
            isOpen={activeSection === "secuenciales"}
            onToggle={() => toggle("secuenciales")}
          >

            <SecuencialesCrud />

          </Accordion>

        </div>

      </div>
    </motion.div>
  );
};