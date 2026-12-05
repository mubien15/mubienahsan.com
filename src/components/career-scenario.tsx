"use client";

import { useState } from "react";
import { OCCUPATIONS, scenarioCoverage } from "@/content/occupational-exposure";

const levels = ["Beginner", "Developing", "Advanced"] as const;
const skillAdvice = [
  "Start with a low-stakes task and compare the result against a trusted source.",
  "Build a repeatable workflow with explicit quality checks and human review.",
  "Design reliable workflows, measure outcomes and document limits and accountability.",
];

function point(index: number, value: number, radius = 174) {
  const angle = index * 2 * Math.PI / OCCUPATIONS.length - Math.PI / 2;
  return [280 + radius * value / 100 * Math.cos(angle), 240 + radius * value / 100 * Math.sin(angle)];
}

function Radar({ selected, closure }: { selected: number; closure: number }) {
  const polygon = (values: readonly number[]) => values.map((v, i) => point(i, v).join(",")).join(" ");
  return <svg viewBox="0 0 560 480" role="img" aria-label="Radar comparison of 22 occupational categories; numbered axes correspond to the category list below." className="mx-auto block w-full max-w-[660px]">
    {[20, 40, 60, 80, 100].map(v => <polygon key={v} points={polygon(OCCUPATIONS.map(() => v))} fill="none" stroke="#b7cce3" strokeWidth="0.8" />)}
    {OCCUPATIONS.map((o, i) => { const [x,y] = point(i,100); const [tx,ty] = point(i,112); return <g key={o.name}><line x1="280" y1="240" x2={x} y2={y} stroke={i===selected?"#174a9c":"#cbd9e8"} strokeWidth={i===selected?2:0.8}/><text x={tx} y={ty} dominantBaseline="middle" textAnchor="middle" fontSize="12" fontWeight={i===selected?700:400} fill="#10233f">{i+1}</text></g>; })}
    <polygon points={polygon(OCCUPATIONS.map(o=>o.theoretical))} fill="#2563c4" fillOpacity=".20" stroke="#2563c4" strokeWidth="2"/>
    <polygon points={polygon(OCCUPATIONS.map(o=>scenarioCoverage(o.theoretical,o.observed,closure)))} fill="#8b61bf" fillOpacity=".10" stroke="#7953ae" strokeDasharray="6 4" strokeWidth="2"/>
    <polygon points={polygon(OCCUPATIONS.map(o=>o.observed))} fill="#c45529" fillOpacity=".28" stroke="#c45529" strokeWidth="2"/>
    {OCCUPATIONS.map((o,i)=>{const [x,y]=point(i,o.theoretical);return <circle key={o.name} cx={x} cy={y} r={selected===i?5:2.5} fill="#2563c4" stroke={selected===i?"white":"none"} strokeWidth="1.5"/>;})}
  </svg>;
}

export function CareerScenario() {
  const [selected,setSelected]=useState(1);
  const [closure,setClosure]=useState(50);
  const [skills,setSkills]=useState(1);
  const [view,setView]=useState<"radar"|"bars">("radar");
  const o=OCCUPATIONS[selected];
  const projected=scenarioCoverage(o.theoretical,o.observed,closure);
  const approximate=(n:number)=>n===0?"≈0%":"≈"+n+"%";
  return <div className="space-y-6">
    <section className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">01 / Explore the landscape</p>
      <h3 className="font-display mt-3 text-3xl font-semibold text-ink">22 occupational groups</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">Compare theoretical AI task coverage, observed Claude-based exposure in the March 2026 study and your own illustrative adoption scenario.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {(["radar","bars"] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)} className={"rounded-full border px-4 py-2 text-sm font-medium "+(view===v?"border-accent bg-accent text-white":"border-line bg-paper text-ink")}>{v==="radar"?"Radar chart":"Compare categories"}</button>)}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink"><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#2563c4]"/>Theoretical coverage</span><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#c45529]"/>Observed exposure</span><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full border-2 border-dashed border-[#7953ae]"/>2030 scenario</span></div>
      {view==="radar" ? <><Radar selected={selected} closure={closure}/><div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4">{OCCUPATIONS.map((item,i)=><button type="button" key={item.name} aria-pressed={i===selected} onClick={()=>setSelected(i)} className={"flex min-w-0 items-start gap-2 rounded-lg px-2 py-2 text-left text-xs leading-5 "+(i===selected?"bg-accent-soft font-semibold text-accent-strong":"text-muted hover:bg-paper")}><span className="shrink-0 font-mono">{i+1}.</span><span>{item.name}</span></button>)}</div></>:
      <div className="mt-5 divide-y divide-line">{[...OCCUPATIONS].map((item,i)=>({item,i})).sort((a,b)=>b.item.theoretical-a.item.theoretical).map(({item,i})=><button type="button" key={item.name} aria-pressed={i===selected} onClick={()=>setSelected(i)} className={"block w-full rounded-lg px-2 py-3 text-left "+(i===selected?"bg-accent-soft":"hover:bg-paper")}><span className="text-sm font-medium text-ink">{item.name}</span>{[[item.theoretical,"#2563c4"],[item.observed,"#c45529"],[scenarioCoverage(item.theoretical,item.observed,closure),"#7953ae"]].map(([v,color],j)=><div key={j} className="mt-1 flex items-center gap-2"><div className="h-2 flex-1 overflow-hidden rounded-full bg-sunken"><div className="h-full rounded-full" style={{width:v+"%",backgroundColor:String(color)}}/></div><span className="w-10 text-right font-mono text-xs text-muted">{v}%</span></div>)}</button>)}</div>}
      <p className="mt-4 text-xs leading-relaxed text-muted">Baseline: approximate readings from Figure 2, March 5, 2026. Zero-rounded values do not imply no AI use. Select any category to explore it below.</p>
    </section>
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">02 / Set your assumptions</p>
        <label htmlFor="occupation" className="mt-5 block text-sm font-semibold text-ink">Occupational group</label>
        <select id="occupation" value={selected} onChange={e=>setSelected(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-sm text-ink">{OCCUPATIONS.map((item,i)=><option key={item.name} value={i}>{item.name}</option>)}</select>
        <p className="mt-2 text-sm text-muted">{o.roles}</p>
        <label htmlFor="closure" className="mt-6 block text-sm font-semibold text-ink">Share of capability gap closed by 2030: {closure}%</label>
        <input id="closure" type="range" min={0} max={100} step={5} value={closure} onChange={e=>setClosure(Number(e.target.value))} className="mt-3 w-full accent-[#2563c4]"/>
        <div className="flex justify-between text-xs text-muted"><span>March 2026 baseline</span><span>Full gap closure</span></div>
        <p className="mt-3 text-xs leading-relaxed text-muted">A scenario assumption, not an adoption forecast. The theoretical frontier stays fixed.</p>
        <fieldset className="mt-6"><legend className="text-sm font-semibold text-ink">Your AI experience</legend><div className="mt-2 flex flex-wrap gap-2">{levels.map((level,i)=><button key={level} type="button" aria-pressed={skills===i} onClick={()=>setSkills(i)} className={"rounded-full border px-3 py-2 text-sm font-medium "+(skills===i?"border-accent bg-accent text-white":"border-line bg-paper text-ink")}>{level}</button>)}</div></fieldset>
        <button type="button" onClick={()=>{setSelected(1);setClosure(50);setSkills(1);setView("radar");}} className="mt-5 text-sm font-medium text-accent underline underline-offset-4">Reset assumptions</button>
      </section>
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-8" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">03 / Your occupational outlook</p>
        <h3 className="font-display mt-3 text-3xl font-semibold text-ink">{o.name}</h3>
        <div className="mt-5 grid grid-cols-3 gap-2">{[["Theoretical",o.theoretical,"#2563c4"],["Observed",o.observed,"#c45529"],["2030 scenario",projected,"#7953ae"]].map(([label,value,color])=><div key={String(label)} className="min-w-0 rounded-xl border border-line bg-paper p-2 sm:p-4"><p className="font-display text-xl font-semibold sm:text-3xl" style={{color:String(color)}}>{approximate(Number(value))}</p><p className="mt-1 text-xs leading-4 text-muted">{label}</p></div>)}</div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-accent-soft p-4"><h4 className="text-sm font-semibold text-accent-strong">Where AI may assist</h4><p className="mt-2 text-sm leading-relaxed text-ink">{o.assist}</p></div><div className="rounded-xl border border-line bg-paper p-4"><h4 className="text-sm font-semibold text-ink">Where people remain important</h4><p className="mt-2 text-sm leading-relaxed text-ink">{o.human}</p></div></div>
        <div className="mt-5 border-t border-line pt-5"><h4 className="font-display text-xl font-semibold text-ink">How to prepare</h4><p className="mt-2 text-sm leading-relaxed text-ink">{o.prepare} {skillAdvice[skills]}</p><p className="mt-3 text-xs text-muted">Illustrative task examples and preparation ideas, not measured task-level estimates.</p></div>
      </section>
    </div>
  </div>;
}
