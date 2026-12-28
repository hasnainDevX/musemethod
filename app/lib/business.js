// The facts about Muse Method that search engines and AI assistants read:
// the structured data (JsonLd.jsx) and llms.txt. Prices are from Amija's
// "Pricing and service guide" and "Content Shoot Service Guide" (Canva,
// Dec 2026). When a price changes, change it here, in ServiceDetails.jsx,
// SocialMediaManagement.jsx and lib/faqs.js.
export const BUSINESS = {
  name: "Muse Method Agency",
  founder: "Amija Wento",
  summary:
    "Social media management, content creation and strategy for beauty, fashion and lifestyle brands, by Amija Wento.",
  email: "musemethod.manager@gmail.com",
  phone: "+1 480 252 5744",
  instagram: "https://www.instagram.com/musemethod.agency/",
};

// price: the starting price in US dollars; monthly where it is a retainer
export const OFFERS = [
  { id: "management", name: "Social Media Management", price: 525, monthly: true, text: "Instagram planned, created and run each month: strategy, content calendar, three posts a week, stories, captions, engagement and a monthly report." },
  { id: "content", name: "Done-For-You Content", price: 225, text: "Carousels and reels created for the brand, captions included, ready to post." },
  { id: "shoots", name: "UGC Videos", price: 125, text: "Short product videos made for a brand's feed and ads." },
  { id: "shoots", name: "UGC Photos", price: 75, text: "Product photos made for a brand's feed and ads." },
  { id: "strategy", name: "Content Strategy", price: 275, text: "Content pillars, platform plan, feed mockup and a 30-day calendar, with a live walk-through call." },
  { id: "strategy", name: "Brand Strategy", price: 350, text: "Brand positioning, audience profiles, voice and tone guide and a 4-week roadmap, with a live walk-through call." },
  { id: "audits", name: "Instagram Audit", price: 75, about: true, text: "A live Loom presentation with strategic recommendations, within 24 to 48 hours of payment." },
  { id: "audits", name: "Consulting Call", price: 55, about: true, text: "Up to 45 minutes to ask anything about an account." },
];
