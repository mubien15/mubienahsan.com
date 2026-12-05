"use client";

import { useState } from "react";

const sectors = {
  "Financial services": ["Document review", "Data analysis", "Regulatory interpretation", "Client relationships"],
  "Technology": ["Routine coding", "Software testing", "System architecture", "Product decisions"],
  "Other knowledge work": ["Administration", "Research and analysis", "Complex decisions", "Human relationships"],
} as const;
type Sector = keyof typeof sectors;
const scenarios = {
  Cautious: [35, 20, 10, 5],
  Steady: [60, 40, 20, 10],
  Rapid: [85, 65, 30, 15],
} as const;
type Scenario = keyof typeof scenarios;
const strategies = {
  Beginner: "Start with one recurring task. Learn to use AI, compare its work against trusted evidence, and keep a record of the errors you catch.",
  Developing: "Map a workflow end to end. Experiment with AI-assisted analysis, build evaluation criteria, and strengthen your domain expertise.",
  Advanced: "Design reliable AI workflows with human approval, robust evaluation and clear accountability. Build a portfolio of measurable outcomes.",
} as const;
type Skills = keyof typeof strategies;

export function CareerScenario() {
  const [sector, setSector] = useState<Sector>("Financial services");
  const [scenario, setScenario] = useState<Scenario>("Steady");
  const [skills, setSkills] = useState<Skills>("Developing");
  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">01 / Set your assumptions</p>
        <label className="mt-6 block text-sm font-semibold text-ink" htmlFor="scenario-sector">Your field</label>
        <select id="scenario-sector" value={sector} onChange={(e) => setSector(e.target.value as Sector)} className="mt-2 w-full rounded-xl border border-line bg-paper p-3 text-ink">
          {Object.keys(sectors).map((s) => <option key={s}>{s}</option>)}
        </select>
        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-ink">Pace of AI adoption</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(scenarios) as Scenario[]).map((s) => <button key={s} type="button" aria-pressed={scenario === s} onClick={() => setScenario(s)} className={"rounded-full border px-4 py-2 text-sm font-medium " + (scenario === s ? "border-accent bg-accent text-white" : "border-line bg-paper text-ink hover:border-accent")}>{s}</button>)}
          </div>
        </fieldset>
        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-ink">Your AI experience</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(strategies) as Skills[]).map((s) => <button key={s} type="button" aria-pressed={skills === s} onClick={() => setSkills(s)} className={"rounded-full border px-4 py-2 text-sm font-medium " + (skills === s ? "border-accent bg-accent text-white" : "border-line bg-paper text-ink hover:border-accent")}>{s}</button>)}
          </div>
        </fieldset>
        <button type="button" onClick={() => {setSector("Financial services"); setScenario("Steady"); setSkills("Developing");}} className="mt-6 text-sm font-medium text-accent underline underline-offset-4">Reset assumptions</button>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">02 / Explore the implications</p>
        <h3 className="font-display mt-4 text-2xl font-semibold text-ink">Illustrative task exposure</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">Relative scenario scores, not probabilities of automation or job loss.</p>
        <div className="mt-6 space-y-5">
          {sectors[sector].map((task, i) => {
            const score = scenarios[scenario][i];
            return <div key={task}>
              <div className="mb-2 flex items-center justify-between gap-3 text-sm"><span className="font-medium text-ink">{task}</span><span className="font-mono text-muted">{score}/100</span></div>
              <div role="meter" aria-label={task} aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} className="h-3 overflow-hidden rounded-full bg-sunken"><div className="h-full rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none" style={{ width: score + "%" }} /></div>
            </div>;
          })}
        </div>
        <div className="mt-8 rounded-xl border border-blue-200 bg-accent-soft p-5">
          <h4 className="font-display text-lg font-semibold text-ink">A practical next step</h4>
          <p className="mt-2 leading-relaxed text-ink">{strategies[skills]}</p>
        </div>
      </div>
    </div>
  );
}
