import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  colorClass?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  icon,
  colorClass = "bg-indigo-600/10 text-indigo-600",
  isOpen,
  onToggle,
  children
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        onClick={onToggle}
        className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          {icon && (
            <div className={`size-10 rounded-xl flex items-center justify-center ${colorClass}`}>
              {icon}
            </div>
          )}

          <div className="text-left">
            <h3 className="font-bold text-slate-900">{title}</h3>

            {description && (
              <p className="text-xs text-slate-500">
                {description}
              </p>
            )}
          </div>
        </div>

        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={20} className="text-slate-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 p-6 overflow-visible">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};