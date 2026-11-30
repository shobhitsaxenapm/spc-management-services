import { RowBadge } from '../components/RowBadge';
import { SubmissionForm } from '../components/SubmissionForm';
import React, { useState } from 'react';
import { Page, ContactSource } from '../types';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, ShieldCheck, Users, Globe, Landmark, Heart, BrainCircuit, Building2, Award, Calendar, CheckCircle2, ArrowRight, Clock, FileText } from 'lucide-react';

export function Company({ setPage, contactSource, navigateToContact }: { setPage: (page: Page) => void; contactSource: ContactSource | null; navigateToContact: (source: ContactSource) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col bg-white min-h-screen"
    >
      {/* Hero */}
      <section className="pt-20 pb-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              <RowBadge row="16" />Two decades of trust, execution, and impact.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              SPC Management Services was founded in 2004 on the belief that great strategy fails without the right people to execute it. We bridge that gap across Government, Development Sector, Public Health, and Corporate organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-8"><RowBadge row="16A" />Our Story</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  We started our journey in 2004 with a modest beginning. Today, after two decades, we have grown from a specialist recruitment firm into a comprehensive workforce solutions partner serving India's most demanding sectors.
                </p>
                <p>
                  Over the years, we have worked with corporate organisations, government institutions, UN agencies and international development organisations across India. SPC operates as a Recruitment partner, HR outsourcing provider, Staffing and Workforce management, Management consultant, and Project implementation support organisation supporting large scale programmes.
                </p>
                <p>
                  We believe that successful organisations need more than the right people. We go beyond hiring to offer reliable processes, responsive support and be a partner who understands their business and operational challenges. With our pan-India reach, experienced team and technology enabled approach, we work towards our client’s success and growth.
                </p>
                <p>
                  At SPC, we are guided by a simple commitment: to work with integrity, take ownership of our responsibilities and deliver results that our clients can rely on.
                </p>
              </div>
            </div>

            {/* Key Facts */}
            <div>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 sticky top-28">
                <h3 className="text-lg font-bold text-slate-900 mb-6"><RowBadge row="16B" />Key Facts</h3>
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
          <p className="text-sm font-medium text-[#00b1d9] uppercase tracking-wider mb-6"><RowBadge row="16C" />Our Vision</p>
          <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed text-[#effbff]">
            "To be a trusted partner to organisations, known for our integrity, expertise and commitment to delivering results with a strong sense of social responsibility."
          </blockquote>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6"><RowBadge row="16D" />What We Do</h2>
          <p className="text-lg text-slate-600 max-w-3xl mb-12">
            We help organisations recruit, deploy and manage people, strengthen HR processes and deliver programmes effectively. Our services combine recruitment expertise, workforce management, HR outsourcing and management consulting.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, color: 'blue', title: 'Recruitment & Talent Acquisition', desc: 'Executive search, leadership hiring, specialist recruitment and large-scale recruitment across sectors and locations.' },
              { icon: ShieldCheck, color: 'emerald', title: 'Staffing & Workforce Management', desc: 'Project-based and contract staffing, workforce deployment, onboarding and employee lifecycle management across India.' },
              { icon: Heart, color: 'purple', title: 'Payroll, Compliance & HR Outsourcing', desc: 'Technology-enabled payroll processing, statutory compliance and outsourced HR operations for organisations of different sizes.' },
              { icon: Globe, color: 'amber', title: 'Technical Assistance & Programme Support', desc: 'Recruitment, personnel management, finance and logistics support for government, UN and international development programmes.' },
              { icon: BrainCircuit, color: 'slate', title: 'HR & Management Consulting', desc: 'Performance management, compensation benchmarking, competency mapping, organisational restructuring and technology-enabled HR solutions.' },
              { icon: Landmark, color: 'rose', title: 'Project Management & CSR Advisory', desc: 'Project planning and management support, CSR policy development and advisory services for corporate and public sector organisations.' },
            ].map((service) => {
              const Icon = service.icon;
              const colors: Record<string, { bg: string; text: string }> = {
                blue: { bg: 'bg-blue-50', text: 'text-blue-600' },
                emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
                purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
                amber: { bg: 'bg-amber-50', text: 'text-amber-600' },
                slate: { bg: 'bg-slate-100', text: 'text-slate-700' },
                rose: { bg: 'bg-rose-50', text: 'text-rose-600' },
              };
              const c = colors[service.color];
              return (
                <div key={service.title} className="group cursor-pointer" onClick={() => setPage('solutions')}>
                  <div className={`w-12 h-12 ${c.bg} ${c.text} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">{service.title}</h3>
                  <p className="text-slate-600 text-sm">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why SPC */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12"><RowBadge row="16E" />Why SPC</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '22 Years of Experience', desc: 'More than two decades of experience across recruitment, staffing, HR and programme support.' },
              { title: 'Pan-India Reach', desc: 'Experience of managing recruitment and workforce assignments across multiple states and remote locations.' },
              { title: 'Technology Enabled Delivery', desc: 'Using recruitment systems, payroll technology, HRMS and digital solutions to improve operational efficiency.' },
              { title: 'Client Focused Approach', desc: 'Working closely with clients to understand their requirements and deliver practical, need based solutions.' },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Sectors we serve</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Landmark, title: 'Government', desc: 'Ministry programs, public sector initiatives, and state/central government projects.' },
              { icon: Globe, title: 'Development Sector', desc: 'NGOs, INGOs, UN agencies, and international development organizations.' },
              { icon: Building2, title: 'Public Health', desc: 'Healthcare workforce recruitment and public health program support.' },
              { icon: Users, title: 'Corporate', desc: 'Recruitment, HR outsourcing, and consulting for enterprises.' },
            ].map((sector) => {
              const Icon = sector.icon;
              return (
                <div key={sector.title} className="bg-white p-6 rounded-xl border border-slate-200">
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Organizations that trust SPC</h2>
            <p className="text-lg text-slate-600">From Fortune 500 companies to UN agencies, we've partnered with organizations across sectors with the same commitment to every engagement.</p>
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

          {/* All Clients Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { name: 'UNFPA', initials: 'UN', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
              { name: 'Jubilant', initials: 'J', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'Save the Children', initials: 'SC', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
              { name: 'Voltas Limited', initials: 'V', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'World Vision', initials: 'WV', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
              { name: 'ORIX', initials: 'O', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'SIDBI', initials: 'S', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
              { name: 'Visteon', initials: 'Vi', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'CRY', initials: 'C', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
              { name: 'Kawasaki', initials: 'K', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'FISME', initials: 'F', color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
              { name: 'Bajaj Industries', initials: 'BI', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'IDEI', initials: 'ID', color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100' },
              { name: 'GVK Pharma', initials: 'GVK', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
              { name: 'PHFI', initials: 'PH', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-100' },
              { name: 'Bakson\'s', initials: 'B', color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
            ].map((client) => (
              <div key={client.name} className={`${client.bg} border ${client.border} rounded-xl px-4 py-4 flex items-center gap-3 hover:shadow-sm transition-all`}>
                <div className={`w-9 h-9 rounded-lg ${client.bg} ${client.color} flex items-center justify-center font-bold text-xs shrink-0`}>
                  {client.initials}
                </div>
                <span className="text-slate-700 font-medium text-sm leading-tight">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-24 scroll-mt-24">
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
              <h2 className="text-3xl font-bold text-slate-900 mb-6"><RowBadge row="16F" />Let's Discuss Your Requirements</h2>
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

            {/* Contact Form / Success State */}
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
