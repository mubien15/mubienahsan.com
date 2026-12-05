"use client";
import { useEffect, useState } from "react";
import { blankEdition, firstEdition, renderEdition, type Edition } from "@/lib/frozen-truth-edition";

type Campaign = { id: number; name: string; subject: string; status: string; sent: number | null; delivered: number | null; clicks: number | null; unsubscribed: number | null; html?: string };
type Report = { list: { id: number; name: string; contacts: number | null; blacklisted: number | null }; campaigns: Campaign[]; truncated: boolean };
const API = "/admin/frozen-truth/api";
const input = "mt-2 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-ink";
const primary = "rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50";
const secondary = "rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink disabled:opacity-50";
const preview = (html: string) => '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; base-uri \'none\'; form-action \'none\'">' + html;
export default function Dashboard() {
  const [report, setReport] = useState<Report|null>(null);
  const [locked, setLocked] = useState(false);
  const [password, setPassword] = useState("");
  const [edition, setEdition] = useState<Edition>(firstEdition);
  const [selected, setSelected] = useState<Campaign|null>(null);
  const [testEmail, setTestEmail] = useState("");
  const [ticket, setTicket] = useState("");
  const [confirm, setConfirm] = useState("");
  const [reviewed, setReviewed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  async function call(body?: object, query = "") {
    const res = await fetch(API + query, body ? { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body), cache:"no-store" } : { cache:"no-store" });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) { setReport(null); setSelected(null); setTicket(""); }
    if (res.status === 503) setLocked(true);
    if (!res.ok) throw new Error(data.error || "Request failed. Refresh before retrying.");
    setLocked(false);
    return data;
  }
  async function refresh() { setReport(await call()); }
  useEffect(() => { refresh().catch((e: Error) => { if (!e.message.includes("Sign in")) setError(e.message); }); }, []);
  async function run(fn: () => Promise<void>) {
    setBusy(true); setError(""); setNotice("");
    try { await fn(); } catch(e) { setError(e instanceof Error ? e.message : "Request failed."); } finally { setBusy(false); }
  }
  function update<K extends keyof Edition>(key: K, value: Edition[K]) { setEdition(old => ({...old, [key]:value})); }
  async function select(id: number) { const data = await call(undefined, "?campaign="+id); setSelected(data.campaign); setTicket(""); setConfirm(""); setReviewed(false); }
  const frame = (html: string, title: string) => <iframe title={title} sandbox="" referrerPolicy="no-referrer" srcDoc={preview(html)} className="mt-4 h-[680px] w-full rounded-xl border border-line bg-white" />;
  return <div className="mx-auto max-w-6xl">
    <header className="rounded-3xl bg-[#081a35] p-7 text-white sm:p-10"><p className="text-xs font-semibold uppercase tracking-widest text-blue-200">Private publisher workspace</p><h1 className="font-display mt-3 text-4xl font-semibold">Frozen Truth<span className="text-[#f28b54]">.</span></h1><p className="mt-2 text-blue-100">Subscriber insights, editorial drafts and controlled publishing.</p></header>
    {error && <p role="alert" className="mt-4 rounded-xl border border-line bg-white p-4 text-[#a12d1c]">{error}</p>}
    {notice && <p role="status" className="mt-4 rounded-xl border border-line bg-white p-4 text-ink">{notice}</p>}
    {!report ? <section className="mx-auto mt-8 max-w-md rounded-2xl border border-line bg-white p-6"><h2 className="font-display text-2xl text-ink">Publisher sign-in</h2><p className="mt-2 text-sm text-muted">{locked ? "The dashboard is locked until a private password has been configured in Vercel." : "Enter your private publisher password."}</p><form className="mt-5" onSubmit={e=>{e.preventDefault(); run(async()=>{await call({action:"login",password});setPassword("");await refresh();});}}><label className="text-sm font-semibold text-ink">Password<input className={input} type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required /></label><button className={primary+" mt-4"} disabled={busy || locked} type="submit">Sign in</button></form></section> : <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted">Brevo · {report.list.name} · List #{report.list.id}</p><div className="flex gap-2"><button className={secondary} disabled={busy} onClick={()=>run(refresh)}>Refresh</button><button className={secondary} disabled={busy} onClick={()=>run(async()=>{await call({action:"logout"});setReport(null);setSelected(null);setTicket("");setPassword("");})}>Sign out</button></div></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Contacts in list",report.list.contacts],["Blacklisted contacts",report.list.blacklisted],["Recent campaigns",report.campaigns.length]].map(([label,value])=><div className="rounded-2xl border border-line bg-white p-5" key={label}><p className="text-sm text-muted">{label}</p><p className="font-display mt-2 text-3xl text-ink">{value ?? "—"}</p></div>)}</div>
      <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-7"><h2 className="font-display text-2xl text-ink">Campaigns</h2><p className="mt-2 text-sm text-muted">Only campaigns belonging to this workspace and targeted exclusively to your dedicated list are shown. {report.truncated?"Showing matching campaigns from the latest 100 account campaigns.":""}</p>{!report.campaigns.length?<p className="mt-4 text-muted">No matching campaigns yet. Create a draft below.</p>:<div className="mt-4 space-y-3">{report.campaigns.map(c=><button key={c.id} onClick={()=>run(()=>select(c.id))} disabled={busy} className="block w-full rounded-xl border border-line p-4 text-left hover:border-accent disabled:opacity-50"><span className="text-xs font-semibold uppercase tracking-wider text-accent">{c.status} · #{c.id}</span><span className="mt-1 block font-semibold text-ink">{c.subject || c.name}</span><span className="mt-2 block text-xs text-muted">Sent {c.sent ?? "—"} · Delivered {c.delivered ?? "—"} · Unique clicks {c.clicks ?? "—"} · Unsubscribed {c.unsubscribed ?? "—"}</span></button>)}</div>}</section>
      <section className="mt-8 grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-line bg-white p-5 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-2xl text-ink">Compose a new edition</h2><div className="flex gap-2"><button className={secondary} disabled={busy} onClick={()=>setEdition(firstEdition)}>Load Issue 001</button><button className={secondary} disabled={busy} onClick={()=>setEdition(blankEdition)}>Blank</button></div></div><p className="mt-3 text-sm text-muted">Use blank lines between paragraphs and ## for headings. Preview changes before saving. Saving creates a draft only.</p><form className="mt-4 space-y-4" onSubmit={e=>{e.preventDefault();run(async()=>{const data=await call({action:"create",edition});setNotice("Draft created in Brevo. Nothing has been sent.");await refresh();if(data.id)await select(data.id);});}}>
        {([["issue","Issue number"],["subject","Email subject"],["preheader","Inbox preview text"],["headline","Headline"],["articleUrl","Full article URL"]] as const).map(([k,label])=><label key={k} className="block text-sm font-semibold text-ink">{label}<input className={input} value={edition[k]} onChange={e=>update(k,e.target.value)} required={k!=="preheader"} /></label>)}
        <label className="block text-sm font-semibold text-ink">Opening paragraph<textarea className={input} rows={4} value={edition.intro} onChange={e=>update("intro",e.target.value)} required /></label><label className="block text-sm font-semibold text-ink">Editorial body<textarea className={input} rows={16} value={edition.body} onChange={e=>update("body",e.target.value)} required /></label><label className="block text-sm font-semibold text-ink">Valid publisher mailing address<textarea className={input} rows={3} value={edition.address} onChange={e=>update("address",e.target.value)} placeholder="Business mailing address or PO box" /></label><p className="text-xs text-muted">A mailing address is required before a campaign can be sent. It will appear in the email footer.</p><button className={primary} disabled={busy} type="submit">Create Brevo draft</button></form></div><div className="rounded-2xl border border-line bg-white p-5 sm:p-7"><h2 className="font-display text-2xl text-ink">Live draft preview</h2><p className="mt-2 text-sm text-muted">Brevo replaces the unsubscribe and browser-view links when sending.</p>{frame(renderEdition(edition),"Draft preview")}</div></section>
      {selected && <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-7"><h2 className="font-display text-2xl text-ink">Saved campaign #{selected.id}</h2><p className="mt-2 font-semibold text-ink">{selected.subject}</p><p className="mt-2 text-sm text-muted">Status: {selected.status} · List #{report.list.id} · Actual eligible recipients are determined by Brevo at send time.</p>{frame(selected.html||"","Saved campaign preview")}
        {selected.status==="draft"&&<><div className="mt-6 rounded-xl border border-line bg-paper p-5"><h3 className="font-semibold text-ink">1. Send yourself a test</h3><label className="mt-3 block text-sm text-ink">Test email address<input className={input} type="email" value={testEmail} onChange={e=>setTestEmail(e.target.value)} /></label><button className={secondary+" mt-3"} disabled={busy||!testEmail} onClick={()=>run(async()=>{const data=await call({action:"test",id:selected.id,email:testEmail});setTicket(data.ticket);setReviewed(false);setConfirm("");setNotice("Brevo accepted the test send. Check your inbox and review the email.");})}>Send test to this address only</button></div><div className="mt-4 rounded-xl border border-[#d6b3a7] p-5"><h3 className="font-semibold text-ink">2. Publish intentionally</h3><p className="mt-2 text-sm text-muted">Sending is irreversible. Confirm the test email arrived, verify the saved content and mailing address, and confirm the exact campaign ID. No automatic sending.</p><label className="mt-4 flex items-start gap-2 text-sm text-ink"><input type="checkbox" checked={reviewed} onChange={e=>setReviewed(e.target.checked)} />I reviewed the test email and approve sending this saved edition to Frozen Truth subscribers.</label><label className="mt-4 block text-sm font-semibold text-ink">Type SEND {selected.id}<input className={input} value={confirm} onChange={e=>setConfirm(e.target.value)} /></label><button className="mt-4 rounded-full bg-[#a12d1c] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40" disabled={busy||!ticket||!reviewed||confirm!=="SEND "+selected.id} onClick={()=>run(async()=>{await call({action:"send",id:selected.id,confirm,ticket});setTicket("");setConfirm("");setReviewed(false);setNotice("Brevo accepted the send request. Check campaign status for delivery progress.");await refresh();await select(selected.id);})}>Send campaign to List #{report.list.id}</button></div></>}
      </section>}
      <p className="mt-8 text-xs text-muted">Private workspace · Sessions expire after two hours · Campaign data comes from Brevo. Subscriber counts are not a guarantee of deliverable recipients. <a href="https://app.brevo.com/contact/list" className="underline">Open Brevo</a></p>
    </>}
  </div>;
}
