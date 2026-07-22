import React from "react"
import { FileText, FileCode } from "lucide-react"

export type Columna = {
  titulo: string
  campo: string
  align?: "left" | "right" | "center"
  tipo?: "texto" | "numero" | "fecha"
}

type Props = {
  columnas: Columna[]
  datos: any[]
  loading?: boolean
  tipoDocumento?: "FACTURA" | "RETENCION" | "NOTA_CREDITO" | string
  renderAcciones?: (row: any) => React.ReactNode
  onVerPdf?: (row: any) => void
  onVerXml?: (row: any) => void
}

export const TablaDocumentos = ({
  columnas,
  datos,
  loading = false,
  tipoDocumento,
  renderAcciones,
  onVerPdf,
  onVerXml
}: Props) => {
  const columnasFinales: Columna[] = [
    ...columnas,
    { titulo: "Acciones", campo: "__acciones", align: "center", tipo: "texto" },
    { titulo: "Visualizar", campo: "__visualizar", align: "center", tipo: "texto" }
  ]

  const formatoNumero = new Intl.NumberFormat("es-EC", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })

  const obtenerValorCampo = (row: any, campo: string) => {
    if (!row || !campo) return undefined

    if (row[campo] !== undefined) return row[campo]

    const campoLower = campo.toLowerCase()
    const campoUpper = campo.toUpperCase()

    if (row[campoLower] !== undefined) return row[campoLower]
    if (row[campoUpper] !== undefined) return row[campoUpper]

    const claveEncontrada = Object.keys(row).find(
      (key) => key.toLowerCase() === campoLower
    )

    return claveEncontrada ? row[claveEncontrada] : undefined
  }

  const formatearFecha = (valor: string) => {
    try {
      if (!valor) return ""

      const texto = String(valor).trim()

      if (!texto) return ""

      if (texto.includes("/")) return texto

      const fecha = new Date(texto)

      if (isNaN(fecha.getTime())) return texto

      return fecha.toLocaleDateString("es-EC")
    } catch {
      return valor
    }
  }

  const formatearNumero = (valor: any) => {
    const texto = String(valor ?? "").trim()

    if (texto === "") return ""

    const num = Number(texto.replace(",", "."))

    if (isNaN(num)) return String(valor)

    return formatoNumero.format(num)
  }

  const formatearValor = (valor: any, columna: Columna) => {
    if (valor === null || valor === undefined) return ""

    if (columna.tipo === "fecha") {
      return formatearFecha(String(valor))
    }

    if (columna.tipo === "numero") {
      return formatearNumero(valor)
    }

    return String(valor)
  }

  const debeMostrarArchivos = (row: any) => {
    if (row?.__mostrarArchivos === undefined) return true
    return !!row.__mostrarArchivos
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {columnasFinales.map((col, index) => (
                <th
                  key={index}
                  className={`px-6 py-4 text-xs font-bold uppercase text-slate-500 ${
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"
                  }`}
                >
                  {col.titulo}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr>
                <td
                  colSpan={columnasFinales.length}
                  className="text-center py-10 text-slate-400"
                >
                  Consultando documentos...
                </td>
              </tr>
            )}

            {!loading && datos.length === 0 && (
              <tr>
                <td
                  colSpan={columnasFinales.length}
                  className="text-center py-10 text-slate-400"
                >
                  No se encontraron resultados
                </td>
              </tr>
            )}

            {!loading &&
              datos.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  {columnasFinales.map((col, i) => {
                    if (col.campo === "__acciones") {
                      return (
                        <td key={i} className="px-6 py-4 text-center">
                          {renderAcciones ? renderAcciones(row) : null}
                        </td>
                      )
                    }

                    if (col.campo === "__visualizar") {
                      const mostrarArchivos = debeMostrarArchivos(row)

                      return (
                        <td key={i} className="px-6 py-4 text-center">
                          {mostrarArchivos ? (
                            <div className="flex justify-center gap-3">
                              <button
                                type="button"
                                className="text-indigo-600 hover:text-indigo-800 disabled:opacity-40"
                                title="Ver PDF"
                                onClick={() => onVerPdf?.(row)}
                                disabled={!onVerPdf}
                                data-tipo-documento={tipoDocumento}
                              >
                                <FileText size={18} />
                              </button>

                              <button
                                type="button"
                                className="text-slate-600 hover:text-slate-800 disabled:opacity-40"
                                title="Ver XML"
                                onClick={() => onVerXml?.(row)}
                                disabled={!onVerXml}
                                data-tipo-documento={tipoDocumento}
                              >
                                <FileCode size={18} />
                              </button>
                            </div>
                          ) : null}
                        </td>
                      )
                    }

                    const valorCrudo = obtenerValorCampo(row, col.campo)
                    const valor = formatearValor(valorCrudo, col)

                    return (
                      <td
                        key={i}
                        className={`px-6 py-4 text-sm text-slate-700 ${
                          col.align === "right"
                            ? "text-right"
                            : col.align === "center"
                            ? "text-center"
                            : "text-left"
                        }`}
                      >
                        {valor}
                      </td>
                    )
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}