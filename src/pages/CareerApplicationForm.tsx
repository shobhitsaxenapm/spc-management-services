import React, { useEffect, useRef, useState } from 'react';

type Fields = Record<string, any>;
const labels: Record<string,string> = {fullName:'Full name',email:'Email address',phone:'Phone number',currentLocation:'Current location',currentRole:'Current role',currentCompany:'Current company',totalExperience:'Experience (years)',professionalSummary:'Professional summary',education:'Education summary',currentSalary:'Current annual salary',expectedSalary:'Expected annual salary',noticePeriod:'Notice period',linkedInUrl:'LinkedIn URL',preferredLocation:'Preferred location',willingToRelocate:'Willing to relocate',availableFrom:'Available from',skills:'Skills',languages:'Languages',achievements:'Achievements',certifications:'Certifications',activities:'Activities',projects:'Projects',additionalLinks:'Additional links'};
const lists = ['skills','languages','achievements','certifications','activities','projects','additionalLinks'];
const inputStyle='mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900';
async function responseData(response:Response) {
  const data=await response.json().catch(()=>null);
  if(!response.ok) throw new Error(data?.detail || data?.message || data?.error?.message || 'Unable to process your application. Please try again.');
  if(!data) throw new Error('The application service returned an invalid response.');
  return data;
}
export function CareerApplicationForm({jobId,available,onBusyChange}:{jobId:string;available:boolean;onBusyChange:(busy:boolean)=>void}) {
  const [file,setFile]=useState<File|null>(null),[fields,setFields]=useState<Fields|null>(null);
  const [token,setToken]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const [consent,setConsent]=useState(false),[receipt,setReceipt]=useState('');
  const pending=useRef<{id:string;body:FormData}|null>(null);
  const controller=useRef<AbortController|null>(null);
  useEffect(()=>()=>controller.current?.abort(),[]);
  const change=(key:string,value:any)=>setFields(old=>({...old,[key]:value}));
  const parse=async(e:React.FormEvent)=>{
    e.preventDefault(); if(!file) return;
    if(file.size>10*1024*1024 || !/\.(pdf|docx|txt)$/i.test(file.name)){setError('Choose a PDF, DOCX or TXT resume up to 10 MB.');return;}
    setBusy(true);setError('');controller.current=new AbortController();
    try {
      const body=new FormData();body.append('resume',file);
      const data=await responseData(await fetch(`/api/v1/public/jobs/${encodeURIComponent(jobId)}/resume-review`,{method:'POST',credentials:'omit',body,signal:AbortSignal.any([controller.current.signal,AbortSignal.timeout(150000)])}));
      if(!data.fields || typeof data.reviewToken!=='string')throw new Error('Unable to read your resume. Please upload it again.');
      setFields(data.fields);setToken(data.reviewToken);
    } catch(failure){if(!controller.current.signal.aborted)setError(failure instanceof Error?failure.message:'Resume processing failed.');}
    finally{setBusy(false);}
  };
  const submit=async(e:React.FormEvent)=>{
    e.preventDefault();if(!file||!fields||!consent||!available)return;
    if(!pending.current){const body=new FormData();body.append('resume',file);body.append('fields',JSON.stringify(fields));body.append('reviewToken',token);body.append('consent','true');pending.current={id:crypto.randomUUID(),body};}
    setBusy(true);onBusyChange(true);setError('');
    try{
      const response=await fetch(`/api/v1/public/jobs/${encodeURIComponent(jobId)}/applications`,{method:'POST',credentials:'omit',headers:{'Idempotency-Key':pending.current.id},body:pending.current.body,signal:AbortSignal.timeout(45000)});
      if(response.status>=400&&response.status<500)pending.current=null;
      const data=await responseData(response);
      if(data.status!=='RECEIVED'||!data.reference)throw new Error('We could not confirm your application. Please retry.');
      setReceipt(data.reference);setFile(null);setFields(null);pending.current=null;
    }catch(failure){setError((failure instanceof Error?failure.message:'Unable to confirm submission.')+(pending.current?' Your confirmation is pending. Retry with the same details to avoid a duplicate.':''));}
    finally{setBusy(false);onBusyChange(false);}
  };
  if(receipt)return <div role="status" className="rounded-xl bg-teal-50 border border-teal-200 p-6"><h3 className="text-xl font-bold text-teal-900">Application received</h3><p className="mt-3">Thank you for applying. SPC recruitment can now review your application.</p><p className="mt-4 text-sm break-all">Reference: {receipt}</p></div>;
  return <section className="border-t pt-6 mt-6"><h3 className="text-xl font-bold mb-2">Apply for this role</h3><p className="text-sm text-slate-600 mb-5">Upload resume → Review your details → Submit application</p>
    {!available&&<p role="alert" className="mb-4 text-amber-800">This opening is currently unavailable. Applications cannot be submitted.</p>}
    {error&&<p role="alert" className="mb-4 rounded-lg bg-red-50 p-4 text-red-800">{error}</p>}
    {!fields?<form onSubmit={parse} className="space-y-4"><label className="block text-sm font-medium">Your resume<input type="file" accept=".pdf,.docx,.txt" required disabled={busy} onChange={e=>{setFile(e.target.files?.[0]??null);setError('');}} className={inputStyle}/></label><p className="text-xs text-slate-500">PDF, DOCX or TXT, up to 10 MB. Review and correct the extracted details before submitting. No candidate record is created until you submit.</p><button disabled={busy||!file||!available} className="rounded-lg bg-[#006b83] px-6 py-3 text-white font-semibold disabled:opacity-50">{busy?'Reading your resume…':'Continue to review'}</button></form>:
    <form onSubmit={submit} className="space-y-5"><p className="text-sm text-slate-600">Review every field below. Resume extraction can miss details or make mistakes.</p>
      <fieldset disabled={busy||!!pending.current} className="grid sm:grid-cols-2 gap-4 disabled:opacity-70">
      {Object.entries(labels).filter(([key])=>!lists.includes(key)).map(([key,label])=><label key={key} className={`block text-sm font-medium ${['professionalSummary','education'].includes(key)?'sm:col-span-2':''}`}>{label}{['fullName','email'].includes(key)?' *':''}{['professionalSummary','education'].includes(key)?<textarea value={fields[key]??''} onChange={e=>change(key,e.target.value)} rows={3} className={inputStyle}/>:<input required={['fullName','email'].includes(key)} type={key==='email'?'email':key==='availableFrom'?'date':'text'} value={fields[key]??''} onChange={e=>change(key,e.target.value)} className={inputStyle}/>}</label>)}
      {lists.map(key=><label key={key} className="block text-sm font-medium">{labels[key]}<textarea value={Array.isArray(fields[key])?fields[key].join('\n'):''} onChange={e=>change(key,e.target.value.split('\n'))} rows={3} className={inputStyle}/><span className="text-xs font-normal text-slate-500">One entry per line</span></label>)}
      {(['educationEntries','employmentHistory'] as const).map(key=><div key={key} className="sm:col-span-2 space-y-3"><h4 className="font-semibold">{key==='educationEntries'?'Education':'Employment history'}</h4>{(fields[key]??[]).map((entry:Fields,index:number)=><div key={index} className="border rounded-lg p-4 grid sm:grid-cols-2 gap-3">{(key==='educationEntries'?['qualification','institution','completionYear','details']:['company','role','location','startDate','endDate','responsibilities']).map(field=><label key={field} className="text-sm capitalize">{field.replace(/([A-Z])/g,' $1')}<textarea rows={field==='responsibilities'?3:1} className={inputStyle} value={Array.isArray(entry[field])?entry[field].join('\n'):entry[field]??''} onChange={e=>change(key,fields[key].map((item:Fields,i:number)=>i===index?{...item,[field]:field==='responsibilities'?e.target.value.split('\n'):e.target.value}:item))}/></label>)}<button type="button" className="text-sm text-red-700 text-left" onClick={()=>change(key,fields[key].filter((_:Fields,i:number)=>i!==index))}>Remove entry</button></div>)}<button type="button" className="text-sm font-semibold text-[#006b83]" onClick={()=>change(key,[...(fields[key]??[]),{}])}>+ Add entry</button></div>)}
      <label className="sm:col-span-2 flex items-start gap-3 text-sm"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)} className="mt-1"/>I agree to share my resume and these details with SPC for recruitment for this role.</label>
      </fieldset>
      <div className="flex flex-wrap gap-4"><button disabled={busy||!available||!consent} className="rounded-lg bg-[#006b83] px-6 py-3 text-white font-semibold disabled:opacity-50">{busy?'Submitting…':pending.current?'Retry submission':'Submit application'}</button>{!pending.current&&<button type="button" disabled={busy} onClick={()=>{setFields(null);setToken('');setConsent(false);setError('');}} className="text-sm font-semibold text-slate-600">Use a different resume</button>}</div>
    </form>}
  </section>;
}
