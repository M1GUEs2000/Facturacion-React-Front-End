import { useState } from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

// ==========================================
// INPUT
// ==========================================

export const inputClass =
  "w-full p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition";


// ==========================================
// COMBO (SELECT)
// ==========================================

export const comboClass =
  "w-full p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition cursor-pointer";


// ==========================================
// LABEL
// ==========================================

export const labelClass =
  "text-xs font-bold text-slate-500 uppercase";


// ==========================================
// INPUT DESHABILITADO
// ==========================================

export const inputDisabledClass =
  "w-full p-2.5 bg-slate-100 rounded-lg border border-slate-200 text-sm text-slate-500 cursor-not-allowed";


// ==========================================
// GRID FORMULARIOS
// ==========================================

export const formGridClass =
  "grid grid-cols-1 md:grid-cols-2 gap-4";


// ==========================================
// FIELD WRAPPER
// ==========================================

export const fieldWrapperClass =
  "space-y-1";


// ==========================================
// FORM SECTION (ACORDEÓN COLAPSIBLE)
// ==========================================

const colsMap: Record<number, string> = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-4",
};

export const FormSection = ({
  title,
  children,
  defaultOpen = true,
  cols = 3,
  noGrid = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  cols?: 2 | 3 | 4;
  noGrid?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors duration-150 cursor-pointer"
      >
        <span className="text-sm font-semibold text-slate-700">{title}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <ChevronDown size={16} className="text-slate-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className={noGrid ? "p-4" : `grid ${colsMap[cols]} gap-4 p-4`}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
