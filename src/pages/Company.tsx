import { RowBadge } from '../components/RowBadge';
import { SubmissionForm } from '../components/SubmissionForm';
import React, { useState } from 'react';
import { Page, ContactSource } from '../types';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Users,
  Globe,
  Landmark,
  Building2,
  Award,
  Calendar,
  Briefcase,
  Wallet,
  Handshake,
  HeartHandshake,
  Cpu,
  ArrowRight,
  Quote,
  CheckCircle2,
} from 'lucide-react';
import { clientSectors } from '../data/clients';

type TestimonialCategory = 'All Stories' | 'Corporate' | 'Government & Public Health' | 'Development Sector';

const testimonials: {
  id: string;
  category: Exclude<TestimonialCategory, 'All Stories'>;
  organisationType: string;
  headline: string;
  challenge: string;
  outcome: string;
  quote: string;
  author: string;
  role: string;
  location: string;
}[] = [
  {
    id: 'corp-mfg',
    category: 'Corporate',
    organisationType: 'Multi-Plant Manufacturing Group',
    headline: 'Scaling compliant contract staffing and payroll across multiple facilities',
    challenge: 'Managing distributed plant onboarding, monthly payroll accuracy, and state-wise statutory compliance under tight operational timelines.',
    outcome: 'Standardised workforce deployment and centralised payroll coordination across locations.',
    quote: 'SPC brings operational discipline that goes well beyond hiring. Their teams manage onboarding, payroll accuracy, and statutory compliance seamlessly across our sites.',
    author: 'VP – Human Resources',
    role: 'Leading Industrial & Automotive Manufacturer (Placeholder)',
    location: 'Pan-India Operations',
  },
  {
    id: 'govt-ph',
    category: 'Government & Public Health',
    organisationType: 'State Public Health Programme',
    headline: 'Deploying specialised programme teams across districts on schedule',
    challenge: 'Mobilising technical specialists and field support personnel across multiple states and remote districts with transparent documentation.',
    outcome: 'Structured multi-state mobilisation with continuous administrative and reporting support.',
    quote: 'Having one partner handle recruitment, field deployment, and compliance reporting gave our programme teams the bandwidth to focus on public health delivery.',
    author: 'Programme Director',
    role: 'Public Health Technical Assistance Unit (Placeholder)',
    location: 'Multi-State Coverage',
  },
  {
    id: 'dev-un',
    category: 'Development Sector',
    organisationType: 'International Development Partner',
    headline: 'Integrated HR, finance, and logistics coordination for multi-year initiatives',
    challenge: 'Coordinating project personnel lifecycle, logistics, and operational administration for geographically dispersed field teams.',
    outcome: 'Reliable end-to-end personnel and programme administration aligned with donor guidelines.',
    quote: 'SPC understands the ground realities of development programmes in India. Their responsiveness and ownership across remote locations make them a dependable partner.',
    author: 'Head of Operations',
    role: 'International NGO & Development Agency (Placeholder)',
    location: 'National & State Programmes',
  },
];

const journeyMilestones = [
  {
    year: '2004',
    title: 'The Beginnings',
    desc: 'Started in New Delhi as a specialist recruitment firm built on integrity and connecting the right talent with the right opportunities.',
  },
  {
    year: 'Expansion',
    title: 'Multi-Sector & Pan-India Reach',
    desc: 'Grew to partner with corporate enterprises, government institutions, UN agencies, and international development organisations across India.',
  },
  {
    year: 'ISO 9001:2015',
    title: 'Structured Systems & Compliance',
    desc: 'Strengthened payroll, statutory compliance, HR outsourcing, and technology-enabled programme management capabilities.',
  },
  {
    year: 'Today',
    title: 'Integrated Solutions Partner',
    desc: 'Supporting complex programmes and workforces end-to-end — with 25,000+ hirings, 10,000+ deployments, and 50+ major programmes supported.',
  },
];

const clientCatalog: { name: string; initials: string; sector: string; accent: string }[] = [
  { name: 'UNICEF', initials: 'U', sector: 'Social Impact', accent: 'bg-sky-600 text-white' },
  { name: 'ArcelorMittal', initials: 'AM', sector: 'Corporate & Industrial', accent: 'bg-slate-800 text-white' },
  { name: 'DFID', initials: 'D', sector: 'Social Impact', accent: 'bg-blue-600 text-white' },
  { name: 'Welspun', initials: 'W', sector: 'Corporate & Industrial', accent: 'bg-slate-800 text-white' },
  { name: 'UNFPA', initials: 'UN', sector: 'Social Impact', accent: 'bg-sky-50 text-sky-800' },
  { name: 'Jubilant', initials: 'J', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'Save the Children', initials: 'SC', sector: 'Social Impact', accent: 'bg-emerald-50 text-emerald-800' },
  { name: 'Voltas Limited', initials: 'V', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'World Vision', initials: 'WV', sector: 'Social Impact', accent: 'bg-emerald-50 text-emerald-800' },
  { name: 'ORIX', initials: 'O', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'SIDBI', initials: 'S', sector: 'Government & Public Sector', accent: 'bg-cyan-50 text-[#006b83]' },
  { name: 'Visteon', initials: 'Vi', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'CRY', initials: 'C', sector: 'Social Impact', accent: 'bg-emerald-50 text-emerald-800' },
  { name: 'Kawasaki', initials: 'K', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'FISME', initials: 'F', sector: 'Government & Public Sector', accent: 'bg-cyan-50 text-[#006b83]' },
  { name: 'Bajaj Industries', initials: 'BI', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'IDEI', initials: 'ID', sector: 'Social Impact', accent: 'bg-emerald-50 text-emerald-800' },
  { name: 'GVK Pharma', initials: 'GVK', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
  { name: 'PHFI', initials: 'PH', sector: 'Government & Public Sector', accent: 'bg-cyan-50 text-[#006b83]' },
  { name: "Bakson's", initials: 'B', sector: 'Corporate & Industrial', accent: 'bg-[#073f51]/10 text-[#073f51]' },
];

export function Company({ setPage, contactSource }: { setPage: (page: Page) => void; contactSource: ContactSource | null; navigateToContact: (source: ContactSource) => void }) {
  const [testimonialFilter, setTestimonialFilter] = useState<TestimonialCategory>('All Stories');
  const [clientSectorFilter, setClientSectorFilter] = useState<string>('All');

  const visibleTestimonials =
    testimonialFilter === 'All Stories'
      ? testimonials
      : testimonials.filter((t) => t.category === testimonialFilter);

  const visibleClients =
    clientSectorFilter === 'All'
      ? clientCatalog
      : clientCatalog.filter((c) => c.sector === clientSectorFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col bg-white min-h-screen"
    >
      {/* Hero */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-[#073f51] via-[#094a5e] to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-3"><RowBadge row="16" /></div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Two Decades of Experience. One Commitment to Excellence.
            </h1>
            <p className="text-xl text-[#d9f5fc] leading-relaxed">
              SPC Management Services was founded in 2004 on the belief that great strategy fails without the right people to execute it. We bridge that gap across Government, Development Sector, Public Health, and Corporate organisations.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story (Randstad "Our History" inspired) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-14">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-2">
                <RowBadge row="16A" />
                <RowBadge row="O1" variant="obs" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Story</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  We began our journey in 2004 with a modest vision and a commitment to connecting the right talent with the right opportunities. Over the past two decades, we have evolved from a specialist recruitment firm into a comprehensive workforce solutions partner, serving some of India's most demanding sectors.
                </p>
                <p>
                  Over the years, we have partnered with corporate organisations, government institutions, UN agencies and international development organisations across India. Today, SPC offers a wide range of services, including recruitment, HR outsourcing, staffing and workforce management, management consulting, and project implementation support for large-scale programmes.
                </p>
                <p>
                  We believe that building successful organisations requires more than just finding the right people. It takes reliable processes, responsive service and a deep understanding of business needs and operational challenges. Going beyond traditional recruitment, we bring together our pan-India presence, experienced professionals and technology-enabled approach to deliver integrated workforce solutions that create lasting value for our clients.
                </p>
                <p>
                  Our work is guided by more than experience and expertise. It is shaped by integrity in everything we do, ownership of every responsibility we undertake, and a commitment to delivering results our clients can trust. These values influence how we work with our clients, engage with our people and deliver on every commitment.
                </p>
                <p>
                  For over two decades, we have remained committed to building partnerships that make organisations stronger and programmes more effective.
                </p>
              </div>

              {/* Randstad-style chronological journey milestones */}
              <div className="mt-14 pt-10 border-t border-slate-200">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#006b83] mb-2">The Journey So Far</p>
                <h3 className="text-xl font-bold text-slate-900 mb-6">Two decades of evolving alongside India's key sectors</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {journeyMilestones.map((m, idx) => (
                    <motion.div
                      key={m.year}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      className="relative pl-5 border-l-2 border-[#006b83]/35 hover:border-[#006b83] bg-slate-50/70 rounded-r-xl p-4 transition-colors"
                    >
                      <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#073f51] text-white mb-2">
                        {m.year}
                      </span>
                      <h4 className="font-bold text-slate-900 mb-1">{m.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Facts */}
            <div>
              <div className="relative bg-slate-50 rounded-2xl border border-slate-200 p-8 sticky top-28">
                <RowBadge row="16B" pin="top-right" />
                <h3 className="text-lg font-bold text-slate-900 mb-6">Key Facts</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                    <Calendar className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">Est. 2004</div>
                      <div className="text-sm text-slate-500">Founded</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">ISO 9001:2015</div>
                      <div className="text-sm text-slate-500">Certified</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                    <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">Pan-India</div>
                      <div className="text-sm text-slate-500">Operational Presence</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                    <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">Government &amp; Social Sector, Technology, Manufacturing, and Services</div>
                      <div className="text-sm text-slate-500">Key Sectors</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-1 text-center">
                    <div className="bg-white rounded-xl p-3 border border-slate-200">
                      <div className="text-xl font-extrabold text-[#073f51]">25,000+</div>
                      <div className="text-xs text-slate-500">Hirings</div>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-slate-200">
                      <div className="text-xl font-extrabold text-[#073f51]">50+</div>
                      <div className="text-xs text-slate-500">Programmes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-[#073f51] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-3"><RowBadge row="16C" /></div>
          <p className="text-sm font-medium text-[#00b1d9] uppercase tracking-wider mb-6">Our Vision</p>
          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed text-[#effbff]">
            "To be a trusted partner to organisations, known for our integrity, expertise and commitment to delivering results with a strong sense of social responsibility."
          </blockquote>
        </div>
      </section>

      {/* What We Do (Randstad structured showcase) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <RowBadge row="16D" />
                <RowBadge row="O2" variant="obs" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">What We Do</h2>
              <p className="text-lg text-slate-600 max-w-3xl">
                We help organisations recruit, deploy and manage talent, strengthen HR processes, and implement programmes effectively. Our integrated solutions bring together recruitment expertise, workforce management, HR outsourcing and management consulting to address diverse organisational and operational needs.
              </p>
            </div>
            <button
              onClick={() => setPage('solutions')}
              className="shrink-0 px-5 py-2.5 rounded-lg border border-slate-300 hover:border-[#006b83] text-slate-800 hover:text-[#006b83] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              Explore Solutions <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { num: '01', icon: Users, title: 'Recruitment & Talent Acquisition', desc: 'Executive search, leadership hiring, specialist recruitment and large-scale recruitment across sectors and locations.' },
              { num: '02', icon: Briefcase, title: 'Staffing & Workforce Management', desc: 'Project-based and contract staffing, workforce deployment, onboarding and employee lifecycle management across India.' },
              { num: '03', icon: Wallet, title: 'Payroll, Compliance & HR Outsourcing', desc: 'Technology-enabled payroll processing, statutory compliance and outsourced HR operations for organisations of different sizes.' },
              { num: '04', icon: Globe, title: 'Technical Assistance & Programme Support', desc: 'Recruitment, personnel management, finance and logistics support for government, UN and international development programmes.' },
              { num: '05', icon: Handshake, title: 'HR & Management Consulting', desc: 'Performance management, compensation benchmarking, competency mapping, organisational restructuring and technology-enabled HR solutions.' },
              { num: '06', icon: HeartHandshake, title: 'Project Management & CSR Advisory', desc: 'Project planning and management support, CSR policy development and advisory services for corporate and public sector organisations.' },
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  onClick={() => setPage('solutions')}
                  className="group cursor-pointer bg-slate-50/70 hover:bg-white p-7 rounded-2xl border border-slate-200 hover:border-[#006b83]/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 bg-cyan-50 text-[#006b83] rounded-xl flex items-center justify-center group-hover:bg-[#006b83] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-extrabold tracking-widest text-slate-400 group-hover:text-[#006b83] transition-colors">{service.num}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2.5 group-hover:text-[#006b83] transition-colors">{service.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-[#006b83]">
                    <span>View capability details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why SPC (Randstad structured pillars) */}
      <section className="py-16 md:py-20 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <RowBadge row="16E" />
            <RowBadge row="O3" variant="obs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <h2 className="text-3xl font-bold text-slate-900">Why SPC</h2>
            <p className="text-slate-600 max-w-xl text-sm md:text-base">Trusted processes, pan-India operational reach, and technology-enabled execution built over two decades.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, tag: 'Since 2004', title: '22 Years of Experience', desc: 'More than two decades of experience across recruitment, staffing, HR and programme support.' },
              { icon: MapPin, tag: 'Multi-State', title: 'Pan-India Reach', desc: 'Experience of managing recruitment and workforce assignments across multiple states and remote locations.' },
              { icon: Cpu, tag: 'Digital HR', title: 'Technology Enabled Delivery', desc: 'Using recruitment systems, payroll technology, HRMS and digital solutions to improve operational efficiency.' },
              { icon: Users, tag: 'Tailored Model', title: 'Client Focused Approach', desc: 'Working closely with clients to understand their requirements and deliver practical, need based solutions.' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="bg-white p-7 rounded-2xl border border-slate-200 border-t-4 border-t-[#006b83] hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 bg-cyan-50 text-[#006b83] rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">{item.tag}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Sectors we serve</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Landmark, title: 'Government', desc: 'Ministry programmes, public sector initiatives, and state/central government projects.' },
              { icon: Globe, title: 'Development Sector', desc: 'NGOs, INGOs, UN agencies, and international development organisations.' },
              { icon: Building2, title: 'Public Health', desc: 'Healthcare workforce recruitment and public health programme support.' },
              { icon: Users, title: 'Corporate', desc: 'Recruitment, HR outsourcing, and consulting for enterprises.' },
            ].map((sector) => {
              const Icon = sector.icon;
              return (
                <div key={sector.title} className="bg-slate-50/80 p-6 rounded-xl border border-slate-200">
                  <Icon className="w-8 h-8 text-emerald-600 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{sector.title}</h3>
                  <p className="text-slate-600 text-sm">{sector.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials (ADP India in.adp.com inspired) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <RowBadge row="O4" variant="obs" />
                <span className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  Sample client stories — awaiting verified SPC quotes
                </span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Client Stories &amp; Testimonials</h2>
              <p className="text-lg text-slate-600 max-w-2xl">
                Real challenges, structured delivery, and lasting partnerships across India&apos;s enterprises, public institutions, and development programmes.
              </p>
            </div>

            {/* ADP-style sector filter */}
            <div className="flex flex-wrap gap-2">
              {(['All Stories', 'Corporate', 'Government & Public Health', 'Development Sector'] as TestimonialCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTestimonialFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    testimonialFilter === cat
                      ? 'bg-[#073f51] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {visibleTestimonials.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-7 flex flex-col justify-between hover:bg-white hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#006b83] bg-cyan-50 border border-cyan-200/80 px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-500">{item.location}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-4 leading-snug">{item.headline}</h3>

                  <div className="space-y-2.5 mb-5 text-xs bg-white rounded-xl p-4 border border-slate-200/80">
                    <div>
                      <span className="font-bold uppercase tracking-wider text-slate-500">Challenge: </span>
                      <span className="text-slate-600">{item.challenge}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold uppercase tracking-wider text-emerald-700">Outcome: </span>
                        <span className="text-slate-700">{item.outcome}</span>
                      </div>
                    </div>
                  </div>

                  <blockquote className="relative pl-4 border-l-2 border-[#006b83] text-slate-700 text-sm italic leading-relaxed mb-6">
                    <Quote className="w-4 h-4 text-[#006b83]/40 mb-1" />
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="font-bold text-slate-900 text-sm">{item.author}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clients (Randstad portfolio filter layout) */}
      <section className="py-20 bg-slate-100/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex justify-center mb-3"><RowBadge row="O5" variant="obs" /></div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Organisations that trust SPC</h2>
            <p className="text-lg text-slate-600">From leading corporate enterprises to UN agencies and public institutions, we bring the same commitment to every engagement.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {['All', ...clientSectors.map((s) => s.name)].map((sectorName) => {
              const count =
                sectorName === 'All'
                  ? clientCatalog.length
                  : clientCatalog.filter((c) => c.sector === sectorName).length;
              return (
                <button
                  key={sectorName}
                  onClick={() => setClientSectorFilter(sectorName)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-2 ${
                    clientSectorFilter === sectorName
                      ? 'bg-[#073f51] text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span>{sectorName}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    clientSectorFilter === sectorName ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {visibleClients.map((client) => (
              <div key={client.name} className="bg-white border border-slate-200/90 rounded-xl px-4 py-4 flex items-center gap-3.5 hover:shadow-md hover:border-cyan-200/80 transition-all">
                <div className={`w-10 h-10 rounded-lg ${client.accent} flex items-center justify-center font-bold text-xs shrink-0`}>
                  {client.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-slate-900 font-semibold text-sm leading-tight truncate">{client.name}</p>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{client.sector}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {contactSource && (
            <div className="mb-8 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <p className="text-emerald-800 text-sm font-medium">
                You clicked "{contactSource.ctaName}" from the {contactSource.sourceSection} section. Fill out the form below and our team will get back to you.
              </p>
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="mb-2"><RowBadge row="16F" /></div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Let's Solve Your Workforce &amp; Operational Challenges Together.</h2>
              <p className="text-slate-600 mb-10">
                Whether you are looking for recruitment support, workforce management, payroll and compliance services or programme support, we would be happy to understand your needs and explore how SPC can help.
              </p>

              <div className="space-y-8">
                {/* Corporate Office */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Corporate Office</h4>
                    <p className="text-slate-600">17, US Complex, 120, Mathura Road,<br />Opp. Indraprastha Apollo Hospital,<br />New Delhi-110076</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                    <p className="text-slate-600">011-42878175</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                    <p className="text-slate-600">contact@spc.co.in</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Send an Inquiry</h3>
              <SubmissionForm kind="inquiries" source={contactSource} />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
