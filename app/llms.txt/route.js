import { SITE_URL } from "../lib/site";
import { BUSINESS, OFFERS } from "../lib/business";
import { faqs } from "../lib/faqs";

// /llms.txt: a plain summary of the site for AI assistants (llmstxt.org):
// who Muse Method is, the pages, the prices and how to book. Built from the
// same facts as the pages, so it can't fall out of step with them.

const price = (o) => `${o.about ? "around" : "from"} $${o.price}${o.monthly ? " a month" : ""}`;

export function GET() {
  const text = `# ${BUSINESS.name}

> ${BUSINESS.summary}

${BUSINESS.founder} is the founder and social media strategist. The first step for a new client is a free discovery call, requested through the form on the Inquire page.

## Pages

- [Home](${SITE_URL}/): what Muse Method does, how it works, client words and questions
- [About](${SITE_URL}/about): ${BUSINESS.founder}, the process and philosophy
- [Services](${SITE_URL}/services): every service, what is included and prices
- [Work](${SITE_URL}/work): client work, feeds and shoots
- [Free content plan](${SITE_URL}/plan): a free four-week Instagram plan to make and save
- [Inquire](${SITE_URL}/booking): the form to book a free discovery call

## Services and prices (US dollars)

${OFFERS.map((o) => `- [${o.name}](${SITE_URL}/services#${o.id}), ${price(o)}: ${o.text}`).join("\n")}
- Custom packages and monthly retainers: priced after a discovery call

## Common questions

${faqs.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}

## Contact

- Email: ${BUSINESS.email}
- Phone: ${BUSINESS.phone}
- Instagram: ${BUSINESS.instagram}

## Optional

- [Privacy policy](${SITE_URL}/privacy)
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
