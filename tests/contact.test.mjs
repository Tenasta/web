import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "../app/api/contact/route.ts";

const submission = {
  name: "Test",
  email: "test@example.org",
  message: "<b>Example</b>\nSecond line",
  formLoadTime: Date.now() - 15000,
};

function submit(fields = {}) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({ ...submission, ...fields }),
    })
  );
}

test("contact route", async (t) => {
  const send = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 201 })
  );
  // The test runner isolates each file in its own process.
  Object.assign(process.env, {
    BREVO_API_KEY: "",
    BREVO_FROM_EMAIL: "sender@example.org",
    BREVO_FROM_NAME: "Test",
    BREVO_TO_EMAIL: "inbox@example.org",
  });
  for (const invalid of [
    { honeypot: "bot" },
    { formLoadTime: undefined },
    { formLoadTime: Date.now() },
    { name: "\nInjected" },
    { service: "\rInjected" },
    { message: 42 },
    { email: "invalid" },
  ]) {
    assert.equal((await submit(invalid)).status, 400);
  }
  assert.equal((await submit()).status, 503);
  assert.equal(send.mock.callCount(), 0);

  process.env.BREVO_API_KEY = "mock";
  assert.equal((await submit()).status, 200);
  const [url, options] = send.mock.calls[0].arguments;
  assert.equal(url, "https://api.brevo.com/v3/smtp/email");
  const mail = JSON.parse(options.body);
  assert.equal(mail.replyTo.email, submission.email);
  assert.equal(mail.to[0].email, process.env.BREVO_TO_EMAIL);
  assert.equal(mail.htmlContent, undefined);
  assert.ok(mail.textContent.includes(submission.message));

  send.mock.mockImplementation(
    async () => new Response("provider details", { status: 401 })
  );
  const failed = await submit();
  assert.equal(failed.status, 502);
  assert.doesNotMatch(await failed.text(), /provider details/);
});
