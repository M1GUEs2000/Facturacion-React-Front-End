import React from "react";

type PanelResumenItem = {
  label: string;
  value: React.ReactNode;
  labelClassName?: string;
  valueClassName?: string;
};

type Props = {
  items: PanelResumenItem[];
  className?: string;
  panelClassName?: string;
  itemClassName?: string;
  labelClassName?: string;
  valueClassName?: string;
};

export const PanelResumen = ({
  items,
  className = "",
  panelClassName = "",
  itemClassName = "",
  labelClassName = "",
  valueClassName = "",
}: Props) => {
  return (
    <section
      className={`rounded-3xl border border-slate-200 border-dashed bg-white px-6 py-8 shadow-sm ${panelClassName} ${className}`}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={`${item.label}-${index}`}
            className={itemClassName}
          >
            <p
              className={`mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400 ${
                labelClassName
              } ${item.labelClassName ?? ""}`}
            >
              {item.label}
            </p>

            <div
              className={`text-2xl font-black text-slate-950 ${
                valueClassName
              } ${item.valueClassName ?? ""}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};