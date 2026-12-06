/* CareerBridge USA – single-page job discovery app (no framework, no build step, no tracking). */
(function () {
  "use strict";
  const CFG = window.SITE_CONFIG || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("en-US"));

  /* ------------------------------------------------------------------ icons (inline, stroke) */
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    pie: '<path d="M21 12A9 9 0 1 1 12 3v9h9Z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5Z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    box: '<path d="m21 8-9-5-9 5v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    home: '<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/>',
    dollar: '<path d="M12 2v20M17 6.5C17 4.6 14.8 4 12 4S7 5 7 7.5 9.5 10.5 12 11s5 1.4 5 4-2.2 3.5-5 3.5-5-.8-5-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    external: '<path d="M14 4h6v6M20 4 10 14M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  };
  const ico = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

  /* ------------------------------------------------------------------ reference data */
  const STATES = { AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "Washington, D.C.", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming" };
  const CATS = [
    ["Project & Program Management", "clipboard"], ["Full Stack Development", "layers"], ["Software Engineering", "code"], ["Salesforce", "cloud"],
    ["Data Engineering", "database"], ["Data Analytics", "chart"], ["Business Intelligence", "pie"], ["Artificial Intelligence", "sparkles"],
    ["Machine Learning", "cpu"], ["Business Analysis", "target"], ["Oracle & ERP", "box"], ["Cloud & DevOps", "gear"],
    ["Database Administration", "database"], ["Architecture & Consulting", "compass"], ["Product Management", "briefcase"], ["Business & Functional Roles", "users"],
  ];
  const AUTH = {
    h1b_confirmed: { label: "H-1B sponsorship confirmed", short: "H-1B confirmed", cls: "b-h1b", color: "#059669" },
    h1b_transfer: { label: "H-1B transfer accepted", short: "H-1B transfer only", cls: "b-h1b", color: "#10B981" },
    h1b_potential: { label: "Potential H-1B (sponsorship unconfirmed)", short: "Potential H-1B", cls: "b-pot", color: "#0D9488" },
    gc_sponsorship: { label: "Green Card sponsorship", short: "GC sponsorship", cls: "b-gcsp", color: "#D4A853" },
    gc_eligible: { label: "Green Card holders eligible", short: "GC eligible", cls: "b-gc", color: "#2563EB" },
    no_sponsorship: { label: "No sponsorship (GC / U.S. citizens)", short: "No sponsorship", cls: "b-gc", color: "#2563EB" },
    unknown: { label: "Sponsorship not stated", short: "Not stated", cls: "b-unk", color: "#94A3B8" },
    citizens_only: { label: "U.S. citizens only", short: "Citizens only", cls: "b-cit", color: "#B91C1C" },
  };
  const AUTH_FILTERS = ["h1b_confirmed", "h1b_transfer", "h1b_potential", "gc_eligible", "gc_sponsorship", "no_sponsorship", "unknown", "citizens_only"];
  const SKILLS_FIXED = ["Java", "Python", ".NET", "Angular", "React", "Node.js", "SQL", "Oracle", "Salesforce", "Power BI", "Tableau", "Snowflake", "Databricks", "AWS", "Azure", "GCP", "Generative AI", "LLM", "Machine Learning"];
  const LEVELS = ["Entry level", "Junior", "Mid-level", "Senior", "Lead", "Architect", "Manager", "Director", "Executive"];
  const EXP = [["0-2", "0–2 years", 0, 2], ["3-5", "3–5 years", 3, 5], ["6-9", "6–9 years", 6, 9], ["10+", "10+ years", 10, 99], ["nd", "Not specified", null, null]];
  const POSTED = [["1", "Last 24 hours"], ["3", "Last 3 days"], ["7", "Last 7 days"], ["30", "Last 30 days"]];
  const SALARY = [["80000", "$80K+"], ["100000", "$100K+"], ["150000", "$150K+"], ["200000", "$200K+"]];
  const MODES = ["Remote", "Hybrid", "On-site"];

  /* ------------------------------------------------------------------ data */
  let DATA = null, JOBS = [], BY_ID = new Map(), REFRESH = null, REPORTS = [];

  function prep(raw) {
    DATA = raw;
    REPORTS = (raw.meta && raw.meta.reports) || [];
    REFRESH = raw.meta && (raw.meta.last_refresh || raw.meta.generated_at) ? new Date(raw.meta.last_refresh || raw.meta.generated_at) : null;
    JOBS = raw.jobs.map((j) => {
      j.company = j.company || "Unknown company";
      j.title = j.title || "Untitled role";
      j._t = new Date(j.posted).getTime() || 0;
      if (j._t > Date.now() + 86400e3) j._t = 0; // a future posting date isn't trusted: "Date not confirmed"
      j._levels = j.levels && j.levels.length ? j.levels : [j.seniority];
      j._blob = [j.title, j.company, (j.skills || []).join(" "), (j.categories || []).join(" "), j.location].join(" ").toLowerCase();
      j._skills = new Set((j.skills || []).map((s) => s.toLowerCase()));
      if (j.skills && j.skills.some((s) => /llm|generative|rag|langchain/i.test(s))) j._skills.add("generative ai");
      if (/machine learning|\bml\b|pytorch|tensorflow/i.test(j.title + " " + (j.skills || []).join(" "))) j._skills.add("machine learning");
      j._remote = j.mode === "Remote" || /remote/i.test(j.location || "");
      j._co = (j.company || "").toLowerCase();
      BY_ID.set(j.id, j);
      return j;
    });
    JOBS.sort((a, b) => b._t - a._t);
    SKILL_WORDS = new Set(SKILLS_FIXED.concat(...JOBS.map((j) => j.skills || [])).map((s) => s.toLowerCase()));
    COMPANIES = new Set(JOBS.map((j) => j._co));
  }
  let COMPANIES = new Set();
  let Q_CACHE = { q: null, tests: [] };
  const qTests = (q) => {
    if (Q_CACHE.q !== q) Q_CACHE = { q, tests: q.toLowerCase().split(/\s+/).filter(Boolean).map(termTest) };
    return Q_CACHE.tests;
  };
  // Ages are measured from now, not from the data refresh (Sundays and Wednesdays), so labels stay accurate between refreshes.
  // A date-only posting (midnight) gets one extra day, because its hour is unknown.
  const dateOnly = (j) => /T00:00:00/.test(j.posted || "");
  const ageMs = (j) => Date.now() - j._t;
  const isNew = (j) => j._t > 0 && ageMs(j) <= (CFG.newJobHours || 24) * 3600e3 + (dateOnly(j) ? 86400e3 : 0);
  const withinDays = (j, days) => j._t > 0 && ageMs(j) <= days * 86400e3 + (dateOnly(j) ? 86400e3 : 0);
  // Only http(s) links are ever placed in an href.
  const safeUrl = (u) => (/^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "");
  // Search terms: a known skill or a short term (Go, R, C, AI, .NET) must match as a whole word,
  // so "Go" doesn't find "Google" and "Java" doesn't find "JavaScript". Longer words match at the start of a word.
  let SKILL_WORDS = new Set();
  const rxEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function termTest(t) {
    const whole = t.length <= 3 || SKILL_WORDS.has(t) || /[^a-z0-9]/.test(t);
    const start = /^[a-z0-9]/.test(t) ? "(?<![a-z0-9.])" : "";
    const rx = new RegExp(start + rxEsc(t) + (whole ? "(?![a-z0-9+#])" : ""), "i");
    return (blob) => rx.test(blob);
  }
  const authOf = (j) => AUTH[j.auth] || AUTH.unknown;

  /* ------------------------------------------------------------------ query state */
  const LISTS = ["auth", "cat", "skill", "state", "mode", "level", "exp", "type"];
  function parseQuery(qs) {
    const p = new URLSearchParams(qs || "");
    const f = {};
    for (const [k, v] of p.entries()) f[k] = LISTS.includes(k) ? v.split(",").filter(Boolean) : v;
    LISTS.forEach((k) => (f[k] = f[k] || []));
    return f;
  }
  function toQuery(f) {
    const p = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => {
      if (Array.isArray(v)) { if (v.length) p.set(k, v.join(",")); }
      else if (v !== undefined && v !== null && v !== "" && v !== false) p.set(k, v);
    });
    const s = p.toString();
    return s ? "?" + s : "";
  }
  // Employer feeds rarely give ZIP codes, so a ZIP search shows the jobs in that ZIP's state (from its first three digits).
  const ZIP3 = [[5,5,"NY"],[10,27,"MA"],[28,29,"RI"],[30,38,"NH"],[39,49,"ME"],[50,54,"VT"],[55,55,"MA"],[56,59,"VT"],[60,69,"CT"],[70,89,"NJ"],
    [100,149,"NY"],[150,196,"PA"],[197,199,"DE"],[200,205,"DC"],[206,219,"MD"],[220,246,"VA"],[247,268,"WV"],[270,289,"NC"],[290,299,"SC"],
    [300,319,"GA"],[320,349,"FL"],[350,369,"AL"],[370,385,"TN"],[386,397,"MS"],[398,399,"GA"],[400,427,"KY"],[430,459,"OH"],[460,479,"IN"],
    [480,499,"MI"],[500,528,"IA"],[530,549,"WI"],[550,567,"MN"],[569,569,"DC"],[570,577,"SD"],[580,588,"ND"],[590,599,"MT"],[600,629,"IL"],
    [630,658,"MO"],[660,679,"KS"],[680,693,"NE"],[700,714,"LA"],[716,729,"AR"],[730,749,"OK"],[750,799,"TX"],[800,816,"CO"],[820,831,"WY"],
    [832,838,"ID"],[840,847,"UT"],[850,865,"AZ"],[870,884,"NM"],[885,885,"TX"],[889,898,"NV"],[900,961,"CA"],[967,968,"HI"],[970,979,"OR"],
    [980,994,"WA"],[995,999,"AK"]];
  const zipState = (z) => { if (!/^\d{5}$/.test(z || "")) return null; const n = +z.slice(0, 3); const r = ZIP3.find(([a, b]) => n >= a && n <= b); return r ? r[2] : null; };
  function locationParse(text) {
    const out = {};
    const t = (text || "").trim();
    if (!t) return out;
    if (/^remote$/i.test(t)) { out.remote = "1"; return out; }
    if (/^\d{5}$/.test(t)) { out.zip = t; return out; }
    const up = t.toUpperCase();
    if (STATES[up]) { out.state = [up]; return out; }
    const byName = Object.entries(STATES).find(([, n]) => n.toLowerCase() === t.toLowerCase());
    if (byName) { out.state = [byName[0]]; return out; }
    const m = t.match(/^(.+?),\s*([A-Za-z]{2})$/);
    if (m && STATES[m[2].toUpperCase()]) { out.city = m[1]; out.state = [m[2].toUpperCase()]; return out; }
    out.city = t;
    return out;
  }

  function matches(j, f, skip) {
    if (f.q && !qTests(f.q).every((test) => test(j._blob))) return false;
    if (f.company) {
      // A full company name (from a company card or "More from…") matches only that employer;
      // a partial name typed by the user ("amazon") still matches every employer containing it.
      const c = f.company.toLowerCase();
      if (COMPANIES.has(c) ? j._co !== c : !j._co.includes(c)) return false;
    }
    if (skip !== "auth" && f.auth.length && !f.auth.some((a) => j.auth === a || (j.flags || []).includes(a))) return false;
    if (skip !== "cat" && f.cat.length && !f.cat.some((c) => (j.categories || []).includes(c))) return false;
    if (skip !== "skill" && f.skill.length && !f.skill.every((s) => j._skills.has(s.toLowerCase()))) return false;
    if (skip !== "state" && f.state.length && !f.state.some((s) => (j.states || []).includes(s))) return false;
    if (f.city && !(j.cities || []).concat([j.location || ""]).some((c) => c.toLowerCase().includes(f.city.toLowerCase()))) return false;
    if (f.zip && !(j.zips || []).includes(f.zip) && !(j.location || "").includes(f.zip) && !(zipState(f.zip) && (j.states || []).includes(zipState(f.zip)))) return false;
    if (f.remote === "1" && !j._remote) return false;
    if (skip !== "mode" && f.mode.length && !f.mode.includes(j.mode)) return false;
    if (skip !== "level" && f.level.length && !f.level.some((l) => j._levels.includes(l))) return false;
    if (skip !== "exp" && f.exp.length) {
      const ok = f.exp.some((k) => {
        const e = EXP.find((x) => x[0] === k);
        if (!e) return false;
        if (e[2] === null) return j.exp_years == null;
        return j.exp_years != null && j.exp_years >= e[2] && j.exp_years <= e[3];
      });
      if (!ok) return false;
    }
    if (skip !== "type" && f.type.length && !f.type.some((t) => (j.etype || "").toLowerCase().startsWith(t.toLowerCase()))) return false;
    if (f.posted && +f.posted > 0 && !withinDays(j, +f.posted)) return false;
    if (f.salary && !((j.salary_min || 0) >= +f.salary)) return false; // the range must start at the minimum
    if (f.fresh === "1" && !j.fresher) return false;
    if (f.opt === "1" && !/^Accepted/.test(j.opt || "")) return false;
    return true;
  }
  function sortJobs(list, how) {
    const l = list.slice();
    if (how === "salary") l.sort((a, b) => (b.salary_max || 0) - (a.salary_max || 0) || b._t - a._t);
    else if (how === "company") l.sort((a, b) => a.company.localeCompare(b.company) || b._t - a._t);
    else if (how === "sponsor") {
      const rank = { h1b_confirmed: 0, gc_sponsorship: 1, h1b_transfer: 2, h1b_potential: 3, no_sponsorship: 4, unknown: 5, citizens_only: 6 };
      l.sort((a, b) => (rank[a.auth] ?? 9) - (rank[b.auth] ?? 9) || b._t - a._t);
    } else l.sort((a, b) => b._t - a._t);
    return l;
  }
  const countBy = (list, fn) => {
    const m = new Map();
    list.forEach((j) => [].concat(fn(j) || []).forEach((k) => k != null && m.set(k, (m.get(k) || 0) + 1)));
    return m;
  };

  /* ------------------------------------------------------------------ shared rendering */
  function initials(name) {
    const w = (name || "?").replace(/[^A-Za-z0-9 &]/g, " ").split(/\s+/).filter(Boolean);
    return ((w[0] || "?")[0] + (w[1] ? w[1][0] : (w[0] || "")[1] || "")).toUpperCase();
  }
  function hue(name) { let h = 0; for (const c of name || "") h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
  const avatar = (name) => `<span class="avatar" style="background:hsl(${hue(name)} 45% 32%)" aria-hidden="true">${esc(initials(name))}</span>`;
  function authBadges(j) {
    const a = authOf(j);
    let h = `<span class="badge ${a.cls}" title="${esc(j.visa || a.label)}">${ico(j.auth === "citizens_only" ? "info" : "shield", 13)}${esc(a.short)}</span>`;
    if (j.auth !== "h1b_transfer" && (j.flags || []).includes("h1b_transfer")) h += `<span class="badge b-h1b">H-1B transfer</span>`;
    return h;
  }
  function badges(j) {
    let h = authBadges(j);
    if (j._remote) h += `<span class="badge b-remote">${ico("home", 12)}Remote</span>`;
    if (j.fresher) h += `<span class="badge b-fresh">${ico("cap", 12)}${esc(j.level && j.level.startsWith("Intern") ? "Internship" : "Entry level")}</span>`;
    if (isNew(j)) h += `<span class="badge b-new">New</span>`;
    return h;
  }
  const ago = (j) => {
    if (!j._t) return "Date not confirmed";
    // calendar days in the visitor's time zone, counted from today
    const day = (t) => { const x = new Date(t); return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()); };
    const d = Math.round((day(Date.now()) - day(dateOnly(j) ? Date.parse(j.posted.slice(0, 10) + "T12:00:00") : j._t)) / 86400e3);
    return d <= 0 ? "Posted today" : d === 1 ? "Posted 1 day ago" : `Posted ${d} days ago`;
  };
  function jobCard(j, sel) {
    return `<article class="card job${sel ? " sel" : ""}" data-job="${esc(j.id)}" tabindex="0" aria-label="${esc(j.title)} at ${esc(j.company)}">
      <div class="job-top">${avatar(j.company)}<div style="min-width:0;flex:1">
        <h3><a href="#/job/${esc(j.id)}" data-open="${esc(j.id)}">${esc(j.title)}</a></h3>
        <div class="co">${esc(j.company)}</div></div></div>
      <div class="meta"><span>${ico("pin", 14)}${esc(short(j.location, 60))}</span><span>${ico("briefcase", 14)}${esc(j.mode || "Not disclosed")}</span>
        ${j.salary && j.salary !== "Not Disclosed" ? `<span>${ico("dollar", 14)}${esc(short(j.salary, 40))}</span>` : ""}<span>${ico("clock", 14)}${esc(ago(j))}</span></div>
      <div class="badges">${badges(j)}</div>
      ${j.skills && j.skills.length ? `<div class="skills">${j.skills.slice(0, 6).map((s) => `<span class="skill">${esc(s)}</span>`).join("")}</div>` : ""}
    </article>`;
  }
  const short = (s, n) => { s = s || "Not disclosed"; return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  function jobTable(list, selId) {
    return `<div class="table-wrap"><table class="jobs"><thead><tr><th>Job title</th><th>Company</th><th>Location</th><th>Work authorization</th><th>Salary</th><th>Posted</th><th></th></tr></thead><tbody>
      ${list.map((j) => `<tr data-job="${esc(j.id)}" class="${j.id === selId ? "sel" : ""}"><td><b>${esc(j.title)}</b>${j.fresher ? ' <span class="badge b-fresh">Entry</span>' : ""}</td><td>${esc(j.company)}</td>
        <td>${esc(short(j.location, 40))}<div class="muted small">${esc(j.mode || "")}</div></td><td>${authBadges(j)}</td>
        <td>${esc(j.salary && j.salary !== "Not Disclosed" ? short(j.salary, 30) : "—")}</td><td class="muted">${esc(j.posted_label || "")}</td>
        <td><a class="btn btn-sm btn-outline" href="${esc(safeUrl(j.url) || "#/job/" + j.id)}" target="_blank" rel="noopener noreferrer" data-stop>Apply</a></td></tr>`).join("")}
      </tbody></table></div>`;
  }
  function detailHTML(j, closable) {
    const a = authOf(j);
    const row = (k, v) => `<dt>${k}</dt><dd>${v}</dd>`;
    return `${closable ? `<button class="btn btn-ghost btn-sm close-detail" data-close aria-label="Close details">${ico("x", 16)}</button>` : ""}
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">${avatar(j.company)}<div style="min-width:0"><h2>${esc(j.title)}</h2><div class="co"><a href="#/jobs?company=${encodeURIComponent(j.company)}">${esc(j.company)}</a></div></div></div>
      <div class="badges">${badges(j)}</div>
      <div class="actions"><a class="btn btn-primary" href="${esc(safeUrl(j.url) || "#/job/" + j.id)}" target="_blank" rel="noopener noreferrer">Apply on employer site ${ico("external", 16)}</a>
        <a class="btn btn-outline" href="#/jobs?company=${encodeURIComponent(j.company)}">More from ${esc(short(j.company, 24))}</a></div>
      <h3>Work authorization</h3>
      <dl class="kv">${row("Classification", `<span class="badge ${a.cls}">${esc(a.label)}</span>`)}${row("H-1B transfer", esc(j.h1b_transfer || "Not Confirmed"))}
        ${row("Visa sponsorship", esc(j.visa || "Not Confirmed"))}${row("Green Card holders", esc(j.gc_elig || "Not Confirmed"))}${row("Green Card sponsorship", esc(j.gc_sp || "Not Confirmed"))}
        ${j.fresher ? row("OPT / CPT", esc(j.opt || "Not stated")) : ""}</dl>
      <div class="evidence"><b>Evidence:</b> “${esc(j.ev_txt || "No statement in posting")}” ${safeUrl(j.ev_url) ? `<a href="${esc(safeUrl(j.ev_url))}" target="_blank" rel="noopener noreferrer">Source ${ico("external", 12)}</a>` : ""}</div>
      <h3>Job details</h3>
      <dl class="kv">${row("Salary / rate", esc(j.salary || "Not Disclosed"))}${row("Experience", esc(j.exp || "Not Disclosed"))}${row("Seniority", esc(j.seniority || "—"))}
        ${row("Location", esc(j.location || "Not Disclosed"))}${row("Work arrangement", esc(j.mode || "Not Disclosed"))}${row("Employment type", esc(j.etype || "Not Disclosed"))}
        ${row("Posted", esc(j.posted_label || "Not Confirmed"))}${row("Requisition ID", esc(j.req || "Not Disclosed"))}${row("Categories", (j.categories || []).map((c) => `<a href="#/jobs?cat=${encodeURIComponent(c)}">${esc(c)}</a>`).join(", "))}
        ${row("Key skills", esc((j.skills || []).join(", ") || "Not Disclosed"))}${row("Source", esc(j.source || ""))}</dl>
      <p class="muted small">${ico("info", 13)} Details come from the employer's public posting at collection time. Past H-1B filings do not guarantee sponsorship for a role. Always confirm on the employer's page.</p>`;
  }
  function statCard(label, value, icon, color, href) {
    return `<a class="card stat" href="${href || "#/jobs"}" style="color:inherit;text-decoration:none"><div class="i" style="background:${color}1A;color:${color}">${ico(icon, 18)}</div><div class="v">${fmt(value)}</div><div class="l">${esc(label)}</div></a>`;
  }
  const refreshLine = () => REFRESH ? `<div class="refresh"><span class="dot"></span>Data last refreshed ${esc(REFRESH.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }))} · ${fmt(JOBS.length)} active jobs</div>` : "";

  /* ------------------------------------------------------------------ pages */
  const app = $("#app");

  function pageHome() {
    const companies = countBy(JOBS, (j) => j.company);
    const states = countBy(JOBS, (j) => j.states);
    const s = {
      total: JOBS.length, week: JOBS.filter((j) => withinDays(j, 7)).length,
      h1b: JOBS.filter((j) => j.auth === "h1b_confirmed").length, pot: JOBS.filter((j) => j.auth === "h1b_potential").length,
      gc: JOBS.filter((j) => (j.flags || []).includes("gc_eligible")).length, remote: JOBS.filter((j) => j._remote).length,
      cos: companies.size, states: states.size,
    };
    const catCounts = countBy(JOBS, (j) => j.categories);
    const top = [...companies.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
    const quick = [["H-1B Sponsorship", "#/h1b"], ["Remote Jobs", "#/remote"], ["Data Analytics", "#/jobs?cat=Data%20Analytics"], ["AI & Machine Learning", "#/jobs?cat=Artificial%20Intelligence,Machine%20Learning"],
      ["Salesforce", "#/jobs?cat=Salesforce"], ["Project Management", "#/jobs?cat=Project%20%26%20Program%20Management"], ["Oracle", "#/jobs?cat=Oracle%20%26%20ERP"],
      ["Full Stack Development", "#/jobs?cat=Full%20Stack%20Development"], ["Freshers & OPT", "#/freshers"]];
    app.innerHTML = `
      <section class="hero"><div class="container">
        <div class="eyebrow">${ico("award", 14)} ${esc(CFG.tagline || "")}</div>
        <h1>Your Next Career Opportunity <span>Starts Here</span></h1>
        <p class="lead">Discover the latest job opportunities across the United States, including H-1B sponsorship, visa transfers, Green Card eligible positions and remote careers.</p>
        <form class="search-panel" id="hero-search" role="search">
          <div class="field"><label for="h-q">Job title, keyword or skill</label><input id="h-q" placeholder="e.g. Data Engineer, Salesforce, Python"></div>
          <div class="field"><label for="h-co">Company</label><input id="h-co" placeholder="Any company" list="co-list"></div>
          <div class="field"><label for="h-loc">City, state or ZIP</label><input id="h-loc" placeholder="e.g. Dallas, TX or Remote"></div>
          <div class="field"><label for="h-auth">Work authorization</label><select id="h-auth">
            <option value="">Any</option><option value="h1b_confirmed">H-1B sponsorship confirmed</option><option value="h1b_transfer">H-1B transfer accepted</option>
            <option value="h1b_confirmed,h1b_transfer,h1b_potential,gc_sponsorship">H-1B (confirmed, transfer + potential)</option><option value="gc_eligible">Green Card holders eligible</option>
            <option value="gc_sponsorship">Green Card sponsorship</option><option value="no_sponsorship,citizens_only">U.S. citizens / no sponsorship</option></select></div>
          <button class="btn btn-primary" type="submit">${ico("search", 18)} Search Jobs</button>
          <datalist id="co-list">${[...companies.keys()].sort().map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
        </form>
        <div class="quick"><span>Popular:</span>${quick.map(([l, h]) => `<a class="chip" href="${h}">${esc(l)}</a>`).join("")}</div>
      </div></section>
      <div class="container">
        <div class="stats">
          ${statCard("Total Active Jobs", s.total, "briefcase", "#2563EB", "#/jobs")}${statCard("Posted in the Last 7 Days", s.week, "sparkles", "#D4A853", "#/jobs?posted=7")}
          ${statCard("H-1B Sponsorship Jobs", s.h1b, "shield", "#059669", "#/jobs?auth=h1b_confirmed")}${statCard("Potential H-1B Opportunities", s.pot, "trend", "#0D9488", "#/jobs?auth=h1b_potential")}
          ${statCard("Green Card Eligible Jobs", s.gc, "award", "#2563EB", "#/jobs?auth=gc_eligible")}${statCard("Remote Opportunities", s.remote, "home", "#0D9488", "#/remote")}
          ${statCard("Hiring Companies", s.cos, "building", "#14243D", "#/companies")}${statCard("States Covered", s.states, "globe", "#D4A853", "#/insights")}
        </div>
        ${refreshLine()}
      </div>
      <section class="section"><div class="container">
        <div class="section-head"><div><h2>Browse by category</h2><p>Live job counts from the latest data refresh.</p></div><a class="btn btn-outline btn-sm" href="#/categories">All categories ${ico("arrow", 14)}</a></div>
        <div class="grid-cats">${CATS.map(([c, i]) => catCard(c, i, catCounts.get(c) || 0)).join("")}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container">
        <div class="section-head"><div><h2>Latest opportunities</h2><p>Newest postings first, straight from employer career sites.</p></div><a class="btn btn-primary btn-sm" href="#/jobs">View All Jobs ${ico("arrow", 14)}</a></div>
        <div class="grid-latest">${JOBS.slice(0, 8).map((j) => jobCard(j)).join("") || `<div class="card empty">No jobs available yet.</div>`}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container">
        <div class="section-head"><div><h2>Top hiring companies</h2><p>Click a company to see all its open roles.</p></div><a class="btn btn-outline btn-sm" href="#/companies">All companies ${ico("arrow", 14)}</a></div>
        <div class="grid-co">${top.map(([c]) => coCard(c)).join("")}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container">
        <div class="card" style="padding:22px;display:flex;gap:18px;align-items:center;flex-wrap:wrap">
          <div class="cat-ico" style="background:#EDE9FE;color:#6D28D9">${ico("cap", 22)}</div>
          <div style="flex:1;min-width:240px"><h3 style="margin:0">Students, new grads &amp; OPT</h3><p class="muted" style="margin:0">Internships, co-ops and entry-level roles, with what each posting says about OPT/CPT.</p></div>
          <a class="btn btn-outline" href="#/freshers">Explore ${fmt(JOBS.filter((j) => j.fresher).length)} fresher jobs ${ico("arrow", 14)}</a>
        </div></div></section>
      ${REPORTS.length ? `<section class="section" style="padding-top:0"><div class="container">
        <div class="section-head"><div><h2>Latest job reports</h2><p>Printable reports from the ${esc(fmtDay(REPORTS[0].date))} run. Share them with friends.</p></div><a class="btn btn-outline btn-sm" href="#/reports">All reports ${ico("arrow", 14)}</a></div>
        <div class="res-grid">${REPORTS[0].files.map(reportCard).join("")}</div>
      </div></section>` : ""}`;
    $("#hero-search").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = { q: $("#h-q").value.trim(), company: $("#h-co").value.trim(), ...locationParse($("#h-loc").value) };
      const a = $("#h-auth").value;
      if (a) f.auth = a.split(",");
      location.hash = "#/jobs" + toQuery(f);
    });
  }
  const catCard = (c, i, n) => `<a class="card cat-card" href="#/jobs?cat=${encodeURIComponent(c)}"><div class="cat-ico">${ico(i, 22)}</div><div><h3>${esc(c)}</h3><div class="n">${fmt(n)} open ${n === 1 ? "job" : "jobs"}</div></div></a>`;
  let CO_STATS = null;
  function coStats() {
    if (CO_STATS) return CO_STATS;
    CO_STATS = new Map();
    JOBS.forEach((j) => {
      const s = CO_STATS.get(j.company) || { n: 0, auth: {}, remote: 0 };
      s.n++; s.auth[j.auth] = (s.auth[j.auth] || 0) + 1; if (j._remote) s.remote++;
      CO_STATS.set(j.company, s);
    });
    return CO_STATS;
  }
  function coCard(c) {
    const s = coStats().get(c);
    const order = ["h1b_confirmed", "gc_sponsorship", "h1b_transfer", "h1b_potential", "no_sponsorship", "unknown", "citizens_only"];
    const bar = order.map((k) => s.auth[k] ? `<i style="width:${(s.auth[k] / s.n) * 100}%;background:${AUTH[k].color}" title="${esc(AUTH[k].label)}: ${s.auth[k]}"></i>` : "").join("");
    const main = order.find((k) => s.auth[k]);
    return `<a class="card co-card" href="#/jobs?company=${encodeURIComponent(c)}"><div class="co-head">${avatar(c)}<div style="min-width:0"><h3>${esc(c)}</h3><div class="muted small">${fmt(s.n)} open ${s.n === 1 ? "job" : "jobs"}${s.remote ? ` · ${fmt(s.remote)} remote` : ""}</div></div></div>
      <div class="mini-bar" aria-hidden="true">${bar}</div><div class="badges" style="margin-top:0">${main ? `<span class="badge ${AUTH[main].cls}">${esc(AUTH[main].short)}${s.auth[main] < s.n ? " +" : ""}</span>` : ""}</div></a>`;
  }

  /* ---------- job search page */
  let VIEW = { list: [], shown: 0, f: null, sel: null };
  const PRESETS = {
    h1b: { title: "H-1B Jobs", sub: "Jobs where the posting confirms visa sponsorship or H-1B transfer, Green Card sponsorship, and potential H-1B roles at employers with a filing history.", f: { auth: ["h1b_confirmed", "gc_sponsorship", "h1b_transfer", "h1b_potential"], sort: "sponsor" } },
    greencard: { title: "Green Card Jobs", sub: "Roles that don't sponsor visas, so employers are hiring Green Card holders and U.S. citizens. Green Card holders can also apply to any sponsorship role (see All Jobs).", f: { auth: ["no_sponsorship", "unknown"] } },
    remote: { title: "Remote Jobs", sub: "Remote roles open to candidates across the United States.", f: { mode: ["Remote"] } },
    freshers: { title: "Freshers, OPT & Internships", sub: "Internships, co-ops, new-grad and entry-level roles, plus what each posting says about OPT/CPT.", f: { fresh: "1" } },
  };
  function pageJobs(qs, preset) {
    const base = preset ? PRESETS[preset].f : {};
    const f = parseQuery(qs);
    Object.entries(base).forEach(([k, v]) => { if (!(Array.isArray(f[k]) ? f[k].length : f[k])) f[k] = Array.isArray(v) ? v.slice() : v; });
    VIEW.f = f; VIEW.preset = preset; VIEW.sel = null;
    const title = preset ? PRESETS[preset].title : f.company ? f.company : "All Jobs";
    const sub = preset ? PRESETS[preset].sub : "";
    const view = f.view === "table" ? "table" : "cards";
    app.innerHTML = `
      ${preset ? `<div class="page-hero"><div class="container"><h1>${esc(title)}</h1><p>${esc(sub)}</p></div></div>` : ""}
      <div class="container"><div class="search-layout" id="layout">
        <aside class="filters card" id="filters" aria-label="Filters" style="padding:14px 16px">${filtersHTML(f)}</aside>
        <section aria-live="polite">
          <div class="results-head">
            <button class="btn btn-outline btn-sm filter-btn" id="open-filters">${ico("filter", 15)} Filters</button>
            <h1>${preset ? "Results" : esc(title)}</h1><span class="count" id="count"></span>
            <div class="tools">
              <label class="sr-only" for="sort">Sort</label>
              <select id="sort"><option value="newest">Newest first</option><option value="sponsor">Sponsorship first</option><option value="salary">Highest salary</option><option value="company">Company A–Z</option></select>
              <div class="seg" role="group" aria-label="View"><button data-view="cards" class="${view === "cards" ? "on" : ""}" aria-label="Card view">${ico("grid", 16)}</button><button data-view="table" class="${view === "table" ? "on" : ""}" aria-label="Table view">${ico("list", 16)}</button></div>
            </div>
          </div>
          <div class="active-filters" id="active"></div>
          <div id="results"></div>
          <div class="load-more" id="more"></div>
        </section>
        <aside class="card detail" id="detail" aria-label="Job details"></aside>
      </div></div>`;
    $("#sort").value = f.sort || "newest";
    runSearch();
  }
  function optRow(name, value, label, checked, count, type = "checkbox") {
    return `<label class="opt"><input type="${type}" name="${name}" value="${esc(value)}" ${checked ? "checked" : ""}><span>${esc(label)}</span>${count != null ? `<span class="c">${fmt(count)}</span>` : ""}</label>`;
  }
  function filtersHTML(f) {
    const pool = (skip) => JOBS.filter((j) => matches(j, f, skip));
    const cAuth = countBy(pool("auth"), (j) => [...new Set([j.auth].concat(j.flags || []))]);
    const cCat = countBy(pool("cat"), (j) => j.categories);
    const cSkill = countBy(pool("skill"), (j) => [...j._skills]);
    const cState = countBy(pool("state"), (j) => j.states);
    const cMode = countBy(pool("mode"), (j) => j.mode);
    const cLevel = countBy(pool("level"), (j) => j._levels);
    const cExp = countBy(pool("exp"), (j) => { const y = j.exp_years; return y == null ? "nd" : y <= 2 ? "0-2" : y <= 5 ? "3-5" : y <= 9 ? "6-9" : "10+"; });
    const cType = countBy(pool("type"), (j) => (j.etype || "Not Disclosed").split(" ")[0]);
    const dynSkills = [...countBy(JOBS, (j) => j.skills).entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s).filter((s) => !SKILLS_FIXED.some((x) => x.toLowerCase() === s.toLowerCase())).slice(0, 25);
    const group = (id, title, body, open = true) => `<div class="fgroup${open ? "" : " closed"}" data-g="${id}"><button type="button" class="fh" aria-expanded="${open}">${esc(title)}<span aria-hidden="true">${open ? "−" : "+"}</span></button><div class="fb">${body}</div></div>`;
    const list = (name, items, sel, counts, limit) => {
      const row = ([v, l]) => optRow(name, v, l, sel.includes(v), counts ? counts.get(v) || 0 : null);
      if (!limit || items.length <= limit) return items.map(row).join("");
      // a ticked option past the limit stays visible, so a choice never disappears from view
      const shown = items.filter((it, i) => i < limit || sel.includes(it[0])), rest = items.filter((it, i) => i >= limit && !sel.includes(it[0]));
      return shown.map(row).join("") + (rest.length ? `<div class="more-wrap" hidden>${rest.map(row).join("")}</div><button type="button" class="more" data-more>Show ${rest.length} more</button>` : "");
    };
    const stateOpts = Object.entries(STATES).sort((a, b) => a[1].localeCompare(b[1]));
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px"><b>Filters</b><span><button type="button" class="btn btn-ghost btn-sm" id="clear-f">Clear all</button><button type="button" class="btn btn-ghost btn-sm filter-btn" id="close-filters" aria-label="Close filters">${ico("x", 16)}</button></span></div>
      ${group("kw", "Keyword & company", `<input type="text" name="q" value="${esc(f.q || "")}" placeholder="Title, skill, keyword"><input type="text" name="company" value="${esc(f.company || "")}" placeholder="Company" style="margin-top:6px">`)}
      ${group("auth", "Work authorization", list("auth", AUTH_FILTERS.map((k) => [k, AUTH[k].label]), f.auth, cAuth))}
      ${group("cat", "Job category", list("cat", CATS.map(([c]) => [c, c]), f.cat, cCat, 8))}
      ${group("skill", "Technical skills", list("skill", SKILLS_FIXED.concat(dynSkills).map((s) => [s, s]), f.skill, lowerCount(cSkill), 10))}
      ${group("loc", "Location", `<select name="state" aria-label="State"><option value="">All states &amp; D.C.</option>${stateOpts.map(([c, n]) => `<option value="${c}" ${f.state.includes(c) ? "selected" : ""}>${esc(n)} (${fmt(cState.get(c) || 0)})</option>`).join("")}</select>
          <input type="text" name="city" value="${esc(f.city || "")}" placeholder="City" style="margin-top:6px"><input type="text" name="zip" value="${esc(f.zip || "")}" placeholder="ZIP code" inputmode="numeric" style="margin-top:6px">
          ${optRow("remote", "1", "Remote (nationwide)", f.remote === "1")}`)}
      ${group("mode", "Work arrangement", list("mode", MODES.map((m) => [m, m]), f.mode, cMode))}
      ${group("level", "Experience level", list("level", LEVELS.map((l) => [l, l]), f.level, cLevel))}
      ${group("exp", "Experience required", list("exp", EXP.map((e) => [e[0], e[1]]), f.exp, cExp))}
      ${group("fresh", "Freshers & students", optRow("fresh", "1", "Internships & entry level only", f.fresh === "1") + optRow("opt", "1", "OPT / CPT accepted (stated)", f.opt === "1"))}
      ${group("type", "Employment type", list("type", [["Full-time", "Full-time"], ["Contract", "Contract (W-2)"], ["Contract-to-hire", "Contract-to-hire"], ["Part-time", "Part-time"], ["Not", "Not disclosed"]], f.type, cType), false)}
      ${group("posted", "Date posted", `<label class="opt"><input type="radio" name="posted" value="" ${!f.posted ? "checked" : ""}><span>Any time</span></label>` + POSTED.map(([v, l]) => optRow("posted", v, l, f.posted === v, null, "radio")).join(""), false)}
      ${group("salary", "Minimum salary", `<label class="opt"><input type="radio" name="salary" value="" ${!f.salary ? "checked" : ""}><span>Any (incl. not disclosed)</span></label>` + SALARY.map(([v, l]) => optRow("salary", v, l, f.salary === v, null, "radio")).join(""), false)}`;
  }
  function lowerCount(m) { const o = new Map(); m.forEach((v, k) => o.set(k, v)); return { get: (k) => o.get(k.toLowerCase()) || 0 }; }

  function readFilters() {
    const el = $("#filters");
    const f = { sort: $("#sort").value, view: VIEW.f.view };
    const val = (n) => { const i = $(`[name="${n}"]`, el); return i ? i.value.trim() : ""; };
    ["q", "company", "city", "zip"].forEach((n) => (f[n] = val(n)));
    ["auth", "cat", "skill", "mode", "level", "exp", "type"].forEach((n) => (f[n] = $$(`input[name="${n}"]:checked`, el).map((i) => i.value)));
    f.state = val("state") ? [val("state")] : [];
    ["remote", "fresh", "opt"].forEach((n) => (f[n] = $(`input[name="${n}"]`, el).checked ? "1" : ""));
    ["posted", "salary"].forEach((n) => { const c = $(`input[name="${n}"]:checked`, el); f[n] = c ? c.value : ""; });
    if (f.sort === "newest") f.sort = "";
    return f;
  }
  function commitFilters(f, push) {
    // On a preset page (H-1B, Green Card, Remote, Freshers), removing the preset's own filter leaves the
    // preset: the same filters continue on All Jobs, so the heading never sits above unrelated results.
    if (VIEW.preset && Object.entries(PRESETS[VIEW.preset].f).some(([k, v]) => k !== "sort" && (Array.isArray(v) ? !(f[k] || []).length : !f[k]))) {
      VIEW.preset = null;
      location.hash = "#/jobs" + toQuery(f);
      return;
    }
    const route = VIEW.preset ? "#/" + VIEW.preset : "#/jobs";
    // Ticks, chips, sort and view each add a history step, so Back undoes them one at a time; typing replaces the step.
    const url = route + toQuery(f);
    if (url !== location.hash) { push ? history.pushState(null, "", url) : history.replaceState(null, "", url); }
    ROUTED = location.hash;
    VIEW.f = { ...parseQuery(toQuery(f).slice(1)) };
    const open = $$(".fgroup", $("#filters")).filter((g) => !g.classList.contains("closed")).map((g) => g.dataset.g);
    const scroll = $("#filters").scrollTop;
    $("#filters").innerHTML = filtersHTML(VIEW.f);
    $$(".fgroup", $("#filters")).forEach((g) => g.classList.toggle("closed", !open.includes(g.dataset.g)));
    $("#filters").scrollTop = scroll;
    runSearch();
  }
  function runSearch() {
    const f = VIEW.f;
    VIEW.list = sortJobs(JOBS.filter((j) => matches(j, f)), f.sort);
    VIEW.shown = 0;
    $("#count").textContent = `${fmt(VIEW.list.length)} ${VIEW.list.length === 1 ? "job" : "jobs"}`;
    renderActive(f);
    $("#results").innerHTML = "";
    const keep = VIEW.sel && VIEW.list.some((j) => j.id === VIEW.sel);
    VIEW.sel = keep ? VIEW.sel : (VIEW.list[0] && VIEW.list[0].id);
    showMore();
    renderDetail();
  }
  function showMore() {
    const n = CFG.pageSize || 30;
    const next = VIEW.list.slice(VIEW.shown, VIEW.shown + n);
    VIEW.shown += next.length;
    const r = $("#results");
    if (!VIEW.list.length) {
      r.innerHTML = `<div class="card empty">${ico("search", 28)}<p style="margin-top:10px"><b>No jobs match these filters.</b></p><p>Try removing a filter or searching a broader keyword.</p><button class="btn btn-outline btn-sm" id="clear-2">Clear all filters</button></div>`;
    } else if (VIEW.f.view === "table") {
      r.innerHTML = jobTable(VIEW.list.slice(0, VIEW.shown), VIEW.sel);
    } else {
      let list = $(".job-list", r);
      if (!list) { r.innerHTML = '<div class="job-list"></div>'; list = $(".job-list", r); }
      list.insertAdjacentHTML("beforeend", next.map((j) => jobCard(j, j.id === VIEW.sel)).join(""));
    }
    $("#more").innerHTML = VIEW.shown < VIEW.list.length ? `<button class="btn btn-outline" id="more-btn">Show more jobs (${fmt(VIEW.list.length - VIEW.shown)} more)</button>` : "";
  }
  function renderActive(f) {
    const chips = [];
    const add = (k, v, label) => chips.push(`<button class="chip" data-rm="${esc(k)}" data-v="${esc(v)}">${esc(label)} ${ico("x", 12)}</button>`);
    if (f.q) add("q", "", `“${f.q}”`);
    if (f.company) add("company", "", f.company);
    f.auth.forEach((a) => add("auth", a, (AUTH[a] || {}).short || a));
    f.cat.forEach((c) => add("cat", c, c)); f.skill.forEach((s) => add("skill", s, s));
    f.state.forEach((s) => add("state", s, STATES[s] || s));
    if (f.city) add("city", "", f.city); if (f.zip) add("zip", "", "ZIP " + f.zip + (zipState(f.zip) ? ` (jobs in ${STATES[zipState(f.zip)] || zipState(f.zip)})` : "")); if (f.remote === "1") add("remote", "", "Remote");
    f.mode.forEach((m) => add("mode", m, m)); f.level.forEach((l) => add("level", l, l)); f.exp.forEach((e) => add("exp", e, (EXP.find((x) => x[0] === e) || [])[1] || e));
    f.type.forEach((t) => add("type", t, t));
    if (f.posted) add("posted", "", (POSTED.find((p) => p[0] === f.posted) || [])[1]);
    if (f.salary) add("salary", "", (SALARY.find((p) => p[0] === f.salary) || [])[1]);
    if (f.fresh === "1") add("fresh", "", "Freshers"); if (f.opt === "1") add("opt", "", "OPT accepted");
    $("#active").innerHTML = chips.join("");
  }
  const wide = () => window.matchMedia("(min-width: 1241px)").matches;
  function renderDetail() {
    const d = $("#detail");
    if (!d) return;
    const j = VIEW.f.view !== "table" && VIEW.sel && BY_ID.get(VIEW.sel);
    $("#layout").classList.toggle("no-detail", !j);
    d.innerHTML = j ? detailHTML(j, false) : "";
    d.scrollTop = 0;
  }
  function selectJob(id) {
    if (!wide() || VIEW.f.view === "table") { location.hash = "#/job/" + id; return; }
    VIEW.sel = id;
    $$("[data-job]", $("#results")).forEach((el) => el.classList.toggle("sel", el.dataset.job === id));
    renderDetail();
  }

  /* ---------- other pages */
  function pageJob(id) {
    const j = BY_ID.get(id);
    app.innerHTML = `<div class="container"><div class="detail-page">
      <button class="btn btn-ghost btn-sm" onclick="window.__cbNav > 1 ? history.back() : (location.hash = '#/jobs')">${ico("back", 16)} Back to results</button>
      <div class="card" style="padding:24px;margin-top:10px">${j ? detailHTML(j, false) : `<div class="empty"><h2>Job not found</h2><p>This posting may have been removed in the latest refresh.</p><a class="btn btn-primary" href="#/jobs">Browse all jobs</a></div>`}</div>
      ${j ? `<h3 style="margin-top:28px">Similar jobs</h3><div class="job-list">${JOBS.filter((x) => x.id !== j.id && (x.categories || []).some((c) => (j.categories || []).includes(c))).slice(0, 5).map((x) => jobCard(x)).join("")}</div>` : ""}
    </div></div>`;
  }
  function pageCategories() {
    const counts = countBy(JOBS, (j) => j.categories);
    const fresh = JOBS.filter((j) => j.fresher).length;
    app.innerHTML = `<div class="page-hero"><div class="container"><h1>Job Categories</h1><p>Browse open roles by technology and business area. Counts update with every data refresh.</p></div></div>
      <section class="section"><div class="container"><div class="grid-cats">${CATS.map(([c, i]) => catCard(c, i, counts.get(c) || 0)).join("")}
      <a class="card cat-card" href="#/freshers"><div class="cat-ico" style="background:#EDE9FE;color:#6D28D9">${ico("cap", 22)}</div><div><h3>Freshers, OPT &amp; Internships</h3><div class="n">${fmt(fresh)} open jobs</div></div></a></div></div></section>`;
  }
  function pageCompanies(qs) {
    const q = new URLSearchParams(qs).get("q") || "";
    const all = [...coStats().entries()].sort((a, b) => b[1].n - a[1].n);
    const draw = (term) => {
      const list = all.filter(([c]) => c.toLowerCase().includes(term.toLowerCase()));
      $("#co-grid").innerHTML = list.map(([c]) => coCard(c)).join("") || `<div class="card empty">No companies match “${esc(term)}”.</div>`;
      $("#co-count").textContent = `${fmt(list.length)} companies`;
    };
    app.innerHTML = `<div class="page-hero"><div class="container"><h1>Companies</h1><p>Every employer with open roles in the latest data, with how their postings handle sponsorship.</p></div></div>
      <section class="section"><div class="container">
        <div class="section-head"><div class="field" style="min-width:min(420px,100%)"><label for="co-q">Find a company</label><input id="co-q" value="${esc(q)}" placeholder="e.g. Capital One"></div><span class="muted" id="co-count"></span></div>
        <div class="chips" style="margin-bottom:16px">${["h1b_confirmed", "gc_sponsorship", "h1b_transfer", "h1b_potential", "no_sponsorship", "unknown", "citizens_only"].map((k) => `<span class="badge ${AUTH[k].cls}"><i style="width:8px;height:8px;border-radius:2px;background:${AUTH[k].color};display:inline-block"></i>${esc(AUTH[k].label)}</span>`).join("")}</div>
        <div class="grid-co" id="co-grid"></div></div></section>`;
    $("#co-q").addEventListener("input", (e) => draw(e.target.value));
    draw(q);
  }
  function barList(entries, total, hrefFn, color) {
    const max = Math.max(1, ...entries.map((e) => e[1]));
    return `<div class="bars">${entries.map(([k, v, label]) => `<div class="bar"><a href="${hrefFn ? hrefFn(k) : "#/jobs"}" title="${esc(label || k)}">${esc(label || k)}</a><div class="track"><div class="fill" style="width:${(v / max) * 100}%;background:${(typeof color === "function" ? color(k) : color) || "var(--blue)"}"></div></div><span class="num">${fmt(v)}</span></div>`).join("")}</div>`;
  }
  function median(a) { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function pageInsights() {
    const top = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
    const byAuth = countBy(JOBS, (j) => j.auth);
    const sal = new Map();
    JOBS.forEach((j) => { if (j.salary_max && j.salary_max > 20000) (j.categories || []).slice(0, 1).forEach((c) => { if (!sal.has(c)) sal.set(c, []); sal.get(c).push((j.salary_min + j.salary_max) / 2); }); });
    const salRows = [...sal.entries()].filter(([, v]) => v.length >= 3).map(([c, v]) => [c, Math.round(median(v)), c]).sort((a, b) => b[1] - a[1]);
    const days = new Map();
    JOBS.forEach((j) => { if (j._t) { const d = new Date(j._t).toISOString().slice(0, 10); days.set(d, (days.get(d) || 0) + 1); } });
    const dayRows = [...days.entries()].sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 14).reverse().map(([d, v]) => [d, v, new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })]);
    const disclosed = JOBS.filter((j) => j.salary_max).length;
    const card = (t, sub, body) => `<div class="card ins"><h3>${t}</h3><p class="muted small" style="margin:0">${sub}</p>${body}</div>`;
    app.innerHTML = `<div class="page-hero"><div class="container"><h1>Job Market Insights</h1><p>Calculated from the ${fmt(JOBS.length)} active jobs in the latest refresh. Click any bar to see those jobs.</p></div></div>
      <section class="section"><div class="container">${refreshLine()}<div class="ins-grid" style="margin-top:16px">
        ${card("Work authorization", "How postings handle visa sponsorship.", barList(["h1b_confirmed", "gc_sponsorship", "h1b_transfer", "h1b_potential", "no_sponsorship", "unknown", "citizens_only"].map((k) => [k, byAuth.get(k) || 0, AUTH[k].label]), JOBS.length, (k) => "#/jobs?auth=" + k, (k) => AUTH[k].color))}
        ${card("Jobs by category", "A job can belong to more than one category.", barList(top(countBy(JOBS, (j) => j.categories), 16), JOBS.length, (k) => "#/jobs?cat=" + encodeURIComponent(k)))}
        ${card("Top states", "Remote roles are counted separately.", barList(top(countBy(JOBS, (j) => j.states), 15).map(([k, v]) => [k, v, STATES[k] || k]), JOBS.length, (k) => "#/jobs?state=" + k, "#0D9488"))}
        ${card("Most requested skills", "Extracted from job descriptions.", barList(top(countBy(JOBS, (j) => j.skills), 15), JOBS.length, (k) => "#/jobs?skill=" + encodeURIComponent(k), "#6366F1"))}
        ${card("Top hiring companies", "Open roles in the latest data.", barList(top(countBy(JOBS, (j) => j.company), 15), JOBS.length, (k) => "#/jobs?company=" + encodeURIComponent(k), "#2563EB"))}
        ${card("Work arrangement", "Remote, hybrid and on-site share.", barList(top(countBy(JOBS, (j) => j.mode || "Not Disclosed"), 5), JOBS.length, (k) => MODES.includes(k) ? "#/jobs?mode=" + k : "#/jobs", "#0D9488"))}
        ${card("Seniority", "Derived from job titles.", barList(LEVELS.map((l) => [l, countBy(JOBS, (j) => j._levels).get(l) || 0]), JOBS.length, (k) => "#/jobs?level=" + encodeURIComponent(k), "#D4A853"))}
        ${card("Median posted salary by category", `Annualized midpoint, only where pay was disclosed (${fmt(disclosed)} jobs; hourly × 2,080).`, salRows.length ? barList(salRows.map(([c, v]) => [c, v, c]), 0, (k) => "#/jobs?cat=" + encodeURIComponent(k), "#059669").replace(/<span class="num">([\d,]+)<\/span>/g, (m, n) => `<span class="num">$${Math.round(+n.replace(/,/g, "") / 1000)}K</span>`) : '<p class="muted">Not enough disclosed salaries yet.</p>')}
        ${card("New postings by day", "Posting dates from employer career sites.", barList(dayRows, 0, () => "#/jobs?sort=", "#2563EB"))}
      </div></div></section>`;
  }
  function pageResources() {
    const R = [
      ["H-1B Employer Data Hub (USCIS)", "Official petition approvals and denials by employer.", "https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub"],
      ["LCA & PERM disclosure data (U.S. DOL)", "Official labor condition applications and PERM records.", "https://www.dol.gov/agencies/eta/foreign-labor/performance"],
      ["H-1B specialty occupations (USCIS)", "Eligibility, cap rules, and changing employers (portability).", "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations"],
      ["Green Card through employment (USCIS)", "EB-1, EB-2 and EB-3 employment-based categories.", "https://www.uscis.gov/green-card/green-card-eligibility/green-card-for-employment-based-immigrants"],
      ["Visa Bulletin (U.S. Department of State)", "Monthly priority date cutoffs for Green Card categories.", "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html"],
      ["OPT for F-1 students (USCIS)", "Optional Practical Training rules and application.", "https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students"],
      ["STEM OPT Hub (DHS)", "24-month STEM OPT extension guidance.", "https://studyinthestates.dhs.gov/stem-opt-hub"],
      ["USCIS case status", "Check the status of a USCIS case online.", "https://egov.uscis.gov/"],
      ["E-Verify", "How employers confirm employment eligibility.", "https://www.e-verify.gov/"],
      ["H-1B salary search (h1bdata.info)", "Community search of DOL LCA records by employer, title and city.", "https://h1bdata.info/"],
      ["Avoid job scams (FTC)", "Warning signs of fake job offers. Never pay to get a job.", "https://consumer.ftc.gov/articles/job-scams"],
    ];
    app.innerHTML = `<div class="page-hero"><div class="container"><h1>Resources</h1><p>Official government sources and trusted references for work authorization and job searching.</p></div></div>
      <section class="section"><div class="container">
        ${REPORTS.length ? `<div class="section-head"><div><h2>Job reports</h2><p>Latest: ${esc(fmtDay(REPORTS[0].date))}</p></div><a class="btn btn-outline btn-sm" href="#/reports">All reports ${ico("arrow", 14)}</a></div>
        <div class="res-grid" style="margin-bottom:34px">${REPORTS[0].files.map(reportCard).join("")}</div><h2>Official sources</h2>` : ""}
        <div class="res-grid">${R.map(([t, d, u]) => `<a class="card res" href="${u}" target="_blank" rel="noopener noreferrer" style="color:inherit"><h3>${esc(t)} ${ico("external", 13)}</h3><p class="muted small" style="margin:0">${esc(d)}</p></a>`).join("")}</div>
        <div class="prose" style="margin-top:34px">
          <h2>How to read the sponsorship labels</h2>
          <p><span class="badge b-h1b">H-1B confirmed</span> The posting itself says the employer sponsors visas or accepts H-1B transfers. The quote is shown in each job's Evidence section.</p>
          <p><span class="badge b-h1b">H-1B transfer only</span> The posting accepts H-1B transfers but says the employer won't file new H-1B petitions.</p>
          <p><span class="badge b-pot">Potential H-1B</span> The employer filed H-1B labor condition applications last fiscal year, but this posting doesn't say. <b>Ask the recruiter before applying.</b></p>
          <p><span class="badge b-gcsp">GC sponsorship</span> The posting mentions Green Card (PERM) sponsorship.</p>
          <p><span class="badge b-gc">No sponsorship</span> Open to Green Card holders and U.S. citizens. The employer won't sponsor a visa.</p>
          <p><span class="badge b-unk">Not stated</span> No sponsorship statement and no H-1B filing history found.</p>
          <p><span class="badge b-cit">Citizens only</span> Requires U.S. citizenship or a security clearance.</p>
          <h2>Tips for H-1B transfers</h2>
          <ul><li>Ask early whether the role can file an H-1B transfer (change of employer) petition, and who pays the fees.</li><li>Keep copies of your I-797 approval notices and recent pay stubs.</li><li>Check that the role's wage level and job duties fit your current H-1B classification.</li><li>This site is not legal advice. Talk to an immigration attorney about your situation.</li></ul>
        </div></div></section>`;
  }
  function pageAbout() {
    const c = CFG.contact || {};
    const m = (DATA && DATA.meta) || {};
    app.innerHTML = `<div class="page-hero"><div class="container"><h1>About ${esc(CFG.name)}</h1><p>${esc(CFG.message)}</p></div></div>
      <section class="section"><div class="container prose">
        <h2>Our mission</h2><p>${esc(CFG.name)} is a free, volunteer-run community project. It helps H-1B visa holders, Green Card holders, U.S. citizens and students find newly posted technology and business jobs. Each job shows clearly where its work authorization information comes from. There are no ads, no sign-ups and no paid features.</p>
        <h2>Where the jobs come from</h2>
        <ul>${(m.sources || ["Employer career sites", "Verified web-search finds"]).map((s) => `<li>${esc(s)}</li>`).join("")}<li>Sponsorship history: ${esc(m.sponsor_data || "U.S. Department of Labor LCA disclosure data")}</li></ul>
        <p>Jobs are collected automatically from employers' own public job feeds. Posting dates come from the employer's system. Duplicates are removed, and application links are checked when collected. Each job links straight to the employer's original application page. ${m.max_age_days ? `Jobs stay listed for up to ${m.max_age_days} days after posting.` : ""}</p>
        <h2>Privacy</h2><p>No accounts, cookies, analytics or tracking. Your light/dark mode choice is the only thing stored, in your own browser. Searches stay in your browser and are never sent to a server.</p>
        <h2>Important disclaimer</h2><p>Job details and sponsorship labels are summarized from public postings and government data, and may be wrong or out of date. Past H-1B filings do not guarantee sponsorship. Always confirm details with the employer, and never pay anyone to get a job. Nothing on this site is legal or immigration advice.</p>
        <h2>Contact</h2><p>${esc(c.note || "")}</p>${c.email ? `<p><a class="btn btn-outline" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>` : ""}${(c.links || []).filter((l) => safeUrl(l.url)).map((l) => `<p><a class="btn btn-outline" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></p>`).join("")}
      </div></section>`;
  }
  const fmtDay = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const REPORT_ICON = ["award", "shield", "cap"];
  function reportCard(r, i) {
    return `<a class="card res" href="${esc(r.file)}" target="_blank" rel="noopener" style="color:inherit">
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:6px"><div class="cat-ico">${ico(REPORT_ICON[i] || "clipboard", 20)}</div>
      <div><h3 style="margin:0">${esc(r.title)} ${ico("external", 13)}</h3><div class="n" style="font-weight:600;color:var(--blue)">${fmt(r.jobs)} jobs</div></div></div>
      <p class="muted small" style="margin:0">${esc(r.audience)}</p></a>`;
  }
  function pageReports() {
    app.innerHTML = `<div class="page-hero"><div class="container"><h1>Job Reports</h1><p>Every Sunday and Wednesday the search builds three printable reports. Each opens in a new tab, and you can save or print it.</p></div></div>
      <section class="section"><div class="container">
      ${REPORTS.length ? REPORTS.map((w, k) => `<div class="section-head" style="${k ? "margin-top:30px" : ""}"><div><h2>${esc(fmtDay(w.date))}</h2><p>${fmt(w.files.reduce((s, f) => s + f.jobs, 0))} jobs across ${w.files.length} reports${k === 0 ? " · latest" : ""}</p></div></div>
        <div class="res-grid">${w.files.map(reportCard).join("")}</div>`).join("") : `<div class="card empty">No reports have been published yet.</div>`}
      <p class="muted small" style="margin-top:24px">${ico("info", 13)} A report lists the new jobs collected on that run. The job search pages on this site also include the last ${esc((DATA.meta || {}).max_age_days || 30)} days, so jobs stay searchable after their week's report.</p>
      </div></section>`;
  }
  function pageNoData() {
    app.innerHTML = `<div class="container"><div class="card empty" style="margin:40px auto;max-width:640px">${ico("info", 30)}<h2 style="margin-top:12px">Job data isn't available yet</h2>
      <p>The site couldn't load <code>${esc(CFG.dataUrl || "data/jobs.json")}</code>. Run <code>python jobsearch/jobsearch.py export</code> to generate it, then reload.</p></div></div>`;
  }

  /* ------------------------------------------------------------------ router */
  let ROUTED = null;
  function route() {
    ROUTED = location.hash;
    const h = location.hash || "#/";
    const [path, qs] = h.slice(1).split("?");
    const parts = path.split("/").filter(Boolean);
    const page = parts[0] || "home";
    $$("#main-nav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === (page === "job" || page === "freshers" ? "jobs" : page === "reports" ? "resources" : page)));
    $("#main-nav").classList.remove("open");
    // pages visited inside the site; "Back to results" only goes back when there is a page of ours to return to
    window.__cbNav = (window.__cbNav || 0) + 1;
    const label = { jobs: "All Jobs", h1b: "H-1B Jobs", greencard: "Green Card Jobs", remote: "Remote Jobs", freshers: "Freshers & OPT", categories: "Job Categories", companies: "Companies", insights: "Job Market Insights", resources: "Resources", reports: "Job Reports", about: "About Us", job: "Job details" }[page];
    const job = page === "job" && DATA ? BY_ID.get(parts[1]) : null;
    document.title = job ? `${job.title} at ${job.company} – ${CFG.name}` : label ? `${CFG.name} – ${label}` : CFG.name;
    if (!DATA) return pageNoData();
    if (page === "home") pageHome();
    else if (page === "jobs") pageJobs(qs);
    else if (PRESETS[page]) pageJobs(qs, page);
    else if (page === "job") pageJob(parts[1]);
    else if (page === "categories") pageCategories();
    else if (page === "companies") pageCompanies(qs);
    else if (page === "insights") pageInsights();
    else if (page === "resources") pageResources();
    else if (page === "reports") pageReports();
    else if (page === "about") pageAbout();
    else pageHome();
    if (!/^(jobs|h1b|greencard|remote|freshers)$/.test(page) || !VIEW.keepScroll) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ events */
  function bind() {
    document.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-stop]")) return;
      const fh = t.closest(".fh");
      if (fh) { const g = fh.parentElement; g.classList.toggle("closed"); fh.setAttribute("aria-expanded", !g.classList.contains("closed")); fh.lastChild.textContent = g.classList.contains("closed") ? "+" : "−"; return; }
      if (t.closest("[data-more]")) { const b = t.closest("[data-more]"); b.previousElementSibling.hidden = false; b.remove(); return; }
      if (t.closest("#more-btn")) { showMore(); return; }
      if (t.closest("#clear-f") || t.closest("#clear-2")) { const f = { view: VIEW.f.view }; if (VIEW.preset) { location.hash = "#/jobs"; return; } commitFilters(f, true); return; }
      if (t.closest("#open-filters")) { $("#filters").classList.add("open"); document.body.insertAdjacentHTML("beforeend", '<div class="scrim" id="scrim"></div>'); return; }
      if (t.closest("#close-filters") || t.closest("#scrim")) { $("#filters").classList.remove("open"); const s = $("#scrim"); if (s) s.remove(); return; }
      const rm = t.closest("[data-rm]");
      if (rm) { const f = { ...VIEW.f }; const k = rm.dataset.rm; if (Array.isArray(f[k])) f[k] = f[k].filter((x) => x !== rm.dataset.v); else f[k] = ""; commitFilters(f, true); return; }
      const vb = t.closest("[data-view]");
      if (vb) { const f = readFilters(); f.view = vb.dataset.view === "table" ? "table" : ""; commitFilters(f, true); return; }
      const open = t.closest("[data-open]");
      const card = t.closest("[data-job]");
      if ((open || card) && $("#results") && $("#results").contains(t)) { e.preventDefault(); selectJob((open || card).dataset.open || card.dataset.job); return; }
      if (card && !open) { location.hash = "#/job/" + card.dataset.job; }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.matches("article.job, table.jobs tr")) e.target.click();
      if (e.key === "Escape") { const f = $("#filters"); if (f && f.classList.contains("open")) $("#close-filters").click(); }
    });
    let deb;
    document.addEventListener("change", (e) => { if (e.target.closest("#filters") || e.target.id === "sort") commitFilters(readFilters(), e.target.type !== "text"); });
    document.addEventListener("input", (e) => {
      if (e.target.closest("#filters") && e.target.type === "text") { clearTimeout(deb); deb = setTimeout(() => { const pos = e.target.selectionStart, name = e.target.name; commitFilters(readFilters()); const el = $(`#filters [name="${name}"]`); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} } }, 350); }
    });
    $("#nav-search").addEventListener("submit", (e) => { e.preventDefault(); const q = $("#nav-q").value.trim(); location.hash = "#/jobs" + toQuery({ q }); });
    $("#theme-btn").addEventListener("click", () => {
      const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("cb-theme", t); } catch (_) {}
      themeIcon();
    });
    $("#menu-btn").addEventListener("click", () => { const n = $("#main-nav"); n.classList.toggle("open"); $("#menu-btn").setAttribute("aria-expanded", n.classList.contains("open")); });
    // Back/Forward between filter steps fires popstate (and sometimes hashchange too); render each address once.
    const onNav = () => { if (location.hash !== ROUTED) route(); };
    window.addEventListener("hashchange", onNav);
    window.addEventListener("popstate", onNav);
  }
  const themeIcon = () => { $("#theme-btn").innerHTML = ico(document.documentElement.getAttribute("data-theme") === "dark" ? "sun" : "moon", 18); };

  function brand() {
    $("#brand-logo").src = CFG.logo; $("#foot-logo").src = CFG.logo;
    $("#brand-name").textContent = CFG.name; $("#brand-tag").textContent = CFG.tagline; $("#foot-name").textContent = CFG.name;
    $("#foot-msg").textContent = CFG.message;
    const c = CFG.contact || {};
    const link = (c.links || []).find((l) => safeUrl(l.url));
    $("#foot-contact").innerHTML = c.email ? `<a href="mailto:${esc(c.email)}">Contact us</a>` : link ? `<a href="${esc(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">Contact / report a problem</a>` : `<a href="#/about">Contact</a>`;
    $("#foot-legal").innerHTML = `© ${new Date().getFullYear()} ${esc(CFG.name)} · A free community initiative. Job details come from public employer postings. Always verify with the employer. Not legal or immigration advice.`;
    $("#menu-btn").innerHTML = ico("menu", 20);
    themeIcon();
    if (CFG.useWebFonts !== false) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";
      document.head.appendChild(l);
    }
  }

  async function start() {
    brand(); bind();
    let raw = window.JOBS_DATA;
    if (!raw) {
      try { const r = await fetch(CFG.dataUrl || "data/jobs.json", { cache: "no-cache" }); if (r.ok) raw = await r.json(); } catch (_) {}
    }
    if (raw && Array.isArray(raw.jobs)) prep(raw);
    route();
  }
  start();
})();
