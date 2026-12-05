/*
  One place that talks to Brevo's transactional email endpoint, shared by the
  confirmation and welcome emails so the sender identity and error handling
  cannot drift apart between them.
*/

const BREVO_SMTP_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

export const SENDER = { name: "Mubien", email: "hello@mubienahsan.com" };

/*
  A one-click unsubscribe address, used both in the footer and in the
  List-Unsubscribe header. Gmail and Outlook read that header to render their
  own unsubscribe button, and its presence is one of the few deliverability
  levers available to a brand new sending domain — its absence looks like a
  sender who does not expect people to leave.
*/
export const UNSUBSCRIBE_MAILTO = `${SENDER.email}?subject=unsubscribe`;
export const LIST_UNSUBSCRIBE_HEADERS = {
  "List-Unsubscribe": `<mailto:${UNSUBSCRIBE_MAILTO}>`,
};

export type SendResult =
  | { ok: true }
  | { ok: false; status?: number; detail?: unknown };

export async function sendEmail(
  {
    to,
    subject,
    html,
    headers,
  }: {
    to: string;
    subject: string;
    html: string;
    /** Extra SMTP headers, e.g. List-Unsubscribe. */
    headers?: Record<string, string>;
  },
  apiKey: string
): Promise<SendResult> {
  try {
    const response = await fetch(BREVO_SMTP_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: SENDER,
        to: [{ email: to }],
        subject,
        htmlContent: html,
        ...(headers ? { headers } : {}),
      }),
    });
    if (response.ok) return { ok: true };
    const detail = await response.json().catch(() => ({}));
    return { ok: false, status: response.status, detail };
  } catch (error) {
    return { ok: false, detail: error };
  }
}

/*
  Shared shell for both emails. Table layout and inline styles throughout: mail
  clients strip <style> blocks and have no flexbox.

  The footer carries what CASL requires of a commercial message — who it is
  from, and a working way to opt out. A physical mailing address is also
  required; set MAILING_ADDRESS and it appears here.
*/
export function emailShell(body: string, { unsubscribe = true, publication = "website" }: { unsubscribe?: boolean; publication?: "website" | "frozen-truth" } = {}): string {
  const address = process.env.MAILING_ADDRESS?.trim();
  const isFrozenTruth = publication === "frozen-truth";
  const brand = isFrozenTruth ? "Frozen Truth" : "mubienahsan";
  const suffix = isFrozenTruth ? "." : ".com";
  const subtitle = isFrozenTruth ? "Clarity for what comes next." : "Ideas, research and practical learning.";
  const reason = isFrozenTruth ? "You are receiving this because you subscribed to Frozen Truth at mubienahsan.com." : "You are getting this because you asked for The First Build at mubienahsan.com.";
  const footer = unsubscribe
    ? `<p style="margin:28px 0 0;padding-top:20px;border-top:1px solid #d2e0f0;font-size:13px;line-height:1.6;color:#475d78;">
         ${reason}
         Don&rsquo;t want these? <a href="mailto:${UNSUBSCRIBE_MAILTO}" style="color:#475d78;">Unsubscribe here</a> and I&rsquo;ll take you off straight away.
         ${address ? `<br>Mubien, ${address}` : ""}
       </p>`
    : "";

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:#edf4fc;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#edf4fc" style="background:#edf4fc;">
    <tr><td align="center" style="padding:24px 14px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:560px;background:#ffffff;border:1px solid #d2e0f0;border-radius:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#10233f;">
        <tr><td bgcolor="#081a35" style="background:#081a35;padding:24px 26px;border-radius:15px 15px 0 0;">
          <p style="margin:0;font-size:26px;font-weight:700;letter-spacing:-0.6px;color:#ffffff;">${brand}<span style="color:#f28b54;">${suffix}</span></p>
          <p style="margin:7px 0 0;color:#b8d6f6;font-size:13px;line-height:1.5;">${subtitle}</p>
        </td></tr>
        <tr><td style="padding:30px 26px;">${body}${footer}</td></tr>
      </table>
      <p style="margin:18px 0 0;font-family:Arial,sans-serif;font-size:12px;line-height:1.5;color:#475d78;"><a href="https://mubienahsan.com" style="color:#475d78;text-decoration:underline;">mubienahsan.com</a> &nbsp;·&nbsp; <a href="https://mubienahsan.com/legal#mail" style="color:#475d78;text-decoration:underline;">Privacy</a></p>
    </td></tr>
  </table>
</body></html>`;
}

export function button(href: string, label: string): string {
  return `<p style="margin:0 0 24px;">
    <a href="${href}" style="display:inline-block;background:#2563c4;color:#ffffff;text-decoration:none;font-weight:600;font-size:16px;padding:14px 28px;border-radius:999px;">${label}</a>
  </p>`;
}
