import { RowBadge } from '../components/RowBadge';
import { SubmissionForm } from '../components/SubmissionForm';
import React from 'react';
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
} from 'lucide-react';

export function Company({ setPage, contactSource }: { setPage: (page: Page) => void; contactSource: ContactSource | null; navigateToContact: (source: ContactSource) => void }) {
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

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="md:col-span-2">
              <div className="mb-2"><RowBadge row="16A" /></div>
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
                  <div className="flex items-center gap-4">
                    <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900">Government &amp; Social Sector, Technology, Manufacturing, and Services</div>
                      <div className="text-sm text-slate-500">Key Sectors</div>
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

      {/* What We Do */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-2"><RowBadge row="16D" /></div>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">What We Do</h2>
          <p className="text-lg text-slate-600 max-w-3xl mb-12">
            We help organisations recruit, deploy and manage talent, strengthen HR processes, and implement programmes effectively. Our integrated solutions bring together recruitment expertise, workforce management, HR outsourcing and management consulting to address diverse organisational and operational needs.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'Recruitment & Talent Acquisition', desc: 'Executive search, leadership hiring, specialist recruitment and large-scale recruitment across sectors and locations.' },
              { icon: Briefcase, title: 'Staffing & Workforce Management', desc: 'Project-based and contract staffing, workforce deployment, onboarding and employee lifecycle management across India.' },
              { icon: Wallet, title: 'Payroll, Compliance & HR Outsourcing', desc: 'Technology-enabled payroll processing, statutory compliance and outsourced HR operations for organisations of different sizes.' },
              { icon: Globe, title: 'Technical Assistance & Programme Support', desc: 'Recruitment, personnel management, finance and logistics support for government, UN and international development programmes.' },
              { icon: Handshake, title: 'HR & Management Consulting', desc: 'Performance management, compensation benchmarking, competency mapping, organisational restructuring and technology-enabled HR solutions.' },
              { icon: HeartHandshake, title: 'Project Management & CSR Advisory', desc: 'Project planning and management support, CSR policy development and advisory services for corporate and public sector organisations.' },
            ].map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="group cursor-pointer" onClick={() => setPage('solutions')}>
                  <div className="w-12 h-12 bg-cyan-50 text-[#006b83] rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#006b83] transition-colors">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why SPC */}
      <section className="py-16 bg-slate-100/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-2"><RowBadge row="16E" /></div>
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Why SPC</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: '22 Years of Experience', desc: 'More than two decades of experience across recruitment, staffing, HR and programme support.' },
              { icon: MapPin, title: 'Pan-India Reach', desc: 'Experience of managing recruitment and workforce assignments across multiple states and remote locations.' },
              { icon: Cpu, title: 'Technology Enabled Delivery', desc: 'Using recruitment systems, payroll technology, HRMS and digital solutions to improve operational efficiency.' },
              { icon: Users, title: 'Client Focused Approach', desc: 'Working closely with clients to understand their requirements and deliver practical, need based solutions.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white p-6 rounded-xl border border-slate-200">
                  <div className="w-10 h-10 bg-cyan-50 text-[#006b83] rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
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

      {/* Our Clients */}
      <section className="py-20 bg-slate-100/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Organisations that trust SPC</h2>
            <p className="text-lg text-slate-600">From Fortune 500 companies to UN agencies, we've partnered with organisations across sectors with the same commitment to every engagement.</p>
          </div>

          {/* Featured / Marquee Clients */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
            {[
              { name: 'UNICEF', initials: 'U', bg: 'bg-sky-500', sector: 'Development' },
              { name: 'ArcelorMittal', initials: 'AM', bg: 'bg-slate-700', sector: 'Corporate' },
              { name: 'DFID', initials: 'D', bg: 'bg-blue-600', sector: 'Development' },
              { name: 'Welspun', initials: 'W', bg: 'bg-slate-700', sector: 'Corporate' },
            ].map((client) => (
              <div key={client.name} className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 hover:shadow-md hover:border-slate-300 transition-all">
                <div className={`w-12 h-12 ${client.bg} text-white rounded-xl flex items-center justify-center font-bold text-lg shrink-0`}>
                  {client.initials}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-base">{client.name}</p>
                  <p className="text-xs text-slate-400">{client.sector}</p>
                </div>
              </div>
            ))}
          </div>

          {/* All Clients Grid (4x4 balanced) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'UNFPA', initials: 'UN' },
              { name: 'Jubilant', initials: 'J' },
              { name: 'Save the Children', initials: 'SC' },
              { name: 'Voltas Limited', initials: 'V' },
              { name: 'World Vision', initials: 'WV' },
              { name: 'ORIX', initials: 'O' },
              { name: 'SIDBI', initials: 'S' },
              { name: 'Visteon', initials: 'Vi' },
              { name: 'CRY', initials: 'C' },
              { name: 'Kawasaki', initials: 'K' },
              { name: 'FISME', initials: 'F' },
              { name: 'Bajaj Industries', initials: 'BI' },
              { name: 'IDEI', initials: 'ID' },
              { name: 'GVK Pharma', initials: 'GVK' },
              { name: 'PHFI', initials: 'PH' },
              { name: "Bakson's", initials: 'B' },
            ].map((client) => (
              <div key={client.name} className="bg-white border border-slate-200/90 rounded-xl px-4 py-4 flex items-center gap-3 hover:shadow-sm transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#073f51]/10 text-[#073f51] flex items-center justify-center font-bold text-xs shrink-0">
                  {client.initials}
                </div>
                <span className="text-slate-700 font-medium text-sm leading-tight">{client.name}</span>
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
