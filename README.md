# IFRS 18 Ready – practice site

A small practice website to help a finance team in Pakistan prepare for the move from
**IAS 1** to **IFRS 18 _Presentation and Disclosure in Financial Statements_**.

> This is a practice site for learning. It is not professional advice.

## What is on the site

| Page | What it shows |
| --- | --- |
| **Home** (`/`) | What IFRS 18 is, and four key facts: when it was issued, the effective date, what it replaces and how it is applied. |
| **What changes** (`/what-changes`) | The five main changes, each in two or three plain sentences. |
| **Your dates** (`/your-dates`) | Pick your financial year-end month; see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** (`/checklist`) | Eight transition tasks you can tick, with a count of tasks done. |

- No database, no sign-in, no secret keys, and no data sent anywhere.
- Checklist ticks are saved only in your own browser (its "local storage"). Clearing your
  browser data, or using another browser or device, starts the checklist again.

## How to run it on your computer

You need **Node.js** installed (download the "LTS" version from nodejs.org).

1. Open a terminal in this folder. (In GitHub Desktop: *Repository → Open in Command Prompt*.)
2. Install the building blocks the site needs (only needed the first time):
   ```
   npm install
   ```
3. Start the site:
   ```
   npm run dev
   ```
4. Open **http://localhost:3000** in your browser. Press `Ctrl + C` in the terminal to stop.

Other useful commands:

- `npm run lint` – checks the code for common mistakes.
- `npm run build` – builds the finished site, exactly as Vercel will. If this works, Vercel will too.

## How to change the colours

All colours live in **one file**: [`app/globals.css`](app/globals.css), at the very top, inside
`:root { ... }`. The pages only use these names, so changing a value here changes it everywhere.

| Name | Used for | Starting value |
| --- | --- | --- |
| `--brand` | Main colour: header, headings, buttons, links | `#0b5d3b` (dark green) |
| `--brand-dark` | Darker shade: footer, link hover | `#07432a` |
| `--brand-light` | Pale tint: card and note backgrounds | `#e8f3ed` |
| `--on-brand` | Text on top of the main colour | `#ffffff` (white) |
| `--background` | Page background | `#ffffff` (white) |
| `--text` | Normal body text | `#1c2420` |
| `--text-muted` | Smaller, secondary text | `#4f5d56` |
| `--border` | Lines around cards | `#c9d8cf` |
| `--done` | Background of a ticked checklist task | `#d3ebdd` |

To change the theme, replace a colour code (for example `#0b5d3b`) with another one, save the
file, and the running site updates straight away. Keep text dark on light backgrounds (or the
other way round) so it stays readable on a phone.

## Publishing on Vercel

1. Commit and push this folder to GitHub with GitHub Desktop.
2. On vercel.com, choose *Add New → Project*, import this repository and click *Deploy*.
   Vercel recognises Next.js by itself; no settings or environment variables are needed.

## Where the facts come from

Every fact comes from the IFRS Foundation's own pages. Each fact on the site shows its source
code (S1–S5), and each page lists its sources at the bottom.

| Code | Page |
| --- | --- |
| S1 | [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/) |
| S2 | [Primary Financial Statements project page](https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/) |
| S3 | [IFRS 18 Project Summary, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf) |
| S4 | [IFRS 18 on one page, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf) |
| S5 | [IFRS 18 supporting materials page](https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/) |

| Fact on the site | Source |
| --- | --- |
| Issued 9 April 2024 (April 2024) | S5 (S1, S2) |
| Effective for annual periods beginning on or after 1 January 2027; earlier application permitted | S1, S2 |
| Replaces IAS 1; unchanged parts moved to IFRS 18, IAS 8 and IFRS 7 | S1, S3 |
| Applied retrospectively: prior-year comparatives restated under IAS 8; applies in interim statements in the first year | S3 |
| Five categories in profit or loss | S3, S4 |
| Two new subtotals | S1, S3 |
| Management-defined performance measures and their note | S1, S3 |
| Grouping (aggregation and disaggregation), nature/function, specified expenses | S1, S3 |
| Statement of cash flows changes (IAS 7) | S3 |

The facts were checked against these pages in December 2026. The site does not cover when
regulators in Pakistan require IFRS 18; check that locally.

## Where things are in the code

- `app/page.tsx` – Home page
- `app/what-changes/page.tsx` – What changes page
- `app/your-dates/page.tsx` – Your dates page (date working is in `lib/dates.ts`)
- `app/checklist/page.tsx` – Checklist page (the eight tasks are listed near the top)
- `components/Header.tsx`, `components/Footer.tsx` – header menu and footer on every page
- `lib/sources.ts` – the list of IFRS Foundation sources
- `app/globals.css` – all colours and styling
