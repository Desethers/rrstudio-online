import test from "node:test";
import assert from "node:assert/strict";
import { selection, planText } from "../content/software/plans.mjs";
import contact from "../api/contact.js";

test("All four products work independently", () => {
  const assistant = selection(["assistant"]);
  assert.deepEqual(assistant.items.map(item => item.id), ["assistant"]);
  assert.equal(assistant.total, 49);
  assert.equal(selection(["crm", "assistant", "crm"]).total, 78);
  assert.equal(selection(["good-artworks"]).total, 49);
  assert.equal(selection(["inventory"]).total, 15);
  assert.equal(selection(["crm"]).total, 29);
  assert.equal(selection(["unknown"]).total, 0);
  const all = selection(["crm", "assistant", "inventory", "good-artworks"], "annual");
  assert.equal(all.total, 1599);
  assert.equal(selection(all.items.map(item => item.id)).total, 142);
  assert.match(planText(all, "fr"), /Annuel/);
  assert.match(planText(all, "en"), /Annual/);
});

test("Software estimates validate the combination and recalculate totals before sending", async t => {
  const old = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = "test";
  t.after(() => {
    if (old === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = old;
  });
  const send = t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
  const submit = (planIds, fields = {}) => contact({
    method: "POST", body: { source: "contact page", email: "test@example.org", gallery: "Demo", language: "fr",
      planIds, period: "annual", total: 1, ...fields },
  }, { setHeader() {}, status(code) { return { json: () => code }; } });
  for (const invalid of [[], ["other"], ["crm", "crm"], ["assistant","other"]]) {
    assert.equal(await submit(invalid), 400);
  }
  assert.equal(await submit(["crm"], {period:"weekly"}), 400);
  assert.equal(await submit(["crm"], {taskIds:["artlogic-check"]}), 400);
  assert.equal(await submit(["crm"], {product:"crm",intent:"demo"}), 400);
  assert.equal(send.mock.calls.length, 0);
  assert.equal(await submit(["crm", "assistant"]), 200);
  const message = JSON.parse(send.mock.calls[0].arguments[1].body);
  assert.match(message.subject, /Viewing Room Studio, Liquid Artwork/);
  assert.match(message.text, /867 €/);
  assert.equal(await submit(["assistant"]), 200);
  const solo = JSON.parse(send.mock.calls[1].arguments[1].body);
  assert.match(solo.subject, /Liquid Artwork/);
  assert.doesNotMatch(solo.subject, /Viewing Room Studio/);
  assert.match(solo.text, /588 €/);
  assert.equal(await submit(["inventory"], {intent:"custom"}), 400);
  assert.equal(await submit(["good-artworks"], {intent:"trial"}), 200);
  const trial = JSON.parse(send.mock.calls.at(-1).arguments[1].body);
  assert.match(trial.subject, /trial\/annual.*Reply with art/);
  assert.match(trial.text, /588 €/);
  assert.equal(await submit(undefined, {product:"personal", intent:"custom"}), 400);
});
