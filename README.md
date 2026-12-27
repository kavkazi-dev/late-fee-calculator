# Late Invoice Calculator — free tool (SEO + funnel)

Single-file static site (`index.html`, zero dependencies, zero JS frameworks).
Lives under `income-engine/tools/` — separate from the portfolio project at the
workspace root (never touch that).

## What it does
1. Calculates late fees on an unpaid invoice: %/month, flat/month, or %/day,
   with optional fee cap. Shows total due + plain-English breakdown.
2. Generates a copy-paste professional payment-reminder email using the computed
   fee and a specific deadline date.
3. Funnel footer links to all three Gumroad products (free pack first).

## Brand
Quiet Compound palette: dark #0F172A / accent #10B981, consistent with products 1–3.

## QA
- `node test_calculator.cjs` — syntax check + 8 fee-math unit tests + link checks.
  All passing (2026-12-27).
- Browser E2E (BrowserOS neo + local http.server, 2026-12-27): $1,200 invoice,
  due 15 Nov 2026, 1.5%/month -> "Charge: $1,236.00 ... (42 days overdue)";
  generated email contained correct fee/total/dates. Full-page screenshot
  visually verified — layout, palette, funnel links all correct.

## Hosting (pending account)
Static file — deployable as-is to:
- GitHub Pages (needs GitHub account)
- Cloudflare Pages (needs Cloudflare account)
- Any static host; no build step.
Suggested URL path: `/late-fee-calculator/` or own subdomain later.
SEO target keywords: "late fee calculator", "invoice late payment calculator",
"late invoice email".

## Cross-link plan
- dev.to article (Stage-2 script) links here; this page links to Gumroad products.
- Free-pack Gumroad description could later add: "or use our free calculator: [url]".