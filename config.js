/* CareerBridge USA – central site configuration.
   Change branding, contact details and data location here; nothing else in the app hardcodes them. */
window.SITE_CONFIG = {
  name: "CareerBridge USA",
  tagline: "Connecting Talent. Creating Opportunities.",
  message: "A free community initiative connecting professionals with the latest career opportunities across the United States.",
  logo: "assets/logo.svg",          // header/footer mark (SVG recommended)
  favicon: "assets/logo.svg",
  contact: {
    email: "",                        // e.g. "hello@example.org" – leave empty to hide
    note: "Questions, corrections or a job posting that should be removed? Reach out to the community volunteers.",
    links: []                         // e.g. [{ label: "LinkedIn group", url: "https://..." }]
  },
  dataUrl: "data/jobs.json",          // refreshed Sundays and Wednesdays by jobsearch.py (report/export)
  useWebFonts: true,                  // false = system fonts only (no third-party font request)
  pageSize: 30,
  newJobHours: 24                     // "New Jobs Today" = posted within this many hours of the last data refresh
};
