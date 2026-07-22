import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback
} from "react"
import { createPortal } from "react-dom"
import { Search, Check, X } from "lucide-react"

export type OpcionFiltro = {
  valor: string
  titulo: string
  subtitulo?: string
}

type Props = {
  value: string
  onChange: (valor: string) => void
  opciones: OpcionFiltro[]
  placeholder?: string
  /** Llamado al perder el foco con la query actual. Permite lógica extra (ej: "no encontrado"). */
  onBlurQuery?: (query: string) => void
}

export const InputSelectFiltro = ({
  value,
  onChange,
  opciones,
  placeholder = "Buscar...",
  onBlurQuery
}: Props) => {
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const inputRef = useRef<HTMLInputElement | null>(null)

  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({
    position: "fixed",
    top: 0,
    left: 0,
    width: 0,
    zIndex: 9999
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  // Sincroniza el query cuando el value cambia externamente (ej: limpiar filtros)
  useEffect(() => {
    if (!value) {
      setQuery("")
      return
    }
    const opcion = opciones.find((o) => o.valor === value)
    setQuery(opcion ? opcion.titulo : value)
  }, [value, opciones])

  const opcionesFiltradas = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return opciones
    return opciones.filter(
      (o) =>
        o.titulo.toLowerCase().includes(q) ||
        o.subtitulo?.toLowerCase().includes(q)
    )
  }, [opciones, query])

  const actualizarPosicion = useCallback(() => {
    if (!inputRef.current) return
    const rect = inputRef.current.getBoundingClientRect()
    setDropdownStyle({
      position: "fixed",
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
      zIndex: 9999
    })
  }, [])

  useEffect(() => {
    if (!open) return
    actualizarPosicion()
    window.addEventListener("resize", actualizarPosicion)
    window.addEventListener("scroll", actualizarPosicion, true)
    return () => {
      window.removeEventListener("resize", actualizarPosicion)
      window.removeEventListener("scroll", actualizarPosicion, true)
    }
  }, [open, actualizarPosicion])

  const seleccionar = (opcion: OpcionFiltro) => {
    setQuery(opcion.titulo)
    onChange(opcion.valor)
    setOpen(false)
  }

  const limpiar = () => {
    setQuery("")
    onChange("")
    setOpen(false)
  }

  const handleBlur = () => {
    setTimeout(() => {
      setOpen(false)
      if (onBlurQuery) {
        onBlurQuery(query.trim())
      }
    }, 200)
  }

  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />

      <input
        ref={inputRef}
        value={query}
        placeholder={placeholder}
        onFocus={() => {
          setOpen(true)
          requestAnimationFrame(actualizarPosicion)
        }}
        onChange={(e) => {
          setQuery(e.target.value)
          onChange("")
          setOpen(true)
          requestAnimationFrame(actualizarPosicion)
        }}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            if (onBlurQuery) onBlurQuery(query.trim())
            setOpen(false)
          }
        }}
        className="w-full pl-10 pr-8 py-2 bg-slate-50 rounded-lg text-sm border border-slate-200 outline-none focus:border-indigo-600"
      />

      {query && (
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault()
            limpiar()
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          <X size={14} />
        </button>
      )}

      {mounted &&
        open &&
        opcionesFiltradas.length > 0 &&
        createPortal(
          <div
            style={dropdownStyle}
            className="bg-white border border-slate-200 rounded-lg shadow-lg max-h-64 overflow-y-auto"
          >
            {opcionesFiltradas.map((o) => (
              <div
                key={o.valor}
                onMouseDown={(e) => {
                  e.preventDefault()
                  seleccionar(o)
                }}
                className="flex justify-between items-center px-4 py-3 hover:bg-slate-50 cursor-pointer text-sm"
              >
                <div>
                  <div className="font-semibold text-slate-800">{o.titulo}</div>
                  {o.subtitulo && (
                    <div className="text-xs text-slate-400">{o.subtitulo}</div>
                  )}
                </div>
                {value === o.valor && (
                  <Check size={16} className="text-indigo-600 shrink-0" />
                )}
              </div>
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}
