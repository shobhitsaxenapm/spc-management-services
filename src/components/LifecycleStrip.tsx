import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

type Step = { label: string; icon: React.ComponentType<{ className?: string }>; detail?: string };

const defaultDetails: Record<string, string> = {
  Plan: 'Role scoping, workforce demand estimation, and deployment planning aligned to programme or business timelines.',
  Recruit: 'Targeted executive, specialist, and multi-state bulk hiring through structured screening and assessment.',
  Deploy: 'Mobilisation, onboarding, induction, and field-level deployment coordination across urban and remote hubs.',
  Manage: 'Ongoing employee lifecycle administration, attendance coordination, and HR operational support.',
  Payments: 'Technology-enabled payroll processing with multi-stage validation for timely, accurate disbursements.',
  Pay: 'Technology-enabled payroll processing with multi-stage validation for timely, accurate disbursements.',
  Comply: 'Central and state statutory compliance monitoring, documentation, and audit-ready filings.',
  Report: 'Structured MIS reporting, workforce analytics, and transparent programme visibility.',
  Improve: 'Periodic service reviews, benchmark insights, and continuous process enhancement.',
};

export function LifecycleStrip({
  steps,
  layout = 'row',
  className = '',
  interactive = true,
}: {
  steps: Step[];
  layout?: 'row' | 'grid3' | 'grid4';
  className?: string;
  interactive?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const activeStep = activeIdx !== null ? steps[activeIdx] : null;
  const activeDetail = activeStep ? (activeStep.detail ?? defaultDetails[activeStep.label]) : null;

  if (layout === 'grid3' || layout === 'grid4') {
    const chunkSize = layout === 'grid4' ? 4 : 3;
    const rows = Array.from({ length: Math.ceil(steps.length / chunkSize) }, (_, rIdx) =>
      steps.slice(rIdx * chunkSize, rIdx * chunkSize + chunkSize),
    );
    const colsClass = layout === 'grid4' ? 'grid-cols-4' : 'grid-cols-3';

    return (
      <div className={`space-y-5 ${className}`}>
        {rows.map((row, rowIndex) => (
          <ol key={rowIndex} className={`grid ${colsClass} gap-2`}>
            {row.map((step, i) => {
              const Icon = step.icon;
              const globalIdx = rowIndex * chunkSize + i;
              const isActive = activeIdx === globalIdx;
              return (
                <motion.li
                  key={step.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: globalIdx * 0.06 }}
                  onMouseEnter={() => interactive && setActiveIdx(globalIdx)}
                  onClick={() => interactive && setActiveIdx(isActive ? null : globalIdx)}
                  className={`relative flex flex-col items-center gap-2 ${interactive ? 'cursor-pointer group' : ''}`}
                >
                  <div
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 shadow-xs ${
                      isActive
                        ? 'bg-[#006b83] border-[#006b83] text-white scale-110 shadow-md'
                        : 'bg-cyan-50 border-cyan-200 text-[#006b83] group-hover:bg-cyan-100 group-hover:scale-105'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-semibold text-center transition-colors ${isActive ? 'text-[#006b83]' : 'text-slate-700'}`}>
                    {step.label}
                  </span>
                  {i < row.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-400 absolute right-0 top-3.5 translate-x-1/2" aria-hidden="true" />
                  )}
                </motion.li>
              );
            })}
          </ol>
        ))}

        {interactive && activeStep && activeDetail && (
          <motion.div
            key={activeStep.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-xl bg-cyan-50/80 border border-cyan-200/80 px-4 py-3 text-center"
          >
            <p className="text-xs font-bold text-[#073f51] mb-0.5">{activeStep.label}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{activeDetail}</p>
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <ol className="flex flex-wrap items-center justify-center gap-x-1 gap-y-6">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = activeIdx === i;
          return (
            <motion.li
              key={step.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              onMouseEnter={() => interactive && setActiveIdx(i)}
              onClick={() => interactive && setActiveIdx(isActive ? null : i)}
              className={`flex items-center ${interactive ? 'cursor-pointer group' : ''}`}
            >
              <div className="flex flex-col items-center gap-2.5 w-20 md:w-24">
                <div
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 shadow-xs ${
                    isActive
                      ? 'bg-[#006b83] border-[#006b83] text-white scale-110 shadow-md'
                      : 'bg-white border-cyan-200 text-[#006b83] group-hover:bg-cyan-50 group-hover:scale-105'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs md:text-sm font-semibold text-center transition-colors ${isActive ? 'text-[#006b83]' : 'text-slate-700'}`}>
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-slate-400 -mt-6 hidden sm:block" aria-hidden="true" />}
            </motion.li>
          );
        })}
      </ol>

      {interactive && activeStep && activeDetail && (
        <motion.div
          key={activeStep.label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 max-w-2xl mx-auto rounded-xl bg-white border border-cyan-200 px-5 py-3.5 text-center shadow-xs"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-[#006b83] mr-2">{activeStep.label}:</span>
          <span className="text-sm text-slate-700">{activeDetail}</span>
        </motion.div>
      )}
    </div>
  );
}
