import { RowBadge } from './RowBadge';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { Solution, colorClasses } from '../data/solutions';
import { ContactSource } from '../types';

const modalRows: Record<string, string> = { recruitment: '17D', staffing: '17E', payroll: '17F', technical: '17G', 'hr-consulting': '17H', 'project-csr': 'placeholder' };

export function SolutionModal({ solution, onClose, navigateToContact, sourcePage }: {
  solution: Solution | null;
  onClose: () => void;
  navigateToContact: (source: ContactSource) => void;
  sourcePage: string;
}) {
  const c = solution ? colorClasses[solution.color] : null;
  const Icon = solution?.icon;
  return (
    <AnimatePresence>
      {solution && c && Icon && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"
          />
          <motion.div
            role="dialog" aria-modal="true" aria-label={solution.title}
            initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-3xl max-h-[88dvh] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-slate-900 shrink-0">
              <img src={solution.image} alt={solution.imageAlt} className="w-full h-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/20" />
              <button aria-label="Close" onClick={onClose} className="absolute top-4 right-4 p-2 text-white/90 hover:text-white bg-slate-900/50 hover:bg-slate-900/80 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white/95 shadow ${c.text}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="mb-1"><RowBadge row={`13 · ${modalRows[solution.id]}`} /></div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">{solution.title}</h3>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50">
              <p className={`text-lg font-semibold mb-5 ${c.text}`}>{solution.tagline}</p>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {solution.intro.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {solution.sections && (
                <div className="mt-8 space-y-6">
                  {solution.sections.map((s) => (
                    <div key={s.title} className="bg-white rounded-xl border border-slate-100 p-5">
                      <h4 className="font-bold text-slate-900 mb-2">{s.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{s.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 bg-white border-t border-slate-100">
              <button
                onClick={() => { onClose(); navigateToContact({ sourcePage, sourceSection: solution.title, ctaName: 'Discuss your requirement' }); }}
                className={`w-full py-3.5 text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${c.btn}`}
              >
                Discuss your requirement <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
