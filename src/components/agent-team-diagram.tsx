const TEAMS = [
  { name: "Newsroom", agents: ["Researcher", "Letter writer", "Voice editor"] },
  { name: "Operations", agents: ["Site monitor", "Subscriber care"] },
  { name: "Marketing", agents: ["Post writer"] },
  { name: "Build Lab", agents: ["Build journalist", "Repo keeper"] },
  { name: "Learning", agents: ["Course updater", "Reader helpdesk"] },
  { name: "Compliance", agents: ["Policy checker"] },
];

/** The hub and spoke setup: one coordinator, six teams, eleven agents. */
export function AgentTeamDiagram() {
  return (
    <figure className="!my-8 rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <div className="mx-auto w-fit rounded-2xl bg-accent px-6 py-3 text-center text-white">
        <p className="font-display text-lg leading-tight">Chief of Staff</p>
        <p className="text-sm">Coordinator</p>
      </div>
      <div aria-hidden className="mx-auto h-6 w-px bg-accent/40" />
      <ul className="grid gap-3 rounded-2xl border border-accent/30 p-3 sm:grid-cols-2 sm:p-4 md:grid-cols-3">
        {TEAMS.map((team) => (
          <li key={team.name} className="rounded-xl bg-accent-soft/60 p-4">
            <p className="font-display text-base leading-tight text-ink">{team.name}</p>
            <ul className="mt-2 space-y-1 text-sm leading-snug text-muted">
              {team.agents.map((agent) => <li key={agent}>{agent}</li>)}
            </ul>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm leading-relaxed text-muted">One coordinator hands out the work, and the specialists never start each other.</figcaption>
    </figure>
  );
}
