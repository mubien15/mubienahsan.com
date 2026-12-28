import { LIST_UNSUBSCRIBE_HEADERS, button, emailShell, sendEmail } from "@/lib/brevo";

/*
  What the two signup routes share: sending the guide, and telling the owner
  about a new Frozen Truth subscriber.
*/

export const BREVO_CONTACTS_ENDPOINT = "https://api.brevo.com/v3/contacts";

function guideEmail(guideUrl: string, newsletter: boolean) {
  return emailShell(
    `<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:#10233f;">Here&rsquo;s The First Build</h1>
     <p style="margin:0 0 20px;font-size:16px;line-height:1.6;color:#475d78;">
       Here is the guide you asked for — keep this email and you will always have it.
     </p>
     ${button(guideUrl, "Download the guide")}
     <p style="margin:0 0 8px;font-size:15px;line-height:1.6;color:#475d78;">
       It is the whole build: the actual instructions I use, every decision behind them, and the parts I got wrong. No code, and you can have it running by the end of an evening.
     </p>
     <p style="margin:16px 0 0;font-size:15px;line-height:1.6;color:#475d78;">
       If you get stuck, reply to this email — it comes straight to me.
     </p>
     ${newsletter ? `<p style="margin:16px 0 0;font-size:15px;line-height:1.6;color:#475d78;">
       You are also on the list for Frozen Truth, my free newsletter. Every letter has an unsubscribe link.
     </p>` : ""}
     <p style="margin:20px 0 0;font-size:14px;color:#475d78;">— Mubien</p>`
  );
}

export function sendGuide(email: string, siteUrl: string, apiKey: string, newsletter = false) {
  return sendEmail(
    {
      to: email,
      subject: "Here's The First Build",
      html: guideEmail(new URL("/essays/the-first-build.pdf", siteUrl).toString(), newsletter),
      headers: LIST_UNSUBSCRIBE_HEADERS,
    },
    apiKey
  );
}

// A membership check prevents ordinary repeated confirmation clicks from
// generating another owner alert. If Brevo cannot answer the lookup, allow
// the subscription to proceed and only notify for a newly created contact.
export async function alreadyOnList(email: string, listId: number, apiKey: string): Promise<boolean | null> {
  try {
    const response = await fetch(`${BREVO_CONTACTS_ENDPOINT}/${encodeURIComponent(email)}?identifierType=email_id`, {
      headers: { accept: "application/json", "api-key": apiKey },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (response.status === 404) return false;
    if (!response.ok) {
      console.warn("frozen truth: membership lookup unavailable", response.status);
      return null;
    }
    const contact = await response.json();
    return Array.isArray(contact.listIds) ? contact.listIds.includes(listId) : null;
  } catch {
    console.warn("frozen truth: membership lookup failed");
    return null;
  }
}

export async function notifyOwner(apiKey: string) {
  const recipient = process.env.FROZEN_TRUTH_NOTIFICATION_EMAIL?.trim();
  if (!recipient) {
    console.warn("frozen truth: owner notification recipient not configured");
    return;
  }
  const sent = await sendEmail({
    to: recipient,
    subject: "New Frozen Truth subscriber!",
    html: emailShell(
      `<p style="margin:0 0 12px;color:#2563c4;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;">Subscriber alert</p>
       <h1 style="margin:0 0 16px;font-size:25px;line-height:1.3;color:#10233f;">Your readership is growing.</h1>
       <p style="margin:0 0 24px;font-size:16px;line-height:1.65;color:#475d78;">A reader has joined Frozen Truth and has been added to your subscriber list.</p>
       ${button("https://app.brevo.com/contact/list", "View subscribers in Brevo")}`,
      { unsubscribe: false, publication: "frozen-truth" }
    ),
  }, apiKey);
  // Notifications are best-effort; their failure must never fail a signup.
  if (!sent.ok) console.error("frozen truth: owner notification failed", sent.status);
  else console.info("frozen truth: owner notification sent");
}

/** Add someone to the given lists. Returns whether Brevo accepted it. */
export async function saveContact(email: string, listIds: number[], source: string, apiKey: string): Promise<boolean> {
  const send = (attributes?: Record<string, string>) =>
    fetch(BREVO_CONTACTS_ENDPOINT, {
      method: "POST",
      headers: { accept: "application/json", "content-type": "application/json", "api-key": apiKey },
      body: JSON.stringify({ email, listIds, updateEnabled: true, ...(attributes ? { attributes } : {}) }),
      signal: AbortSignal.timeout(10000),
    });
  try {
    let response = await send({ SIGNUP_SOURCE: source });
    // SIGNUP_SOURCE is a nice-to-have and must never cost a signup.
    if (response.status === 400) {
      const data = await response.clone().json().catch(() => ({}));
      if (JSON.stringify(data).toLowerCase().includes("attribute")) response = await send();
    }
    if (response.ok) return true;
    console.error("signup: brevo rejected contact", response.status, await response.json().catch(() => ({})));
  } catch (error) {
    console.error("signup: contact request failed", error);
  }
  return false;
}
