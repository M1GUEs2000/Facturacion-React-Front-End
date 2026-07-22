import React from "react";
import { Trash2 } from "lucide-react";

type Props = {
  documentTitle: string;
  documentNumber?: string;
  documentNumberLabel?: string;

  onClear?: () => void;
  clearTitle?: string;

  fieldsContent?: React.ReactNode;
  cartContent: React.ReactNode;
  summaryContent: React.ReactNode;
  actionsContent: React.ReactNode;
  footerNote?: React.ReactNode;

  className?: string;
  sticky?: boolean;
};

export const CartPanelGeneral = ({
  documentTitle,
  documentNumber,
  documentNumberLabel = "Número",
  onClear,
  clearTitle = "Limpiar",
  fieldsContent,
  cartContent,
  summaryContent,
  actionsContent,
  footerNote,
  className = "",
  sticky = false,
}: Props) => {
  return (
    <div className={`${sticky ? "sticky top-6" : "h-full"} ${className}`}>
      <section className="w-full min-w-0 h-full flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex-none border-b border-slate-200 p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-xl font-bold text-slate-900">
                {documentTitle}
              </h2>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold text-slate-500">
                  {documentNumberLabel}:
                </span>
                <span className="font-bold text-slate-800 break-all">
                  {documentNumber || "---"}
                </span>
              </div>
            </div>

            {onClear && (
              <button
                type="button"
                onClick={onClear}
                className="shrink-0 text-slate-400 transition-colors hover:text-red-500"
                title={clearTitle}
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>

          {fieldsContent ? (
            <div className="space-y-4">
              {fieldsContent}
            </div>
          ) : null}
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-5">
          {cartContent}
        </div>

        <div className="flex-none border-t border-slate-200 bg-slate-50 p-5 space-y-4">
          {summaryContent}
          {actionsContent}
          {footerNote ? footerNote : null}
        </div>
      </section>
    </div>
  );
};