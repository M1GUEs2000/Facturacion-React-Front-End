import React from 'react';
import { FileText } from 'lucide-react';

interface ActionButtonsProps {
  mainLabel: string;
  mainIcon: React.ReactNode;
  onMainAction?: () => void;
  onPdfAction?: () => void;
  disabled?: boolean;
}

export const ActionButtons = ({ mainLabel, mainIcon, onMainAction, onPdfAction, disabled }: ActionButtonsProps) => {
  return (
    <div className="flex gap-2 w-full">
      <button 
        onClick={onMainAction}
        disabled={disabled}
        className="flex-[8] py-4 bg-primary hover:bg-primary/90 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 uppercase tracking-wide active:scale-[0.98]"
      >
        {mainIcon}
        {mainLabel}
      </button>
      <button 
        onClick={onPdfAction}
        disabled={disabled}
        className="flex-[2] py-4 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 border border-slate-200"
      >
        <FileText size={20} />
        PDF
      </button>
    </div>
  );
};
