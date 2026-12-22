const minimumTime = 10_000;
const failure = "Message could not be sent. Please try again or email me.";

function invalid(error: string, status = 400) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (
    !body ||
    (body.honeypot !== undefined && body.honeypot !== "") ||
    !Number.isFinite(body.formLoadTime)
  ) {
    return invalid("Invalid submission.");
  }
  if (Date.now() - body.formLoadTime < minimumTime) {
    return invalid("Please wait a few seconds and send your message again.");
  }

  const { name, email, company = "", service = "", message } = body;
  if (
    ![name, email, company, service, message].every(
      (value) => typeof value === "string"
    ) ||
    !name.trim() ||
    !message.trim() ||
    name.length > 120 ||
    company.length > 150 ||
    service.length > 80 ||
    message.length > 10000 ||
    /[\r\n]/.test(name + service)
  ) {
    return invalid("Please check your name and message.");
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return invalid("Please check your email address.");
  }

  const { BREVO_API_KEY, BREVO_FROM_NAME, BREVO_FROM_EMAIL, BREVO_TO_EMAIL } =
    process.env;
  if (
    !BREVO_API_KEY ||
    !BREVO_FROM_NAME ||
    !BREVO_FROM_EMAIL ||
    !BREVO_TO_EMAIL
  ) {
    return invalid(failure, 503);
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: BREVO_FROM_NAME, email: BREVO_FROM_EMAIL },
        to: [{ email: BREVO_TO_EMAIL }],
        replyTo: { email, name },
        subject: `Contact Form: ${service || "General enquiry"} - ${name}`,
        textContent: [
          `From: ${name} (${email})`,
          company && `Company: ${company}`,
          service && `Interest: ${service}`,
          `\nMessage:\n${message}`,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (response.ok) return Response.json({ success: true });
  } catch {
    // Never log form fields or return provider details to the browser.
  }
  return invalid(failure, 502);
}
