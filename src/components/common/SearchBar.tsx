import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  criteria: string;
  onCriteriaChange: (criteria: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}

export const SearchBar = ({ query, onQueryChange, criteria, onCriteriaChange, options, placeholder }: SearchBarProps) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-4">
      <div className="flex-1 flex items-center border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-600/20 transition-all">
        <select 
          value={criteria}
          onChange={(e) => onCriteriaChange(e.target.value)}
          className="bg-slate-50 border-r border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 outline-none cursor-pointer hover:bg-slate-100 transition-colors"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            className="w-full pl-10 pr-4 py-2.5 border-none text-sm placeholder-slate-400 outline-none" 
            placeholder={placeholder}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>
      </div>
      <button 
        onClick={() => onQueryChange('')}
        className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
      >
        <X size={18} />
        Limpiar
      </button>
    </div>
  );
};
