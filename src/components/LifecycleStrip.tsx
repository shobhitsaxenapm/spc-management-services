import React from 'react';
import { ChevronRight } from 'lucide-react';

type Step = { label: string; icon: React.ComponentType<{ className?: string }> };

export function LifecycleStrip({ steps, className = '' }: { steps: Step[]; className?: string }) {
  return (
    <ol className={`flex flex-wrap items-center justify-center gap-y-6 ${className}`}>
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <li key={step.label} className="flex items-center">
            <div className="flex flex-col items-center gap-2 w-20 md:w-24">
              <div className="w-11 h-11 rounded-full bg-cyan-50 border border-cyan-100 text-[#006b83] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs md:text-sm font-medium text-slate-700 text-center">{step.label}</span>
            </div>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-slate-300 -mt-6 hidden sm:block" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}
