# Growth Commerce – Sales Workspace Dashboard

A responsive React dashboard for internal ecommerce administrators. It shows four summary metrics and a full transaction log for November 2026 (USD), built from a static JSON dataset. There is no login and no backend.

* **Live preview:** https://skillnexa-growth-commerce.vercel.app/
* **Repository:** https://github.com/zsoulpro/skillnexa-growth\_commerce

## Tech stack

* React (functional components)
* Vite (dev server and production build)
* Plain CSS, one file per component, with CSS Grid and Flexbox. No inline styles.

## Dependencies

* Runtime: `react`, `react-dom`
* Dev: `vite`

Exact versions are pinned in `package.json` and `package-lock.json`. No other runtime libraries, UI kits or chart libraries are used.

## Local setup

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Scripts

|Command|What it does|
|-|-|
|`npm run dev`|Starts the Vite dev server with hot reload|
|`npm run build`|Creates the production build in `dist/`|
|`npm run preview`|Serves the production build locally|

## Deployment

Deployed on Vercel with:

* Build command: `npm run build`
* Output directory: `dist`

## Project structure

```
index.html, vite.config.js, package.json   Vite entry and configuration
src/
  App.jsx                 Composes Sidebar, Header and MainContent
  main.jsx                React entry point
  styles.css              Design tokens (colors, spacing, radius) and global layout
  components/
    Sidebar.jsx / .css    Logo and Overview / Transactions navigation
    Header.jsx / .css     "Sales workspace", "Internal analytics" and Admin label
    MainContent.jsx / .css  Derives metrics, sorts records, renders cards and table
    SummaryCard.jsx / .css  One metric card (title, value, icon props)
    TransactionTable.jsx / .css  Table of transactions (transactions prop)
  data/
    transactions.json     The 24 source records
  assets/                 Logo and metric icons
```

### Components

* **App** – composes the page layout (a CSS Grid shell).
* **Sidebar** – brand block and two same-page anchor links (`#overview`, `#transactions`). The active link follows the URL hash. It shows full labels on desktop, compact labels (O / T) with accessible names on tablet, and a horizontal link strip on mobile.
* **Header** – shows "Growth Commerce" on mobile and "Sales workspace" on larger screens, plus "Internal analytics" and "Admin".
* **MainContent** – computes the metrics from the whole dataset, sorts the records, and renders the overview section and the transactions section.
* **SummaryCard** – props: `title`, `value`, `icon`.
* **TransactionTable** – props: `transactions`. The table sits in its own horizontally scrollable region, so the page itself never overflows sideways.

## Data and metric definitions

Source: `src/data/transactions.json` (24 records, the complete dataset).

|Card|Definition|
|-|-|
|Paid revenue|Sum of `amount` for records with status `Paid` only|
|Transactions|Total number of records|
|Pending|Number of records with status `Pending`|
|Refunded|Number of records with status `Refunded`|

Table rules:

* All 24 records are shown.
* Sorted by date descending, then order ID descending.
* Columns: Order, Date, Product, Amount, Status.
* Amounts are formatted as USD with two decimals.
* Status is always shown as text (Paid / Pending / Refunded), never by color alone.

## Responsive behavior

Mobile-first CSS with layouts checked at 375, 768, 1024 and 1440 px:

* **375 px:** compact header and link strip, 2×2 cards, table scrolls inside its own region.
* **768 px:** compact sidebar, 2×2 cards.
* **1024 px and up:** full sidebar, four cards in one row.

## Accessibility

* Semantic structure: `header`, `aside` and `nav`, `main`, `section`, and a `table` with a caption and `th scope`.
* Visible keyboard focus on links and the scrollable table region.
* Decorative icons use an empty `alt`.
* Navigation is local and keyboard operable.

## Known differences from the design references

* On the 375 px reference the table shows only Order, Amount and Status. This build keeps all five columns accessible through the table's own horizontal scroll, as the brief requires, so Amount and Status may need a scroll on a phone.
* Minor spacing differences remain against the 1440 px reference.

