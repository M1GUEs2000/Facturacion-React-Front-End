import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Check, Search, X } from "lucide-react";
import { ProveedorAPI } from "../../types/proveedor";

type Props = {
  value: string | "";
  onChange: (proveedor: ProveedorAPI | null) => void;
  proveedores: ProveedorAPI[];
  placeholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  className?: string;
  onCreateNew: (searchText: string) => void;
};

type DropdownPosition = {
  top: number;
  left: number;
  width: number;
};

export function InputSelectProveedor({
  value,
  onChange,
  proveedores,
  placeholder = "Buscar proveedor por nombre o identificación...",
  emptyMessage = "No se encontraron proveedores.",
  disabled = false,
  className = "",
  onCreateNew,
}: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<DropdownPosition>({
    top: 0,
    left: 0,
    width: 0,
  });

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const justSelectedRef = useRef(false);

  const proveedorSeleccionado = useMemo(() => {
    return proveedores.find((p) => p.identificacion === value) ?? null;
  }, [proveedores, value]);

  useEffect(() => {
    if (proveedorSeleccionado) {
      setQuery(proveedorSeleccionado.razonSocial);
    } else if (!value) {
      setQuery("");
    }
  }, [proveedorSeleccionado, value]);

  const proveedoresFiltrados = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return proveedores;

    return proveedores.filter((p) => {
      return (
        (p.razonSocial ?? "").toLowerCase().includes(q) ||
        (p.identificacion ?? "").toLowerCase().includes(q) ||
        (p.tipoIdentificacion ?? "").toLowerCase().includes(q)
      );
    });
  }, [proveedores, query]);

  const coincidenciaExacta = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return null;

    return (
      proveedores.find(
        (p) =>
          (p.identificacion ?? "").toLowerCase() === q ||
          (p.razonSocial ?? "").toLowerCase() === q
      ) ?? null
    );
  }, [proveedores, query]);

  const updateDropdownPosition = () => {
    if (!wrapperRef.current) return;

    const rect = wrapperRef.current.getBoundingClientRect();

    setDropdownPosition({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  };

  useLayoutEffect(() => {
    if (!open) return;

    updateDropdownPosition();

    const handleResize = () => updateDropdownPosition();
    const handleScroll = () => updateDropdownPosition();

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, true);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [open]);

  const seleccionar = (proveedor: ProveedorAPI) => {
    justSelectedRef.current = true;
    setQuery(proveedor.razonSocial);
    onChange(proveedor);
    setOpen(false);
  };

  const limpiar = () => {
    setQuery("");
    onChange(null);
    setOpen(true);

    requestAnimationFrame(() => {
      inputRef.current?.focus();
      updateDropdownPosition();
    });
  };

  const handleBlur = () => {
    setTimeout(() => {
      setOpen(false);

      if (justSelectedRef.current) {
        justSelectedRef.current = false;
        return;
      }

      const texto = query.trim();
      if (!texto) return;

      if (!coincidenciaExacta) {
        onCreateNew(texto);
      }
    }, 200);
  };

  const mostrarBotonLimpiar = !disabled && !!query;

  const dropdown = open
    ? createPortal(
        <div
          style={{
            position: "absolute",
            top: dropdownPosition.top,
            left: dropdownPosition.left,
            width: dropdownPosition.width,
            zIndex: 9999,
          }}
          className="max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
          {proveedoresFiltrados.length === 0 ? (
            <div className="px-4 py-4 text-sm text-slate-500">
              {emptyMessage}
            </div>
          ) : (
            proveedoresFiltrados.map((proveedor, index) => {
              const selected =
                proveedor.identificacion ===
                proveedorSeleccionado?.identificacion;

              return (
                <button
                  key={`${proveedor.identificacion}-${index}`}
                  type="button"
                  onMouseDown={() => seleccionar(proveedor)}
                  className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-50 ${
                    index !== proveedoresFiltrados.length - 1
                      ? "border-b border-slate-100"
                      : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-slate-800">
                      {proveedor.razonSocial}
                    </div>

                    <div className="truncate text-xs text-slate-400">
                      {proveedor.identificacion}
                    </div>
                  </div>

                  {selected && (
                    <Check size={16} className="shrink-0 text-indigo-600" />
                  )}
                </button>
              );
            })
          )}
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <div ref={wrapperRef} className={`relative w-full ${className}`}>
        <Search
          size={20}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          ref={inputRef}
          value={query}
          disabled={disabled}
          placeholder={placeholder}
          onFocus={() => {
            setOpen(true);
            updateDropdownPosition();
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            onChange(null);
            setOpen(true);
            updateDropdownPosition();
          }}
          onBlur={handleBlur}
          className={`w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 text-base text-slate-700 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:bg-slate-100 ${
            mostrarBotonLimpiar ? "pr-14" : "pr-4"
          }`}
        />

        {mostrarBotonLimpiar && (
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              limpiar();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            title="Limpiar"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {dropdown}
    </>
  );
}