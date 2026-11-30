import React from 'react';
import { ChevronRight } from 'lucide-react';

type Step = { label: string; icon: React.ComponentType<{ className?: string }> };

export function LifecycleStrip({
  steps,
  layout = 'row',
  className = '',
}: {
  steps: Step[];
  layout?: 'row' | 'grid3';
  className?: string;
}) {
  if (layout === 'grid3') {
    const rows = [steps.slice(0, 3), steps.slice(3, 6)].filter((r) => r.length > 0);
    return (
      <div className={`space-y-5 ${className}`}>
        {rows.map((row, rowIndex) => (
          <ol key={rowIndex} className="grid grid-cols-3 gap-2">
            {row.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.label} className="relative flex flex-col items-center gap-2">
                  <div className="w-11 h-11 rounded-full bg-cyan-50 border border-cyan-200 text-[#006b83] flex items-center justify-center shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-700 text-center">{step.label}</span>
                  {i < row.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-400 absolute right-0 top-3.5 translate-x-1/2" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>
        ))}
      </div>
    );
  }

  return (
    <ol className={`flex flex-wrap items-center justify-center gap-x-1 gap-y-6 ${className}`}>
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <li key={step.label} className="flex items-center">
            <div className="flex flex-col items-center gap-2.5 w-20 md:w-24">
              <div className="w-12 h-12 rounded-full bg-white border border-cyan-200 text-[#006b83] flex items-center justify-center shadow-xs">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-slate-700 text-center">{step.label}</span>
            </div>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-slate-400 -mt-6 hidden sm:block" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}
