import { RowBadge } from '../components/RowBadge';
import { SubmissionForm } from '../components/SubmissionForm';
import React, { useState } from 'react';
import { Page, ContactSource } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, Search, FileText, ClipboardCheck, Handshake } from 'lucide-react';
import { solutions, solutionsOrder, lifecycle, colorClasses, SolutionId } from '../data/solutions';
import { SolutionModal } from '../components/SolutionModal';
import { LifecycleStrip } from '../components/LifecycleStrip';

export function Solutions({ setPage: _setPage, navigateToContact }: { setPage: (page: Page) => void; navigateToContact: (source: ContactSource) => void }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<SolutionId | null>(null);

  const heroLifecycle = lifecycle
    .filter((step) => ['Recruit', 'Deploy', 'Manage', 'Payments', 'Comply', 'Report'].includes(step.label))
    .map((step) => (step.label === 'Payments' ? { ...step, label: 'Pay' } : step));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col bg-white"
    >
      {/* Hero */}
      <section className="pt-16 md:pt-20 pb-12 md:pb-16 bg-gradient-to-br from-[#073f51] via-[#094a5e] to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-3"><RowBadge row="17" /></div>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
                Integrated Workforce &amp; Management Solutions
              </h1>
              <p className="text-xl text-[#d9f5fc] leading-relaxed mb-8">
                From talent acquisition and workforce operations to institutional programme support, SPC helps organisations recruit, deploy and manage people, strengthen processes and deliver results.
              </p>
              <button
                onClick={() => navigateToContact({ sourcePage: 'solutions', sourceSection: 'Hero', ctaName: 'Discuss your requirements' })}
                className="px-6 py-3 bg-[#006b83] hover:bg-[#00849f] border border-[#00b1d9]/35 text-white rounded-lg font-medium transition-colors shadow-lg shadow-black/20 inline-flex items-center gap-2"
              >
                Discuss your requirements <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="relative bg-white text-slate-900 rounded-2xl border border-slate-200/80 shadow-xl p-6 md:p-8">
              <RowBadge row="17A" pin="top-right" />
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.2em] mb-6 text-center">The workforce lifecycle</p>
              <LifecycleStrip steps={heroLifecycle} layout="grid3" />
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionsOrder.map((id, index) => {
              const s = solutions[id];
              const Icon = s.icon;
              const c = colorClasses[s.color];
              return (
                <div key={id} className="relative bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-md hover:border-cyan-200 transition-all flex flex-col">
                  <RowBadge row={index < 4 ? '17B' : '17C'} pin="top-right" />
                  <div className={`w-12 h-12 ${c.bg} ${c.text} rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{index + 1}. {s.title}</h3>
                  <p className="text-slate-600 mb-6 flex-1 leading-relaxed">{s.solutionsDesc}</p>
                  <button
                    onClick={() => setSelectedSolution(id)}
                    className={`${c.text} font-medium w-full pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-left group`}
                  >
                    <span className="leading-snug">{s.exploreLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 md:py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How we work</h2>
            <p className="text-lg text-slate-600 max-w-2xl">Every engagement follows a structured approach. We focus on understanding the context before committing to action.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', icon: Search, title: 'Understand', desc: 'We start by understanding your sector, programme, organisational context, and specific workforce challenges before proposing anything.' },
              { step: '02', icon: FileText, title: 'Assess', desc: 'We evaluate talent availability, timelines, compliance requirements, and budget constraints to give you a realistic picture.' },
              { step: '03', icon: ClipboardCheck, title: 'Execute', desc: 'We deploy our teams, begin sourcing or operations, and manage the process end-to-end with regular reporting.' },
              { step: '04', icon: Handshake, title: 'Support', desc: 'We stay engaged beyond deployment. Onboarding support, performance tracking, and issue resolution are part of every engagement.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative">
                  <div className="text-5xl font-bold text-slate-100 mb-4">{item.step}</div>
                  <Icon className="w-6 h-6 text-emerald-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof - Execution Numbers */}
      <section className="py-12 md:py-16 bg-[#073f51] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-[#00b1d9] mb-2">Since 2004</div>
              <div className="text-sm text-[#d9f5fc]">Two decades of experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00b1d9] mb-2">25,000+</div>
              <div className="text-sm text-[#d9f5fc]">Hirings</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00b1d9] mb-2">10,000+</div>
              <div className="text-sm text-[#d9f5fc]">Deployments</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#00b1d9] mb-2">50+</div>
              <div className="text-sm text-[#d9f5fc]">Major programmes supported</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-3xl font-bold text-[#00b1d9] mb-2">Pan-India</div>
              <div className="text-sm text-[#d9f5fc]">Talent &amp; programme reach</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feasibility Assessment */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Not sure where to start?</h2>
            <p className="text-lg text-slate-600 mb-4">
              If you have a hiring requirement or workforce challenge but need clarity on feasibility, timelines, or costs, we can help.
            </p>
            <p className="text-slate-600 mb-8">
              Share your requirement and our consultants will prepare a feasibility assessment covering talent availability, compensation benchmarks, and realistic hiring timelines for your specific role and geography.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-2"
              >
                Request a feasibility assessment <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigateToContact({ sourcePage: 'solutions', sourceSection: 'Feasibility', ctaName: 'Talk to our team' })}
                className="px-6 py-3 border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-white transition-colors inline-flex items-center justify-center gap-2"
              >
                Or talk to our team directly
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 md:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a workforce challenge?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">Whether it's a large-scale recruitment drive, an HR outsourcing decision, or staffing a government programme, our team is ready to help.</p>
          <button
            onClick={() => navigateToContact({ sourcePage: 'solutions', sourceSection: 'Bottom CTA', ctaName: 'Get in Touch' })}
            className="px-8 py-4 bg-[#006b83] hover:bg-[#00849f] text-white rounded-lg font-medium transition-all shadow-lg shadow-[#006b83]/20 inline-flex items-center gap-2"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Feasibility Assessment Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-6 sm:p-8 max-h-[85dvh] overflow-y-auto">
                <div className="flex justify-between items-start gap-4 mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Request a Feasibility Assessment</h3>
                  <button aria-label="Close assessment form" onClick={() => setIsModalOpen(false)}><X className="w-5 h-5" /></button>
                </div>
                <SubmissionForm kind="assessment-requests" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <SolutionModal
        solution={selectedSolution ? solutions[selectedSolution] : null}
        onClose={() => setSelectedSolution(null)}
        navigateToContact={navigateToContact}
        sourcePage="solutions"
      />
    </motion.div>
  );
}
