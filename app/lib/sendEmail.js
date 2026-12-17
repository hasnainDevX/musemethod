// Sends a message through EmailJS's REST API straight from the browser, so
// no package or server route is needed. The three IDs come from .env.local
// (see .env.example) and are written into the page at build time, so a
// change needs a restart of `npm run dev` or a redeploy. An EmailJS public
// key is meant to be public; the account's allowed-origins setting is what
// limits who can send with it.
//
// Until all three are set, `emailReady` is false and the forms fall back to
// opening the visitor's email app with everything written out.

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export const emailReady = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

// params become the template's {{variables}}: subject, form, from_name,
// reply_to and message (see .env.example)
export async function sendEmail(params) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: params,
    }),
  });
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`);
}
