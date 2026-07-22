import React from "react"
import { Pencil, Trash2 } from "lucide-react"

export type Column = {
  key: string
  label: string
  align?: "left" | "right" | "center"
  variant?: "normal" | "cliente"
  render?: (row: any) => React.ReactNode
  renderLabel?: () => React.ReactNode
  width?: string
}

type DataTableProps<T> = {
  columns: Column[]
  data: T[]
  renderCell?: (row: T, column: Column) => React.ReactNode
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
  rowOpacity?: "normal" | "muted"
  onCellClick?: (row: T, column: Column) => void
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  renderCell,
  onEdit,
  onDelete,
  rowOpacity = "normal",
  onCellClick
}: DataTableProps<T>) {
  const opacityClass = rowOpacity === "muted" ? "opacity-60" : ""
  const showActions = !!onEdit || !!onDelete

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-7 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap border-r border-slate-200 last:border-r-0 ${
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"
                  }`}
                  style={col.width ? { minWidth: col.width } : undefined}
                >
                  {col.renderLabel ? col.renderLabel() : col.label}
                </th>
              ))}

              {showActions && (
                <th
                  className="sticky right-0 z-1 bg-slate-50 px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wider text-right"
                >
                  Acciones
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {data.map((row, index) => (
              <tr
                key={index}
                className={`hover:bg-slate-50 transition-colors group ${opacityClass}`}
              >
                {columns.map((col) => {
                  const value = row[col.key]

                  const clickable = onCellClick
                    ? "cursor-pointer hover:bg-indigo-50"
                    : ""

                  const alignClass =
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"

                  const handleClick = () => {
                    onCellClick?.(row, col)
                  }

                  if (col.render) {
                    return (
                      <td
                        key={col.key}
                        className={`px-6 py-4 text-sm text-slate-500 border-r border-slate-100 last:border-r-0 ${alignClass} ${clickable}`}
                        onClick={handleClick}
                      >
                        {col.render(row)}
                      </td>
                    )
                  }

                  if (col.variant === "cliente") {
                    return (
                      <td
                        key={col.key}
                        className={`px-6 py-4 border-r border-slate-100 last:border-r-0 ${alignClass} ${clickable}`}
                        onClick={handleClick}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                            {String(value ?? "").charAt(0)}
                          </div>

                          <span className="text-sm font-semibold text-slate-900">
                            {value}
                          </span>
                        </div>
                      </td>
                    )
                  }

                  if (renderCell) {
                    return (
                      <td
                        key={col.key}
                        className={`px-6 py-4 text-sm text-slate-500 border-r border-slate-100 last:border-r-0 ${alignClass} ${clickable}`}
                        onClick={handleClick}
                      >
                        {renderCell(row, col)}
                      </td>
                    )
                  }

                  return (
                    <td
                      key={col.key}
                      className={`px-6 py-4 text-sm text-slate-500 border-r border-slate-100 last:border-r-0 ${alignClass} ${clickable}`}
                      onClick={handleClick}
                    >
                      {value}
                    </td>
                  )
                })}

                {showActions && (
                  <td
                    className="sticky right-0 z-1 px-6 py-4 text-right space-x-2"
                    style={{ backgroundColor: '#F0F1FF' }}
                  >
                    {onEdit && (
                      <button
                        type="button"
                        onClick={() => onEdit(row)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"
                      >
                        <Pencil size={18} />
                      </button>
                    )}

                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(row)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}

            {data.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + (showActions ? 1 : 0)}
                  className="px-6 py-8 text-center text-sm text-slate-400"
                >
                  No hay datos para mostrar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}