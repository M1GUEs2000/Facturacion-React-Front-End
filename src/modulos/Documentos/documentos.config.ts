import { Columna } from "../../components/tablas/TablaDocumentos"

export type FiltroDocumento = {
  campo: string
  label: string
  type?: "text" | "select" | "select-cliente" | "select-producto" | "select-formapago"
  opciones?: { label: string; value: string }[]
}

export type DocumentoConfig = {
  endpoint: string
  filtros: FiltroDocumento[]
  columnas: Columna[]
  parametros: Record<string, string>
}

const opcionesEstado = [
  { label: "Todos", value: "TODOS" },
  { label: "Pendiente", value: "PENDIENTE" },
  { label: "Pendiente Autorización", value: "PENDIENTE_AUTORIZACION" },
  { label: "Pendiente Correo", value: "PENDIENTE_CORREO" }
]

export const documentosConfig: Record<string, DocumentoConfig> = {
  FACTURA: {
    endpoint: "FACTURA",
    filtros: [
      { campo: "cliente", label: "Cliente", type: "select-cliente" },
      { campo: "producto", label: "Producto", type: "select-producto" },
      { campo: "formaPago", label: "Forma de Pago", type: "select-formapago" },
      { campo: "numeroFactura", label: "Factura #", type: "text" },
      { campo: "estado", label: "Estado", type: "select", opciones: opcionesEstado }
    ],
    parametros: {
      cliente: "cliente",
      producto: "producto",
      formaPago: "formaPago",
      numeroFactura: "numeroFactura",
      estado: "Estado"
    },
    columnas: [
      { titulo: "Fecha", campo: "fecha", tipo: "fecha" },
      { titulo: "Factura #", campo: "numeroFactura", tipo: "texto" },
      { titulo: "Cliente", campo: "cliente", tipo: "texto" },
            { titulo: "Forma Pago", campo: "formaPago", tipo: "texto" },
                  { titulo: "Producto", campo: "producto", tipo: "texto" },
      { titulo: "Cantidad", campo: "cantidad", tipo: "numero", align: "right" },

      { titulo: "Total", campo: "total", tipo: "numero", align: "right" }
    ]
  },

  RETENCION: {
    endpoint: "RETENCION",
    filtros: [
      { campo: "numeroRetencion", label: "Retención #", type: "text" },
      { campo: "numeroFactura", label: "Factura #", type: "text" },
      { campo: "sujetoRetenido", label: "Nombre Sujeto Retenido", type: "text" },
      { campo: "estado", label: "Estado", type: "select", opciones: opcionesEstado }
    ],
    parametros: {
      numeroRetencion: "numeroRetencion",
      numeroFactura: "numeroFactura",
      sujetoRetenido: "sujetoRetenido",
      estado: "Estado"
    },
    columnas: [
      { titulo: "Fecha", campo: "fechaEmision", tipo: "fecha" },
      { titulo: "Retención #", campo: "numeroRetencion", tipo: "texto" },
      { titulo: "Factura #", campo: "numeroFactura", tipo: "texto" },
      { titulo: "Sujeto Retenido", campo: "sujetoRetenido", tipo: "texto" },
      { titulo: "Base", campo: "totalBaseImponible", tipo: "numero", align: "right" },
      { titulo: "Ret. Renta", campo: "totalRetencionRenta", tipo: "numero", align: "right" },
      { titulo: "Ret. IVA", campo: "totalRetencionIVA", tipo: "numero", align: "right" },
      { titulo: "Total", campo: "totalRetenido", tipo: "numero", align: "right" }
    ]
  },

  NOTA_CREDITO: {
    endpoint: "NOTA_CREDITO",
    filtros: [
      { campo: "cliente", label: "Cliente", type: "select-cliente" },
      { campo: "numeroNota", label: "Nota #", type: "text" },
      { campo: "estado", label: "Estado", type: "select", opciones: opcionesEstado }
    ],
    parametros: {
      cliente: "cliente",
      numeroNota: "numeroNota",
      estado: "Estado"
    },
    columnas: [
      { titulo: "Fecha", campo: "fechaEmision", tipo: "fecha" },
      { titulo: "Nota #", campo: "numeroNota", tipo: "texto" },
      { titulo: "Factura #", campo: "numeroFactura", tipo: "texto" },
      { titulo: "Cliente", campo: "cliente", tipo: "texto" },
      { titulo: "Motivo", campo: "motivo", tipo: "texto" },
      { titulo: "Crédito Usado", campo: "creditoUsado", tipo: "numero", align: "right" },
      { titulo: "Total", campo: "total", tipo: "numero", align: "right" }
    ]
  }
}