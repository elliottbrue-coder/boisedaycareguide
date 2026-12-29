// Site-wide settings. Edit these, then run: npm run build
export default {
  name: "Boise Daycare Guide",
  url: "https://www.boisedaycareguide.com",
  description:
    "Plain answers to the questions Boise-area parents ask about finding child care: waitlists, costs, home daycare rules, help paying, and where the shortages are. Every fact has a dated source.",
  region: "Boise metro and Treasure Valley, Idaho (Ada and Canyon counties)",
  // The date you last rechecked the facts. Update it every time you recheck sources.
  lastChecked: "2026-12-29",
  firstPublished: "2026-12-29",

  // Contact email shown on the contact and privacy pages. Use a domain address,
  // such as hello@boisedaycareguide.com, not a personal one. Empty hides it.
  contactEmail: "boisedaycareguide@gmail.com",

  // Business phone. Leave both empty to hide every phone link on the site.
  // display: how it reads on the page. tel: digits with country code.
  // Example: phone: { display: "(208) 555-0100", tel: "+12085550100" },
  phone: { display: "(925) 364-4265", tel: "+19253644265" },

  // Tally form ID for the "Find me a spot" form: the letters after tally.so/r/
  // in your form's share link. Empty shows a placeholder instead of the form.
  tallyFormId: "dblxyd",
};
