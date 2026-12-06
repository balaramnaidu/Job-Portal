# CareerBridge USA – community job portal

A free, static job discovery site. It has no server, database, login, ads or tracking. The weekly job search (`jobsearch/jobsearch.py`) builds its data.

## Folder layout

| Path | What it is |
|---|---|
| `index.html` | Page shell: header, navigation, footer |
| `config.js` | **Branding and settings.** Name, tagline, message, logo, contact email/links, page size |
| `assets/styles.css` | Design system, including light and dark mode and the mobile layout |
| `assets/app.js` | The app itself: home, search and filters, job details, companies, insights, resources, about |
| `assets/logo.svg` | Logo and favicon. Replace it to rebrand |
| `data/jobs.json`, `data/jobs.js` | Job data written by the weekly run. Don't edit these by hand |
| `reports/` | Copies of the weekly HTML reports (last 8 weeks), listed on the Weekly Job Reports page. Written by the weekly run |

## Refreshing the data

The weekly run's report step refreshes the site data automatically:

```
python jobsearch/jobsearch.py report --date YYYY-MM-DD
```

To rebuild only the site data from runs already collected:

```
python jobsearch/jobsearch.py export
```

The export combines every run from the last 30 days. It removes duplicates and drops jobs posted more than 30 days ago.

## Previewing locally

You can open `index.html` directly, because it reads `data/jobs.js`. Or start a local server:

```
python -m http.server 8765 --directory portal
```

Then open http://localhost:8765.

## Publishing for free (your choice)

Upload the whole `portal` folder to any free static host:

- **GitHub Pages**: push the folder to a public repo, then turn on *Settings → Pages* for it.
- **Netlify** or **Cloudflare Pages**: drag and drop the `portal` folder in their dashboard (free tier).

After each weekly run, upload the new `data/jobs.json` and `data/jobs.js` again, or push them if you use git.

Publishing makes the data public. Each job links to the employer's own public posting and shows only public posting details.

## Changing the branding

Edit `config.js` only. Set `name`, `tagline`, `message`, `logo` and `contact.email` / `contact.links`. To use system fonts only, with no Google Fonts request, set `useWebFonts: false`.
