import React from 'react';
import { BedDouble, Bed } from 'lucide-react';

export const SleepingArrangements = ({ arrangements }) => {
  if (!arrangements || arrangements.length === 0) return null;

  return (
    <div className="py-8 border-b border-slate-100 space-y-4">
      <h3 className="text-xl font-bold text-slate-900">Where you'll sleep</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {arrangements.map((item, idx) => {
          const isDouble = item.icon === 'BedDouble' || item.type.toLowerCase().includes('king') || item.type.toLowerCase().includes('queen');

          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-800 shadow-sm">
                {isDouble ? <BedDouble className="w-5 h-5 text-slate-700" /> : <Bed className="w-5 h-5 text-slate-700" />}
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900">{item.room}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{item.type}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
