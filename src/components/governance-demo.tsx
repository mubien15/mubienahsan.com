import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui";

const shots = [
  { file: "assessment-input.webp", width: 1000, height: 2174, title: "1. Start with the evidence", caption: "The demonstration uses 4,875 characters of system documentation for an example HR recruitment AI system. The selected framework is NIST AI RMF 1.0." },
  { file: "assessment-processing.webp", width: 1000, height: 2174, title: "2. Work through the assessment", caption: "Incremental progress is visible as the agent evaluates the 53 controls. My original, single-pass implementation timed out." },
  { file: "assessment-summary.webp", width: 706, height: 1536, title: "3. See the assessment summary", caption: "The agent reports a readiness score of 58/100 and an average confidence of 62%. These are its own indicators, not verified accuracy." },
  { file: "assessment-results.webp", width: 1000, height: 2174, title: "4. Prioritize gaps", caption: "The results distinguish met, partially met and insufficient evidence. Suggested remediations include security and resilience assessment, third-party contingency planning and executive accountability." },
  { file: "assessment-questions.webp", width: 1000, height: 2174, title: "5. Ask for missing information", caption: "Seven controls need more information. The agent asks follow-up questions, including whether documented decommissioning procedures exist." },
];

export function GovernanceDemo() {
  return <section id="demonstration" className="mt-14 scroll-mt-24">
    <Eyebrow tone="grape">Recorded demonstration</Eyebrow>
    <h2 className="font-display mt-3 text-3xl text-ink sm:text-4xl">From documentation to an assessment a person can review.</h2>
    <p className="mt-4 max-w-3xl leading-relaxed text-muted">Here is one completed run of my personal prototype against an example recruitment AI system. The screenshots show the actual input, progress and reported output. This is a walkthrough of the product, not an independent assessment of a real organization.</p>
    <dl className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3">
      {[["53", "Controls assessed"], ["58/100", "Reported readiness"], ["62%", "Average model confidence"]].map(([value,label]) => <div key={label} className="rounded-2xl border border-line bg-surface p-5"><dt className="text-sm text-muted">{label}</dt><dd className="font-display mt-2 text-3xl text-ink">{value}</dd></div>)}
    </dl>
    <div className="mt-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <h3 className="font-display text-xl text-ink">How the agent classified the 53 controls</h3>
      <div aria-hidden className="mt-4 flex h-3 overflow-hidden rounded-full bg-sunken"><span className="bg-emerald-600" style={{width: "26.415%"}}/><span className="bg-amber-500" style={{width: "60.377%"}}/><span className="bg-violet-600" style={{width: "13.208%"}}/></div>
      <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[["14","Met","text-emerald-700"],["32","Partially met","text-amber-700"],["0","Not met","text-red-700"],["7","Insufficient evidence","text-violet-700"]].map(([value,label,tone]) => <div key={label}><dt className="text-sm text-muted">{label}</dt><dd className={`font-display mt-1 text-2xl ${tone}`}>{value}</dd></div>)}
      </dl>
      <p className="mt-4 text-sm leading-relaxed text-muted">A control without enough evidence is not the same as one demonstrated to be unmet. The distinction gives the reviewer a reason to request more information rather than guess.</p>
    </div>
    <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {shots.map(shot => <figure key={shot.file} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
        <a href={"/projects/governance-demo/"+shot.file} target="_blank" rel="noreferrer" className="block bg-[#162039] p-3 focus-visible:outline-2 focus-visible:outline-accent" aria-label={"Open full screenshot: "+shot.title}>
          <Image src={"/projects/governance-demo/"+shot.file} alt={shot.caption} width={shot.width} height={shot.height} unoptimized className="mx-auto h-auto max-h-[34rem] w-auto max-w-full rounded-lg object-contain"/>
        </a>
        <figcaption className="p-5"><h3 className="font-semibold text-ink">{shot.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{shot.caption}</p><a href={"/projects/governance-demo/"+shot.file} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs font-semibold text-accent hover:underline">Open full screenshot ↗</a></figcaption>
      </figure>)}
      <div className="rounded-2xl border border-line bg-accent-soft p-6">
        <h3 className="font-display text-2xl text-ink">The design lesson</h3>
        <p className="mt-3 leading-relaxed text-muted">A useful agent should know when it does not have sufficient information. Instead of forcing a verdict, the system asks targeted questions linked to particular controls. One question asks about safe decommissioning, including data handling and continuity; another asks about the composition of the AI risk management team.</p>
        <p className="mt-4 leading-relaxed text-muted">A reviewer still needs to inspect the documentation, challenge the suggested findings and decide whether the assessment is defensible.</p>
      </div>
    </div>
    <aside className="mt-6 rounded-2xl border border-line bg-surface p-6">
      <h3 className="font-display text-xl text-ink">What this demonstration establishes — and what it does not</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">The example shows that the prototype completed its configured 53-control workflow and generated structured results, remediations and follow-up questions. It does not establish expert-level correctness, calibrated confidence, time savings or legal compliance. Those require separate testing and responsible human review. See the <a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf" target="_blank" rel="noreferrer" className="font-semibold text-accent hover:underline">NIST AI Risk Management Framework</a> for the source framework.</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3"><Link href="/playbooks/ai-skill-canvas" className="font-semibold text-accent hover:underline">Use the AI Skill Canvas →</Link><Link href="/frozentruth#issue-004" className="font-semibold text-accent hover:underline">Read the Frozen Truth preview →</Link></div>
    </aside>
  </section>;
}
