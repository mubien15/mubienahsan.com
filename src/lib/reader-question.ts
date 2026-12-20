export type ReaderQuestion = {
  profession: string;
  question: string;
  email: string;
};

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export function parseReaderQuestion(value: unknown):
  | { ok: true; enquiry: ReaderQuestion }
  | { ok: false; error: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, error: "Please complete the question form." };
  }
  const fields = value as Record<string, unknown>;
  const text = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const enquiry = { profession: text("profession"), question: text("question"), email: text("email") };
  if (enquiry.profession.length > 120 || /[\r\n]/.test(enquiry.profession)) {
    return { ok: false, error: "Please keep your profession to 120 characters." };
  }
  if (enquiry.question.length < 10 || enquiry.question.length > 2000) {
    return { ok: false, error: "Please describe your question or challenge in 10 to 2,000 characters." };
  }
  if (enquiry.email && (enquiry.email.length > 254 || !EMAIL.test(enquiry.email) || /[\r\n]/.test(enquiry.email))) {
    return { ok: false, error: "Please enter a valid reply email address, or leave it blank." };
  }
  return { ok: true, enquiry };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

export function readerQuestionHtml(enquiry: ReaderQuestion): string {
  const fields: [string, string][] = [
    ["Profession or field", enquiry.profession || "Not provided"],
    ["Question or challenge", enquiry.question],
    ["Reply email", enquiry.email || "Not provided (anonymous submission)"],
  ];
  const reply = enquiry.email
    ? '<p style="margin-top:28px;"><a href="mailto:' + encodeURIComponent(enquiry.email) + '?subject=Your%20Frozen%20Truth%20question">Reply to this reader</a></p>'
    : "";
  return '<h1 style="font-size:24px;">New Frozen Truth reader question</h1>' +
    fields.map(([label, value]) => '<h2 style="margin:24px 0 6px;font-size:16px;">' + label + '</h2><p style="margin:0;white-space:pre-wrap;line-height:1.6;">' + escapeHtml(value) + '</p>').join("") +
    reply + '<p style="font-size:13px;">Submitted via the Frozen Truth reader-question form. This is not a newsletter signup.</p>';
}
