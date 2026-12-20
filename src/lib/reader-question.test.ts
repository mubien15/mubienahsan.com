import { test } from "node:test";
import assert from "node:assert/strict";
import { parseReaderQuestion, readerQuestionHtml } from "./reader-question.ts";

test("accepts anonymous questions and trims fields", () => {
  assert.deepEqual(parseReaderQuestion({ question: "  How can I use AI responsibly?  " }), {
    ok: true, enquiry: { profession: "", question: "How can I use AI responsibly?", email: "" },
  });
});

test("accepts a profession and reply email", () => {
  assert.equal(parseReaderQuestion({ profession: "Finance", question: "How do I test an AI workflow?", email: "reader@example.com" }).ok, true);
});

test("rejects bad or excessive input", () => {
  for (const payload of [null, [], {}, { question: "short" }, { question: "x".repeat(2001) }, { question: "A valid question to ask", email: "not an email" }, { question: "A valid question to ask", profession: "x".repeat(121) }]) {
    assert.equal(parseReaderQuestion(payload).ok, false);
  }
});

test("email HTML escapes visitor text", () => {
  const html = readerQuestionHtml({ profession: "<script>", question: "Use <img src=x> & a quote", email: "reader@example.com" });
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(html.includes("&lt;img src=x&gt; &amp;"));
  assert.ok(!html.includes("<script>"));
  assert.ok(html.includes("reader%40example.com"));
  assert.ok(readerQuestionHtml({ profession: "", question: "Anonymous reader question", email: "" }).includes("anonymous submission"));
});
