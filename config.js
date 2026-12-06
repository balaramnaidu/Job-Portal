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
    note: "Questions, corrections or a job posting that should be removed? Open an issue on the project's GitHub page (a free GitHub account is needed).",
    links: [{ label: "Report a problem or request a removal (GitHub Issues)", url: "https://github.com/balaramnaidu/Job-Portal/issues" }]
  },
  dataUrl: "data/jobs.json",          // refreshed Sundays and Wednesdays by jobsearch.py (report/export)
  useWebFonts: true,                  // false = system fonts only (no third-party font request)
  pageSize: 30,
  newJobHours: 24                     // "New" badge = posted within this many hours of now (date-only postings get one extra day)
};
