import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, Search, X, ChevronRight, Loader2 } from 'lucide-react';
import { Page, ContactSource } from '../types';
import { CareerApplicationForm } from './CareerApplicationForm';

type PublicJob = {
  jobId: string; title: string; locations: string; employmentType: string; summary: string;
  requiredSkills: string[]; preferredSkills: string[]; responsibilities: string[]; qualifications: string[];
  totalOpenings: number | null; minimumExperienceYears: number | null; maximumExperienceYears: number | null;
  salaryMin: number | null; salaryMax: number | null; salaryCurrency: string;
  contractDuration: string | null; applicationDeadline: string | null;
};
type JobPage = { items: PublicJob[]; page: { totalPages: number } };

export function TalentHub(_props: {setPage: (page: Page) => void; navigateToContact: (source: ContactSource) => void}) {
  const [jobs,setJobs]=useState<PublicJob[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [search,setSearch]=useState('');
  const [selectedId,setSelectedId]=useState<string|null>(null);
  const [notice,setNotice]=useState('');
  const [reload,setReload]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const [applying,setApplying]=useState<PublicJob|null>(null);
  const [submitting,setSubmitting]=useState(false);
  const selected=jobs.find(job=>job.jobId===selectedId) ?? applying;
  useEffect(()=>{
    let active=true;
    let inFlight=false;
    const controller=new AbortController();
    const load=async()=>{
      if(inFlight || document.visibilityState==='hidden') return;
      inFlight=true;
      try {
        const read=async(page:number):Promise<JobPage>=>{
          const response=await fetch(`/api/v1/public/jobs?page=${page}&size=100`,{cache:'no-store',credentials:'omit',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(15000)])});
          if(!response.ok) throw new Error('Job listings are temporarily unavailable. Please try again.');
          const data=await response.json();
          if(!Array.isArray(data.items) || !Number.isInteger(data.page?.totalPages)) throw new Error('The job service returned an invalid response.');
          return data;
        };
        const first=await read(0);
        const result=[...first.items];
        for(let page=1;page<first.page.totalPages;page++) result.push(...(await read(page)).items);
        if(active) { setJobs([...new Map(result.map(job=>[job.jobId,job])).values()]); setError(''); }
      } catch(failure) {
        if(active && !controller.signal.aborted) { setJobs([]); setError(failure instanceof Error?failure.message:'Unable to load jobs.'); }
      } finally { if(active) setLoading(false); inFlight=false; }
    };
    void load();
    const timer=window.setInterval(()=>void load(),3000);
    const refresh=()=>void load();
    window.addEventListener('focus',refresh); document.addEventListener('visibilitychange',refresh);
    return()=>{active=false;controller.abort();window.clearInterval(timer);window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);};
  },[reload]);
  useEffect(()=>{
    if(selected) { if(!dialog.current?.open) dialog.current?.showModal(); }
    else {
      dialog.current?.close();
      if(selectedId) { setSelectedId(null); setNotice('This job is no longer available.'); }
    }
  },[selected,selectedId]);
  const visible=useMemo(()=>{
    const query=search.trim().toLowerCase();
    return jobs.filter(job=>[job.title,job.locations,job.employmentType,...job.requiredSkills].join(' ').toLowerCase().includes(query));
  },[jobs,search]);
  const close=()=>{if(submitting)return;dialog.current?.close();setSelectedId(null);setApplying(null);};
  return <motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col bg-slate-50 min-h-screen">
    <section className="py-16 md:py-20 px-6 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300 mb-4">Careers at SPC</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Find your next opportunity.</h1>
        <p className="text-lg text-slate-300 max-w-2xl">Explore current openings with SPC. Discover roles that match your skills and experience.</p>
      </div>
    </section>
    <section className="max-w-7xl mx-auto w-full px-6 py-12" aria-label="Current job openings">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Current openings{!loading && !error ? ` (${jobs.length})` : ''}</h2>
        <label className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3 w-full sm:w-96">
          <Search className="w-5 h-5 text-slate-400"/><span className="sr-only">Search jobs</span>
          <input aria-label="Search jobs" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search role, location or skills" className="w-full outline-none text-sm"/>
        </label>
      </div>
      {notice && <p role="status" className="mb-6 text-slate-600">{notice}</p>}
      {loading ? <p role="status" className="flex items-center gap-3"><Loader2 className="w-5 h-5 animate-spin"/>Loading current openings…</p> : error ?
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-6"><p>{error}</p><button onClick={()=>setReload(x=>x+1)} className="mt-3 font-semibold underline">Retry</button></div> :
        visible.length===0 ? <p className="rounded-xl border border-slate-200 bg-white p-8 text-slate-600">{jobs.length ? 'No jobs match your search.' : 'There are no published openings right now. Please check back soon.'}</p> :
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{visible.map(job=><button key={job.jobId} onClick={()=>{setNotice('');setSelectedId(job.jobId);}}
          className="text-left bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:border-cyan-300 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-cyan-50 text-[#006b83] flex items-center justify-center mb-5"><Briefcase className="w-6 h-6"/></div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">{job.title}</h3>
          <p className="flex gap-2 items-center text-sm text-slate-600 mb-2"><MapPin className="w-4 h-4 shrink-0"/>{job.locations}</p>
          <p className="flex gap-2 items-center text-sm text-slate-600 mb-4"><Clock className="w-4 h-4 shrink-0"/>{job.employmentType}</p>
          <p className="text-sm text-slate-600 line-clamp-3 mb-5">{job.summary}</p>
          <span className="inline-flex items-center gap-2 text-[#006b83] font-semibold text-sm">View job<ChevronRight className="w-4 h-4"/></span>
        </button>)}</div>}
    </section>
    <dialog ref={dialog} aria-labelledby="public-job-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}
      className="m-auto w-[min(90vw,760px)] max-h-[90vh] p-0 rounded-2xl bg-white shadow-2xl backdrop:bg-slate-900/50">
      {selected && <div className="p-6 md:p-8">
        <div className="flex justify-between items-start gap-4 mb-6"><div><p className="text-sm text-[#006b83] font-semibold mb-2">SPC Careers</p><h2 id="public-job-title" className="text-2xl font-bold text-slate-900">{selected.title}</h2></div>
          <button aria-label="Close job details" onClick={close} className="p-2 rounded-full hover:bg-slate-100"><X className="w-5 h-5"/></button></div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-6"><span>{selected.locations}</span><span>{selected.employmentType}</span>{selected.totalOpenings!=null&&<span>{selected.totalOpenings} openings</span>}</div>
        <h3 className="font-bold mb-2">About this role</h3><p className="whitespace-pre-wrap text-slate-600 mb-6">{selected.summary}</p>
        {([['Responsibilities',selected.responsibilities],['Qualifications',selected.qualifications],['Required skills',selected.requiredSkills],['Preferred skills',selected.preferredSkills]] as [string,string[]][]).map(([title,items])=>items.length>0&&<section key={title} className="mb-6"><h3 className="font-bold mb-2">{title}</h3><ul className="list-disc pl-5 space-y-2 text-slate-600">{items.map((item,i)=><li key={i}>{item}</li>)}</ul></section>)}
        {(selected.minimumExperienceYears!=null||selected.maximumExperienceYears!=null)&&<p className="mb-3 text-sm">Experience: {selected.minimumExperienceYears ?? 'Not specified'} – {selected.maximumExperienceYears ?? 'Not specified'} years</p>}
        {(selected.salaryMin!=null||selected.salaryMax!=null)&&<p className="mb-3 text-sm">Annual salary ({selected.salaryCurrency}): {selected.salaryMin?.toLocaleString('en-IN')??'Not specified'} – {selected.salaryMax?.toLocaleString('en-IN')??'Not specified'}</p>}
        {selected.applicationDeadline&&<p className="mb-3 text-sm">Application deadline: {selected.applicationDeadline}</p>}
        <div className="mt-6">{applying?<CareerApplicationForm jobId={selected.jobId} available={jobs.some(job=>job.jobId===selected.jobId)} onBusyChange={setSubmitting}/>:<button onClick={()=>setApplying(selected)} className="rounded-lg bg-[#006b83] px-6 py-3 text-white font-semibold">Apply for this role</button>}</div>
      </div>}
    </dialog>
  </motion.div>;
}
