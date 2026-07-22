import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export const Topbar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);


  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0">
      <div className="flex-1 max-w-xl">
 
          <div className="flex items-center gap-4 text-slate-600">
            <div className="flex items-center gap-2">
              <Calendar size={20} />
              <span className="text-sm font-medium">Hoy: {currentTime.toISOString().split('T')[0]}</span>
            </div>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <Clock size={20} />
              <span className="text-sm font-medium">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
              </span>
            </div>
          </div>

      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold leading-none text-slate-900">Admin Usuario</p>
          <p className="text-xs text-slate-500">Cajero Principal</p>
        </div>
        <div className="size-10 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-600 overflow-hidden">
          <User size={24} />
        </div>
      </div>
    </header>
  );
};
