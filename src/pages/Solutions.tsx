import { RowBadge } from '../components/RowBadge';
import { SubmissionForm } from '../components/SubmissionForm';
import React, { useState } from 'react';
import { Page, ContactSource, SectorId, SolutionsSection } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  X,
  Search,
  FileText,
  ClipboardCheck,
  Handshake,
  CheckCircle2,
  Landmark,
  HeartPulse,
  Building2,
  Globe,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { solutions, solutionsOrder, lifecycle, colorClasses, SolutionId } from '../data/solutions';
import { sectorsList, sectorsById } from '../data/sectors';
import { SolutionModal } from '../components/SolutionModal';
import { LifecycleStrip } from '../components/LifecycleStrip';

const sectorIcons: Record<SectorId, React.ComponentType<{ className?: string }>> = {
  government: Landmark,
  'public-health': HeartPulse,
  corporate: Building2,
  development: Globe,
};

export function Solutions({
  setPage: _setPage,
  navigateToContact,
  activeSector = 'government',
  setActiveSector,
  activeTab = 'services',
  setActiveTab,
}: {
  setPage: (page: Page) => void;
  navigateToContact: (source: ContactSource) => void;
  activeSector?: SectorId;
  setActiveSector?: (sector: SectorId) => void;
  activeTab?: SolutionsSection;
  setActiveTab?: (tab: SolutionsSection) => void;
}) {
  const [localSector, setLocalSector] = useState<SectorId>(activeSector);
  const [localTab, setLocalTab] = useState<SolutionsSection>(activeTab);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<SolutionId | null>(null);
  const [activeWorkStep, setActiveWorkStep] = useState<number>(0);
  const [activeApproachStep, setActiveApproachStep] = useState<number>(0);

  const currentSectorId = setActiveSector ? activeSector : localSector;
  const selectSector = (id: SectorId) => {
    setActiveApproachStep(0);
    if (setActiveSector) setActiveSector(id);
    else setLocalSector(id);
  };

  const currentTab = setActiveTab ? activeTab : localTab;
  const jumpToSection = (section: SolutionsSection) => {
    if (setActiveTab) setActiveTab(section);
    else setLocalTab(section);
    const targetId = section === 'sectors' ? 'solutions-sectors' : 'solutions-services';
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const sector = sectorsById[currentSectorId] ?? sectorsList[0];
  const SectorIcon = sectorIcons[sector.id];

  const howWeWorkSteps = [
    { step: '01', icon: Search, title: 'Understand', desc: 'We start by understanding your sector, programme, organisational context, and specific workforce challenges before proposing anything.' },
    { step: '02', icon: FileText, title: 'Assess', desc: 'We evaluate talent availability, timelines, compliance requirements, and budget constraints to give you a realistic picture.' },
    { step: '03', icon: ClipboardCheck, title: 'Execute', desc: 'We deploy our teams, begin sourcing or operations, and manage the process end-to-end with regular reporting.' },
    { step: '04', icon: Handshake, title: 'Support', desc: 'We stay engaged beyond deployment. Onboarding support, performance tracking, and issue resolution are part of every engagement.' },
  ];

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
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
                <RowBadge row="O7" variant="obs" />
                <RowBadge row="O11" variant="obs" />
                <RowBadge row="17A" />
              </div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.2em] mb-6 text-center">The workforce lifecycle</p>
              <LifecycleStrip steps={lifecycle} layout="grid4" />
            </div>
          </div>
        </div>
      </section>

      {/* BCG About-style Industries (Sectors) & Capabilities (Services) Overview Switcher */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <RowBadge row="O6" variant="obs" />
            <Layers className="w-4 h-4 text-[#006b83]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Capabilities &amp; Sectors</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => jumpToSection('services')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                currentTab === 'services'
                  ? 'bg-[#073f51] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Services (6)
            </button>
            <button
              onClick={() => jumpToSection('sectors')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                currentTab === 'sectors'
                  ? 'bg-[#073f51] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Sectors (4)
            </button>
            <span className="hidden md:inline-block h-4 w-px bg-slate-200 mx-1" />
            <div className="hidden md:flex items-center gap-1.5">
              {sectorsList.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    selectSector(s.id);
                    jumpToSection('sectors');
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    currentTab === 'sectors' && currentSectorId === s.id
                      ? 'bg-cyan-50 text-[#006b83] ring-1 ring-[#006b83]/40'
                      : 'text-slate-600 hover:text-[#006b83] hover:bg-slate-50'
                  }`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="solutions-services" className="py-16 md:py-24 scroll-mt-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <RowBadge row="O10" variant="obs" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#006b83]">Capabilities</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Services</h2>
            </div>
            <p className="text-slate-600 max-w-xl text-sm md:text-base">
              Six connected service lines designed to help organisations recruit, deploy, pay, comply, and scale programmes across India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionsOrder.map((id, index) => {
              const s = solutions[id];
              const Icon = s.icon;
              const c = colorClasses[s.color];
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="group relative bg-white rounded-2xl border border-slate-200 hover:shadow-lg hover:border-cyan-200 transition-all flex flex-col overflow-hidden"
                >
                  <RowBadge row={index < 4 ? '17B' : '17C'} pin="top-right" />
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2">
                      <div className={`w-10 h-10 ${c.bg} ${c.text} rounded-xl flex items-center justify-center shadow-sm`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-white/95 bg-slate-900/60 backdrop-blur-xs px-2.5 py-1 rounded-full">
                        Service 0{index + 1}
                      </span>
                    </div>
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{index + 1}. {s.title}</h3>
                    <p className="text-slate-600 mb-6 flex-1 leading-relaxed text-sm md:text-base">{s.solutionsDesc}</p>
                    <button
                      onClick={() => setSelectedSolution(id)}
                      className={`${c.text} font-medium w-full pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-left group/btn`}
                    >
                      <span className="leading-snug">{s.exploreLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors Section (BCG Industries format + full observation verbatim copy) */}
      <section id="solutions-sectors" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <RowBadge row="O6" variant="obs" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#006b83]">Industries &amp; Sectors</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Sectors We Serve</h2>
            </div>
            <p className="text-slate-600 max-w-xl text-sm md:text-base">
              Select a sector to explore how SPC supports organisations across government institutions, public health programmes, corporate enterprises, and development initiatives.
            </p>
          </div>

          {/* 4-Sector Interactive Selector Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {sectorsList.map((item) => {
              const Icon = sectorIcons[item.id];
              const isSelected = item.id === sector.id;
              return (
                <button
                  key={item.id}
                  onClick={() => selectSector(item.id)}
                  className={`text-left p-4 rounded-xl border transition-all flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-[#073f51] text-white border-[#073f51] shadow-md'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-[#006b83]/50 hover:shadow-xs'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-white/15 text-[#38d0f2]' : 'bg-cyan-50 text-[#006b83]'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-[#38d0f2]' : 'text-slate-400'}`}>
                      Sector 0{item.number}
                    </div>
                    <div className="font-bold text-sm leading-snug truncate">{item.name}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Sector Deep-Dive Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={sector.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Sector Intro Header */}
              <div className="p-8 md:p-12 bg-gradient-to-br from-[#073f51] via-[#094a5e] to-slate-900 text-white">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#38d0f2] text-xs font-bold uppercase tracking-wider mb-5">
                  <SectorIcon className="w-3.5 h-3.5" />
                  <span>{sector.number}. {sector.name}</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight mb-6 max-w-4xl leading-tight">
                  {sector.headline}
                </h3>
                <div className="space-y-4 text-[#d9f5fc] text-base md:text-lg leading-relaxed max-w-4xl mb-8">
                  {sector.intro.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => navigateToContact({ sourcePage: 'solutions', sourceSection: `Sector: ${sector.name}`, ctaName: sector.primaryCta })}
                    className="px-6 py-3 bg-[#006b83] hover:bg-[#00849f] border border-[#00b1d9]/40 text-white rounded-lg font-medium transition-colors inline-flex items-center gap-2"
                  >
                    {sector.primaryCta} <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => jumpToSection('services')}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white rounded-lg font-medium transition-colors inline-flex items-center gap-2"
                  >
                    {sector.secondaryCta}
                  </button>
                </div>
              </div>

              <div className="p-8 md:p-12 space-y-14">
                {/* Understanding Requirements */}
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-7 md:p-9">
                  <h4 className="text-2xl font-bold text-slate-900 mb-4">{sector.understandingTitle}</h4>
                  {sector.understandingIntro?.map((p, i) => (
                    <p key={i} className="text-slate-600 text-base leading-relaxed mb-4">{p}</p>
                  ))}
                  {sector.understandingListLead && (
                    <p className="font-semibold text-slate-800 text-sm mb-3">{sector.understandingListLead}</p>
                  )}
                  <ul className="grid md:grid-cols-2 gap-3 mb-5">
                    {sector.understandingBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700 bg-white rounded-xl p-3.5 border border-slate-200/80">
                        <CheckCircle2 className="w-4 h-4 text-[#006b83] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {sector.understandingOutro && (
                    <p className="text-slate-700 font-medium text-sm">{sector.understandingOutro}</p>
                  )}
                </div>

                {/* How SPC Supports */}
                <div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-6">{sector.supportTitle}</h4>
                  <div className="grid md:grid-cols-2 gap-5">
                    {sector.supportItems.map((item) => (
                      <div key={item.title} className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-cyan-200 transition-colors">
                        <h5 className="text-lg font-bold text-[#073f51] mb-2.5">{item.title}</h5>
                        {item.desc && <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>}
                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                            {item.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2 text-xs md:text-sm text-slate-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#006b83] mt-1.5 shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stakeholders (when applicable) */}
                {sector.stakeholders && (
                  <div className="bg-cyan-50/60 rounded-2xl border border-cyan-200/80 p-7 md:p-9">
                    <h4 className="text-2xl font-bold text-slate-900 mb-3">{sector.stakeholders.title}</h4>
                    <p className="text-slate-700 font-medium text-sm mb-4">{sector.stakeholders.lead}</p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                      {sector.stakeholders.bullets.map((st) => (
                        <div key={st} className="bg-white rounded-xl border border-cyan-100 px-4 py-3 text-sm text-slate-700 flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-[#006b83] shrink-0 mt-0.5" />
                          <span>{st}</span>
                        </div>
                      ))}
                    </div>
                    {sector.stakeholders.outro && (
                      <p className="text-slate-600 text-sm">{sector.stakeholders.outro}</p>
                    )}
                  </div>
                )}

                {/* Interactive Fade-In Sector Approach Flow (O11) */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <RowBadge row="O11" variant="obs" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#006b83]">Engagement Flow</span>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-6">{sector.approachTitle}</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sector.approachSteps.map((step, idx) => {
                      const isActive = activeApproachStep === idx;
                      return (
                        <motion.button
                          type="button"
                          key={step.title}
                          initial={{ opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.35, delay: idx * 0.06 }}
                          onMouseEnter={() => setActiveApproachStep(idx)}
                          onClick={() => setActiveApproachStep(idx)}
                          className={`text-left p-5 rounded-2xl border transition-all ${
                            isActive
                              ? 'bg-[#073f51] text-white border-[#073f51] shadow-md -translate-y-0.5'
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-[#006b83]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                              isActive ? 'bg-white/15 text-[#38d0f2]' : 'bg-white text-[#006b83] border border-slate-200'
                            }`}>
                              Step 0{idx + 1}
                            </span>
                            {idx < sector.approachSteps.length - 1 && (
                              <ArrowRight className={`w-4 h-4 ${isActive ? 'text-[#38d0f2]' : 'text-slate-400'}`} />
                            )}
                          </div>
                          <h5 className={`font-bold text-base mb-1.5 ${isActive ? 'text-white' : 'text-slate-900'}`}>{step.title}</h5>
                          <p className={`text-sm leading-relaxed ${isActive ? 'text-[#d9f5fc]' : 'text-slate-600'}`}>{step.desc}</p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Why SPC & Closing CTA */}
                <div className="grid lg:grid-cols-5 gap-6 items-stretch">
                  <div className="lg:col-span-3 bg-slate-50 rounded-2xl border border-slate-200 p-7">
                    <h4 className="text-xl font-bold text-slate-900 mb-4">{sector.whyTitle}</h4>
                    <div className="space-y-3">
                      {sector.whyItems.map((why) => (
                        <div key={why.label} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <p className="text-slate-700">
                            <span className="font-bold text-slate-900">{why.label}:</span> {why.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-2 bg-[#073f51] text-white rounded-2xl p-7 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-bold mb-3">{sector.closingTitle}</h4>
                      {sector.closingText && (
                        <p className="text-sm text-[#d9f5fc] leading-relaxed mb-6">{sector.closingText}</p>
                      )}
                    </div>
                    <button
                      onClick={() => navigateToContact({ sourcePage: 'solutions', sourceSection: `Sector Closing: ${sector.name}`, ctaName: sector.closingCta ?? sector.primaryCta })}
                      className="w-full px-5 py-3 bg-[#006b83] hover:bg-[#00849f] border border-[#00b1d9]/40 text-white rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                    >
                      {sector.closingCta ?? sector.primaryCta} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* How We Work (Interactive fade-in flow — O11) */}
      <section className="py-16 md:py-24 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-2">
              <RowBadge row="O11" variant="obs" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#006b83]">Execution Model</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How we work</h2>
            <p className="text-lg text-slate-600 max-w-2xl">Every engagement follows a structured approach. We focus on understanding the context before committing to action.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {howWeWorkSteps.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeWorkStep === idx;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  onMouseEnter={() => setActiveWorkStep(idx)}
                  onClick={() => setActiveWorkStep(idx)}
                  className={`relative p-6 rounded-2xl border cursor-pointer transition-all ${
                    isActive
                      ? 'bg-cyan-50/70 border-[#006b83]/50 shadow-md -translate-y-1'
                      : 'bg-slate-50/60 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className={`text-5xl font-bold mb-4 transition-colors ${isActive ? 'text-[#073f51]' : 'text-slate-600'}`}>{item.step}</div>
                  <Icon className="w-6 h-6 text-emerald-600 mb-3" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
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
