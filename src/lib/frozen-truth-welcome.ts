/*
  The first email a new Frozen Truth subscriber gets, sent once, right after
  they confirm. It gives them a full letter to read while they are interested,
  instead of leaving them waiting for the next letter.
*/

export const OPEN_ISSUE_PATH = "/frozentruth/building-an-ai-agent-is-the-easy-part";
export const FROZEN_TRUTH_WELCOME_SUBJECT = "Welcome to Frozen Truth. Here’s one to start with";

const P = `style="margin:0 0 20px;font-size:16px;line-height:1.65;color:#475d78;"`;

export function frozenTruthWelcomeHtml(
  origin: string,
  button: (href: string, label: string) => string
): string {
  return `<h1 style="margin:0 0 16px;font-size:25px;line-height:1.3;color:#10233f;">Thanks for joining.</h1>
     <p ${P}>I started Frozen Truth to help people get better at working with AI. I share what I learn from building, what the research says, and approaches you can try yourself.</p>
     <p ${P}>While you wait for the next letter, here is one to start with: <strong style="color:#10233f;">Building an AI agent is the easy part.</strong> It covers how I decide what is worth building, and how I make the result something a person can check.</p>
     ${button(`${origin}${OPEN_ISSUE_PATH}`, "Read Letter 004")}
     <p ${P}>New letters will come to this address. If there is something about AI you would like me to look into, reply to this email. It comes straight to me.</p>
     <p style="margin:0;font-size:14px;line-height:1.6;color:#10233f;">Mubien</p>`;
}
