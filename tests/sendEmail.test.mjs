import { test } from "node:test";
import assert from "node:assert/strict";

// lib/sendEmail.js reads its keys once, when it loads, so each test loads a
// fresh copy (the ?query makes a new module) after setting the environment.
const KEYS = {
  NEXT_PUBLIC_EMAILJS_SERVICE_ID: "service_test",
  NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: "template_test",
  NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: "key_test",
};
const setKeys = (on) => {
  for (const [name, value] of Object.entries(KEYS)) {
    if (on) process.env[name] = value;
    else delete process.env[name];
  }
};

test("without keys the forms fall back to the email app", async () => {
  setKeys(false);
  const { emailReady } = await import("../app/lib/sendEmail.js?no-keys");
  assert.equal(emailReady, false);
});

test("sendEmail posts the template params to EmailJS", async () => {
  setKeys(true);
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return { ok: true, text: async () => "OK" };
  };
  const { emailReady, sendEmail } = await import("../app/lib/sendEmail.js?keys");
  assert.equal(emailReady, true);

  const params = { subject: "Discovery call: Olive", form: "Discovery call", from_name: "Leah M", reply_to: "leah@example.com", message: "Hello" };
  await sendEmail(params);

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.emailjs.com/api/v1.0/email/send");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(calls[0].init.body), {
    service_id: "service_test",
    template_id: "template_test",
    user_id: "key_test",
    template_params: params,
  });
});

test("sendEmail throws when EmailJS refuses", async () => {
  setKeys(true);
  globalThis.fetch = async () => ({ ok: false, status: 400, text: async () => "The template ID is invalid" });
  const { sendEmail } = await import("../app/lib/sendEmail.js?refused");
  await assert.rejects(sendEmail({ subject: "x" }), /EmailJS 400: The template ID is invalid/);
});
