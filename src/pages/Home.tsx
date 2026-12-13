import { RowBadge } from '../components/RowBadge';
import React, { useEffect, useState } from 'react';
import { Page, ContactSource, SectorId, SolutionsSection } from '../types';
import { ArticleReader } from '../components/ArticleReader';
import { ArrowRight, Building2, Globe, Landmark, Award, MapPin, Calendar, ShieldCheck, Users, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { homeCards, solutions, lifecycle, colorClasses, SolutionId } from '../data/solutions';
import { clientSectors, featuredClients } from '../data/clients';
import { SolutionModal } from '../components/SolutionModal';
import { LifecycleStrip } from '../components/LifecycleStrip';

type SectorGalleryCardData = {
  srsRow: string;
  obsRows?: string;
  sectorId: SectorId;
  title: string;
  tagline: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  images: { src: string; alt: string }[];
};

const sectorCardsData: SectorGalleryCardData[] = [
  {
    srsRow: '9A',
    sectorId: 'corporate',
    title: 'Corporate & Industrial',
    tagline: 'Build and manage a workforce that keeps your business moving.',
    desc: 'Recruitment, staffing and HR solutions for organisations seeking skilled talent, efficient workforce operations and the flexibility to respond to changing business requirements.',
    icon: Building2,
    images: [
      { src: '/sectors/corporate-2.jpg', alt: 'Corporate team reviewing workforce analytics presentation' },
      { src: '/sectors/industrial-1.jpg', alt: 'Engineers walking through manufacturing plant floor' },
      { src: '/sectors/industrial-2.jpg', alt: 'Warehouse and logistics team working in aisles' },
      { src: '/sectors/corporate-1.jpg', alt: 'Corporate professionals silhouette in modern office' },
    ],
  },
  {
    srsRow: '9B',
    obsRows: 'O9',
    sectorId: 'government',
    title: 'Government & Public Sector',
    tagline: 'Dependable workforce and operational support for public programmes.',
    desc: 'Recruitment, personnel management and programme support for government institutions and public initiatives, with structured processes, geographical reach and a focus on accountability and compliance.',
    icon: Landmark,
    images: [
      { src: '/sectors/government.jpg', alt: 'Indian government building with tricolour flag' },
      { src: '/sectors/government-2.jpg', alt: 'Indian central government secretariat heritage building in New Delhi' },
      { src: '/sectors/government-3.jpg', alt: 'Public sector institutional administrators coordinating programme documentation' },
      { src: '/sectors/government-4.jpg', alt: 'Modern Indian public sector administration headquarters' },
    ],
  },
  {
    srsRow: '9C',
    obsRows: 'O9',
    sectorId: 'development',
    title: 'Social Impact',
    tagline: 'Helping development organisations deliver where it matters most.',
    desc: 'Recruitment, HR, finance and operational support for UN agencies, international development organisations and NGOs implementing programmes across diverse sectors and geographies.',
    icon: Globe,
    images: [
      { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop', alt: 'Community development work' },
      { src: '/sectors/social-2.jpg', alt: 'Community health coordinators outside rural wellness centre in India' },
      { src: '/sectors/social-3.jpg', alt: 'Youth skill-development and education workshop in India' },
      { src: '/sectors/social-4.jpg', alt: 'Community infrastructure and development field team in India' },
    ],
  },
];

const SectorGalleryCard: React.FC<{
  card: SectorGalleryCardData;
  onSelect: () => void;
}> = ({
  card,
  onSelect,
}) => {
  const [imgIdx, setImgIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const Icon = card.icon;

  useEffect(() => {
    if (paused || card.images.length <= 1) return;
    const timer = window.setInterval(() => {
      setImgIdx((prev) => (prev + 1) % card.images.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused, card.images.length]);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer bg-slate-900"
      onClick={onSelect}
      onMouseEnter={() => {
        if (card.images.length > 1) {
          setImgIdx((prev) => (prev + 1) % card.images.length);
        }
        setPaused(true);
      }}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
        <RowBadge row={card.srsRow} />
        {card.obsRows && <RowBadge row={card.obsRows} variant="obs" />}
      </div>
      <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
        {card.images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Show ${card.title} image ${idx + 1}`}
            onClick={() => setImgIdx(idx)}
            className={`h-1.5 rounded-full transition-all ${imgIdx === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`}
          />
        ))}
      </div>
      {card.images.map((img, idx) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${imgIdx === idx ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-900/15" />
      <div className="absolute inset-x-0 bottom-0 p-7 flex flex-col justify-end">
        <Icon className="w-8 h-8 text-emerald-400 mb-3" />
        <h3 className="text-2xl font-bold text-white mb-1.5">{card.title}</h3>
        <p className="text-emerald-300 text-sm font-semibold leading-snug mb-2 md:min-h-[2.5rem]">{card.tagline}</p>
        <p className="text-slate-200 text-sm leading-relaxed md:min-h-[6rem]">{card.desc}</p>
      </div>
    </div>
  );
};

export function Home({
  setPage,
  navigateToContact,
  navigateToSolutions,
}: {
  setPage: (page: Page) => void;
  navigateToContact: (source: ContactSource) => void;
  navigateToSolutions: (opts?: { section?: SolutionsSection; sector?: SectorId }) => void;
}) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionId | null>(null);
  const [articleIndex, setArticleIndex] = useState<number | null>(null);
  const [showAllClients, setShowAllClients] = useState(false);
  const [clientTab, setClientTab] = useState(0);

  const gateways = [
    { who: 'Organisations', label: 'Explore Workforce Solutions', icon: Building2, page: 'solutions' as Page },
    { who: 'Job Seekers', label: 'Explore Careers', icon: Users, page: 'talent' as Page },
    { who: 'Partners', label: 'Explore our journey & capabilities', icon: Briefcase, page: 'company' as Page },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col"
    >
      {/* 1. Hero */}
      <section className="relative pt-16 md:pt-24 pb-16 md:pb-24 overflow-hidden bg-slate-950">
        <RowBadge row="5" pin="top-left" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00b1d9]/15 border border-[#00b1d9]/35 text-[#38d0f2] text-sm font-medium mb-6 backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-[#00b1d9] animate-pulse" />
              Established 2004 &middot; ISO 9001:2015 Certified
            </div>
            <div className="mb-2"><RowBadge row="1" /></div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">People. Processes. Performance.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white leading-snug mb-3 max-w-2xl font-semibold">
              Integrated workforce and programme support solutions for organisations across India.
            </p>
            <p className="text-base md:text-lg text-slate-200 leading-relaxed mb-9 max-w-2xl">
              We help organisations recruit, deploy and manage talent through integrated staffing, payroll, HR outsourcing, technical assistance and programme management services.
            </p>
          </div>

          <div className="mb-3"><RowBadge row="3" /></div>
          <div className="grid md:grid-cols-3 gap-4">
            {gateways.map((g) => {
              const Icon = g.icon;
              return (
                <button
                  key={g.who}
                  onClick={() => setPage(g.page)}
                  className="group text-left p-5 bg-slate-900/75 hover:bg-slate-900/90 backdrop-blur-md border border-white/25 hover:border-[#00b1d9]/70 rounded-xl transition-all shadow-lg shadow-black/20"
                >
                  <div className="flex items-center gap-2 text-[#38d0f2] text-xs font-semibold uppercase tracking-wider mb-2">
                    <Icon className="w-4 h-4" /> {g.who}
                  </div>
                  <div className="text-white font-semibold flex items-center justify-between gap-2">
                    <span>{g.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#38d0f2] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Credibility Bar */}
      <section className="relative py-6 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-8">
            <RowBadge row="6" />
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Calendar className="w-4 h-4 text-emerald-600 shrink-0" /> 20+ Years
            </div>
            <span className="hidden md:inline text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" /> ISO 9001:2015
            </div>
            <span className="hidden md:inline text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" /> Pan-India Presence
            </div>
            <span className="hidden md:inline text-slate-300" aria-hidden="true">|</span>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700 text-center">
              <Award className="w-4 h-4 text-emerald-600 shrink-0" /> Corporate, Government, International Organisations, Development Partners
            </div>
          </div>
        </div>
      </section>

      {/* 3. Workforce solutions */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex justify-center mb-3"><RowBadge row="8" /></div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Workforce solutions that deliver results</h2>
            <p className="text-lg text-slate-600">From finding the right talent to managing people, processes and programmes, SPC helps organisations operate with confidence.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {homeCards.map((card, idx) => {
              const s = solutions[card.id];
              const Icon = s.icon;
              const c = colorClasses[s.color];
              return (
                <div key={card.id} className="relative bg-white p-8 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:border-cyan-200 transition-all group flex flex-col">
                  <RowBadge row={'8' + 'ABCDEF'[idx]} pin="top-right" />
                  <div className={`w-12 h-12 ${c.bg} ${c.text} rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                  <p className="text-slate-600 mb-6 flex-1 leading-relaxed">{card.desc}</p>
                  <button onClick={() => setSelectedSolution(card.id)} className={`${c.text} font-medium flex items-center gap-1.5 hover:gap-2.5 transition-all self-start`}>
                    Explore solution <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-14 bg-slate-50 rounded-2xl border border-slate-200/80 px-6 py-10">
            <div className="flex justify-center items-center gap-2 mb-3">
              <RowBadge row="8G" />
              <RowBadge row="O11" variant="obs" />
            </div>
            <p className="text-center text-xs font-semibold text-slate-600 uppercase tracking-[0.2em] mb-8">One partner across the workforce lifecycle</p>
            <LifecycleStrip steps={lifecycle} />
            <div className="flex justify-center mt-8 mb-2"><RowBadge row="8H" /></div>
            <p className="text-center text-slate-700 font-medium">A Customised and Connected Service model adapted to each client's requirements.</p>
          </div>
        </div>
      </section>

      {/* 4. Sector Expertise */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex justify-center items-center gap-2 mb-3">
              <RowBadge row="9" />
              <RowBadge row="O8" variant="obs" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Sector Expertise Built on Real World Experience</h2>
            <p className="text-lg text-slate-600">We understand the talent, workforce, operational and compliance requirements of different sectors and tailor our solutions to the needs of each organisation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {sectorCardsData.map((card) => (
              <SectorGalleryCard
                key={card.title}
                card={card}
                onSelect={() => navigateToSolutions({ section: 'sectors', sector: card.sectorId })}
              />
            ))}
          </div>

          <p className="text-center mt-10 flex items-center justify-center gap-2">
            <RowBadge row="O8" variant="obs" />
            <button onClick={() => navigateToSolutions({ section: 'sectors' })} className="text-[#006b83] hover:text-[#00849f] font-medium inline-flex items-center gap-2">
              Explore our Sector Expertise <ArrowRight className="w-4 h-4" />
            </button>
          </p>
        </div>
      </section>

      {/* 5. Credentials */}
      <section className="py-16 md:py-20 bg-[#073f51] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-3"><RowBadge row="10" /></div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience that delivers. Solutions that scale.</h2>
              <p className="text-[#d9f5fc] text-lg mb-8">For over two decades, SPC has helped organisations recruit, deploy and manage people through dependable workforce solutions and programme support.</p>
              <button onClick={() => navigateToContact({ sourcePage: 'home', sourceSection: 'Credentials', ctaName: 'Discuss Your Requirements' })} className="px-6 py-3 bg-[#006b83] text-white hover:bg-[#00849f] rounded-lg font-medium transition-colors">
                Discuss Your Requirements
              </button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#0b5268]/60 p-6 rounded-xl border border-[#00b1d9]/20">
                <div className="text-3xl md:text-4xl font-bold text-[#00b1d9] mb-2">Since 2004</div>
                <div className="text-sm text-[#d9f5fc]">Two decades of workforce experience</div>
              </div>
              <div className="bg-[#0b5268]/60 p-6 rounded-xl border border-[#00b1d9]/20">
                <div className="text-3xl md:text-4xl font-bold text-[#00b1d9] mb-2">25,000<span className="text-2xl">+</span></div>
                <div className="text-sm text-[#d9f5fc]">Hirings</div>
              </div>
              <div className="bg-[#0b5268]/60 p-6 rounded-xl border border-[#00b1d9]/20">
                <div className="text-3xl md:text-4xl font-bold text-[#00b1d9] mb-2">10,000<span className="text-2xl">+</span></div>
                <div className="text-sm text-[#d9f5fc]">Deployments</div>
              </div>
              <div className="bg-[#0b5268]/60 p-6 rounded-xl border border-[#00b1d9]/20">
                <div className="text-3xl md:text-4xl font-bold text-[#00b1d9] mb-2">50<span className="text-2xl">+</span></div>
                <div className="text-sm text-[#d9f5fc]">Major programmes supported</div>
              </div>
              <div className="col-span-2 bg-[#0b5268]/60 p-6 rounded-xl border border-[#00b1d9]/20">
                <div className="text-2xl font-bold text-[#00b1d9] mb-2">Pan-India reach</div>
                <div className="text-sm text-[#d9f5fc]">In programme support and talent management</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clients */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-3"><RowBadge row="7" /></div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.2em] mb-8 text-center">Trusted by organisations across sectors</p>

          {!showAllClients ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 max-w-4xl mx-auto mb-8">
              {featuredClients.map((name) => (
                <div key={name} className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-lg px-3.5 py-2.5">
                  <div className="w-6 h-6 bg-[#073f51] text-white rounded flex items-center justify-center font-bold text-[10px] shrink-0">{name.charAt(0)}</div>
                  <span className="text-slate-700 font-medium text-xs truncate">{name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mb-8">
              <div role="tablist" className="flex flex-wrap justify-center gap-2 mb-6">
                {clientSectors.map((sector, i) => (
                  <button
                    key={sector.name}
                    role="tab"
                    aria-selected={clientTab === i}
                    onClick={() => setClientTab(i)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${clientTab === i ? 'bg-[#006b83] border-[#006b83] text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'}`}
                  >
                    {sector.name}
                  </button>
                ))}
              </div>
              <div role="tabpanel" className="flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
                {clientSectors[clientTab].clients.map((name) => (
                  <div key={name} className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-lg px-3.5 py-2.5">
                    <div className="w-6 h-6 bg-[#073f51] text-white rounded flex items-center justify-center font-bold text-[10px] shrink-0">{name.charAt(0)}</div>
                    <span className="text-slate-700 font-medium text-xs whitespace-nowrap">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-center">
            <button
              onClick={() => setShowAllClients(!showAllClients)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#006b83] text-slate-700 hover:text-[#006b83] transition-colors text-xs font-semibold"
            >
              {showAllClients ? 'Show fewer clients' : 'See more clients'} &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 7. Insights Preview */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <div className="mb-2"><RowBadge row="12" /></div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Insights from the field.</h2>
              <p className="text-lg text-slate-600">Research and analysis drawn from our work across Government, Development Sector, and Corporate organisations in India.</p>
            </div>
            <button onClick={() => setPage('insights')} className="px-6 py-3 bg-slate-900 text-white hover:bg-slate-800 rounded-lg font-medium transition-colors whitespace-nowrap">
              View All Insights
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-shadow group cursor-pointer" onClick={() => setArticleIndex(3)}>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded">REPORT</span>
                <span className="text-sm text-slate-500">Q2 2026</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">Public Health Workforce Trends in India: 2026 Outlook</h3>
              <p className="text-slate-600 mb-6">An analysis of hiring patterns, workforce gaps, and talent availability across National Health Mission and state health programmes.</p>
              <div className="flex items-center gap-2 text-emerald-600 font-medium">
                Read Report <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-shadow group cursor-pointer" onClick={() => setArticleIndex(4)}>
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded">DATA BRIEF</span>
                <span className="text-sm text-slate-500">Updated Quarterly</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">NGO &amp; Development Sector Salary Benchmarks: India</h3>
              <p className="text-slate-600 mb-6">Compensation data and benchmarks across key roles in Indian NGOs, INGOs, and UN-supported programmes.</p>
              <div className="flex items-center gap-2 text-blue-600 font-medium">
                View Data <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="py-16 md:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to discuss your workforce needs?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">Our team is ready to help you find, deploy, and manage the right talent for your programmes and projects.</p>
          <button
            onClick={() => navigateToContact({ sourcePage: 'home', sourceSection: 'Bottom CTA', ctaName: 'Get in Touch' })}
            className="px-8 py-4 bg-[#006b83] hover:bg-[#00849f] text-white rounded-lg font-medium transition-all shadow-lg shadow-[#006b83]/20 inline-flex items-center gap-2"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <SolutionModal
        solution={selectedSolution ? solutions[selectedSolution] : null}
        onClose={() => setSelectedSolution(null)}
        navigateToContact={navigateToContact}
        sourcePage="home"
      />
      {articleIndex !== null && <ArticleReader index={articleIndex} onClose={() => setArticleIndex(null)} onArticle={setArticleIndex} />}
    </motion.div>
  );
}
