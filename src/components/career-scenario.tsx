"use client";

import { useState } from "react";
import { OCCUPATIONS, scenarioCoverage } from "@/content/occupational-exposure";

const adoptionScenarios = [
  { label: "Slow", description: "AI is used selectively, mainly for simpler tasks.", closure: 25 },
  { label: "Moderate", description: "AI becomes a regular part of everyday work.", closure: 50 },
  { label: "Rapid", description: "AI is integrated into most suitable workflows.", closure: 85 },
  { label: "Widespread", description: "Use approaches the capabilities estimated in the 2026 study.", closure: 100 },
] as const;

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
  const [adoption,setAdoption]=useState(1);
  const closure=adoptionScenarios[adoption].closure;
  const [skills,setSkills]=useState(1);
  const [view,setView]=useState<"radar"|"bars">("radar");
  const o=OCCUPATIONS[selected];
  const projected=scenarioCoverage(o.theoretical,o.observed,closure);
  const approximate=(n:number)=>n===0?"≈0%":"≈"+n+"%";
  return <div className="space-y-6">
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">01 / Choose your field and scenario</p>
        <label htmlFor="occupation" className="mt-5 block text-sm font-semibold text-ink">Occupational group</label>
        <select id="occupation" value={selected} onChange={e=>setSelected(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-sm text-ink">{OCCUPATIONS.map((item,i)=><option key={item.name} value={i}>{item.name}</option>)}</select>
        <p className="mt-2 text-sm text-muted">{o.roles}</p>
        <fieldset className="mt-6">
          <legend className="text-base font-semibold text-ink">How widely will AI be used at work by 2030?</legend>
          <p className="mt-2 text-sm leading-relaxed text-muted">Choose the future you want to explore. There is no right answer.</p>
          <div className="mt-3 grid gap-2">
            {adoptionScenarios.map((option,i)=><button key={option.label} type="button" aria-pressed={adoption===i} onClick={()=>setAdoption(i)} className={"rounded-xl border px-4 py-3 text-left transition-colors "+(adoption===i?"border-accent bg-accent-soft text-accent-strong":"border-line bg-paper text-ink hover:border-accent")}><span className="block text-sm font-semibold">{option.label} adoption</span><span className="mt-1 block text-xs leading-5 text-muted">{option.description}</span></button>)}
          </div>
        </fieldset>
        <fieldset className="mt-6"><legend className="text-sm font-semibold text-ink">Your AI experience</legend><div className="mt-2 flex flex-wrap gap-2">{levels.map((level,i)=><button key={level} type="button" aria-pressed={skills===i} onClick={()=>setSkills(i)} className={"rounded-full border px-3 py-2 text-sm font-medium "+(skills===i?"border-accent bg-accent text-white":"border-line bg-paper text-ink")}>{level}</button>)}</div></fieldset>
        <button type="button" onClick={()=>{setSelected(1);setAdoption(1);setSkills(1);setView("radar");}} className="mt-5 text-sm font-medium text-accent underline underline-offset-4">Start over</button>
      </section>
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-8" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">02 / See what it could mean</p>
        <h3 className="font-display mt-3 text-3xl font-semibold text-ink">{o.name}</h3>
        <div className="mt-5 grid grid-cols-3 gap-2">{[["Observed use (2026)",o.observed,"#c45529"],["Possible use (2030)",projected,"#7953ae"],["AI potential (2026)",o.theoretical,"#2563c4"]].map(([label,value,color])=><div key={String(label)} className="min-w-0 rounded-xl border border-line bg-paper p-2 sm:p-4"><p className="font-display text-xl font-semibold sm:text-3xl" style={{color:String(color)}}>{approximate(Number(value))}</p><p className="mt-1 text-xs leading-4 text-muted">{label}</p></div>)}</div>
        <p className="mt-4 rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink">Under your <strong>{adoptionScenarios[adoption].label.toLowerCase()} adoption</strong> scenario, task exposure could rise from about {o.observed}% in the 2026 study to {projected}% by 2030, assuming the AI capabilities estimated in that study stay the same. These percentages describe task exposure, not jobs lost or workers replaced.</p>
        <details className="mt-3 text-xs leading-relaxed text-muted"><summary className="cursor-pointer font-medium text-accent">What do these numbers mean?</summary><p className="mt-2"><strong>Observed use:</strong> a measure based on qualifying Claude usage in the study, not all AI use. <strong>AI potential:</strong> the share of work tasks estimated to be exposed to AI under the study's capability assumptions. <strong>Possible use:</strong> an illustrative scenario between those two estimates, not a forecast.</p></details>
        <div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-accent-soft p-4"><h4 className="text-sm font-semibold text-accent-strong">Where AI may assist</h4><p className="mt-2 text-sm leading-relaxed text-ink">{o.assist}</p></div><div className="rounded-xl border border-line bg-paper p-4"><h4 className="text-sm font-semibold text-ink">Where people remain important</h4><p className="mt-2 text-sm leading-relaxed text-ink">{o.human}</p></div></div>
        <div className="mt-5 border-t border-line pt-5"><h4 className="font-display text-xl font-semibold text-ink">How to prepare</h4><p className="mt-2 text-sm leading-relaxed text-ink">{o.prepare} {skillAdvice[skills]}</p><p className="mt-3 text-xs text-muted">Illustrative task examples and preparation ideas, not measured task-level estimates.</p></div>
      </section>
    </div>
    <section className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">03 / Compare all professions</p>
      <h3 className="font-display mt-3 text-3xl font-semibold text-ink">22 occupational groups</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">See how AI exposure differs across occupations. The blue and orange lines reflect estimates from a 2026 study; the dashed purple line shows your chosen future scenario.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {(["radar","bars"] as const).map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>setView(v)} className={"rounded-full border px-4 py-2 text-sm font-medium "+(view===v?"border-accent bg-accent text-white":"border-line bg-paper text-ink")}>{v==="radar"?"Radar chart":"Compare categories"}</button>)}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink"><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#2563c4]"/>AI potential (2026)</span><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[#c45529]"/>Observed use (2026)</span><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full border-2 border-dashed border-[#7953ae]"/>Possible use (2030)</span></div>
      {view==="radar" ? <><Radar selected={selected} closure={closure}/><div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4">{OCCUPATIONS.map((item,i)=><button type="button" key={item.name} aria-pressed={i===selected} onClick={()=>setSelected(i)} className={"flex min-w-0 items-start gap-2 rounded-lg px-2 py-2 text-left text-xs leading-5 "+(i===selected?"bg-accent-soft font-semibold text-accent-strong":"text-muted hover:bg-paper")}><span className="shrink-0 font-mono">{i+1}.</span><span>{item.name}</span></button>)}</div></>:
      <div className="mt-5 divide-y divide-line">{[...OCCUPATIONS].map((item,i)=>({item,i})).sort((a,b)=>b.item.theoretical-a.item.theoretical).map(({item,i})=><button type="button" key={item.name} aria-pressed={i===selected} onClick={()=>setSelected(i)} className={"block w-full rounded-lg px-2 py-3 text-left "+(i===selected?"bg-accent-soft":"hover:bg-paper")}><span className="text-sm font-medium text-ink">{item.name}</span>{[[item.theoretical,"#2563c4"],[item.observed,"#c45529"],[scenarioCoverage(item.theoretical,item.observed,closure),"#7953ae"]].map(([v,color],j)=><div key={j} className="mt-1 flex items-center gap-2"><div className="h-2 flex-1 overflow-hidden rounded-full bg-sunken"><div className="h-full rounded-full" style={{width:v+"%",backgroundColor:String(color)}}/></div><span className="w-10 text-right font-mono text-xs text-muted">{v}%</span></div>)}</button>)}</div>}
      <p className="mt-4 text-xs leading-relaxed text-muted">Baseline: approximate readings from Figure 2, March 5, 2026. Zero-rounded values do not imply no AI use. Select any category to update the results above.</p>
    </section>
  </div>;
}
