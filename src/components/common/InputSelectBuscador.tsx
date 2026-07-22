import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, Search, X } from "lucide-react";

export type InputSelectOption<TValue = string> = {
  value: TValue;
  title: string;
  subtitle?: string;
  keywords?: string[];
};

type Props<TValue = string> = {
  value: TValue | "";
  onChange: (value: TValue | "") => void;
  options: InputSelectOption<TValue>[];
  placeholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  className?: string;
};

export function InputSelectBuscador<TValue = string>({
  value,
  onChange,
  options,
  placeholder = "Buscar...",
  emptyMessage = "No se encontraron resultados.",
  disabled = false,
  className = "",
}: Props<TValue>) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const seleccionada = options.find((o) => o.value === value);

    if (seleccionada) {
      setQuery(seleccionada.title);
    } else if (!value) {
      setQuery("");
    }
  }, [value, options]);

  const optionsFiltradas = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return options;

    return options.filter((o) => {
      const base =
        o.title.toLowerCase().includes(q) ||
        o.subtitle?.toLowerCase().includes(q);

      const extra = o.keywords?.some((k) => k.toLowerCase().includes(q));

      return base || extra;
    });
  }, [options, query]);

  const seleccionar = (option: InputSelectOption<TValue>) => {
    setQuery(option.title);
    onChange(option.value);
    setOpen(false);
  };

  const limpiar = () => {
    setQuery("");
    onChange("");
    setOpen(true);

    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const mostrarBotonLimpiar = !disabled && !!query;

  return (
    <div className={`relative w-full ${className}`}>
      <Search
        size={20}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        ref={inputRef}
        value={query}
        disabled={disabled}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onBlur={() => {
          setTimeout(() => setOpen(false), 200);
        }}
        className={`w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 text-base text-slate-700 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-100 ${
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

      {open && (
        <div className="absolute z-50 mt-2 max-h-72 w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
          {optionsFiltradas.length === 0 ? (
            <div className="px-4 py-4 text-sm text-slate-500">
              {emptyMessage}
            </div>
          ) : (
            optionsFiltradas.map((option, index) => {
              const selected = option.value === value;

              return (
                <button
                  key={`${String(option.value)}-${index}`}
                  type="button"
                  onMouseDown={() => seleccionar(option)}
                  className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-50 ${
                    index !== optionsFiltradas.length - 1
                      ? "border-b border-slate-100"
                      : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-slate-800">
                      {option.title}
                    </div>

                    {option.subtitle && (
                      <div className="truncate text-xs text-slate-400">
                        {option.subtitle}
                      </div>
                    )}
                  </div>

                  {selected && (
                    <Check size={16} className="shrink-0 text-blue-600" />
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}