import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { FROZEN_TRUTH_WELCOME_SUBJECT, OPEN_ISSUE_PATH, frozenTruthWelcomeHtml } from "./frozen-truth-welcome.ts";
import { EDITIONS } from "../content/editorial.ts";

const html = frozenTruthWelcomeHtml("https://mubienahsan.com", (href, label) => `<a href="${href}">${label}</a>`);

test("welcome email links to the open issue", () => {
  assert.ok(html.includes(`href="https://mubienahsan.com${OPEN_ISSUE_PATH}"`));
});

test("the linked page exists and is the only open edition", () => {
  assert.ok(existsSync(`src/app${OPEN_ISSUE_PATH}/page.tsx`));
  assert.deepEqual(EDITIONS.filter((e) => e.open).map((e) => [e.id, e.href]), [["issue-004", OPEN_ISSUE_PATH]]);
});

test("copy keeps to the site voice", () => {
  assert.ok(!/[—–]/.test(html + FROZEN_TRUTH_WELCOME_SUBJECT));
});
