# Stockscene — AI Investment Agent for the EGX

A clean React + Vite + TypeScript + Tailwind CSS v4 rebuild of the Stockscene web application (`stock-scenario-studio.lovable.app`), featuring full English / Arabic RTL bilingual support and Boardroom Navy (dark) / Ivory Private Bank (light) themes.

## Features & Routes

- `/` — Landing page (Hero, Agent Preview, Live EGX Ticker Marquee, Quick USD Scenario Simulator, WhatsApp Agent Simulator, Plans)
- `/dashboard` & `/markets` — EGX Market Board (Watchlist Risk Radar, Pre-Open Audio Briefing with Web Speech API, EGX 30 / EGX 70 EWI / USD-EGP & CBE Corridor, Sector Liquidity Flow, Global Indices & Live Sessions, Breadth Heatmap, Market Pulse, USD & Debt Sensitivity Radar)
- `/stocks` & `/stocks/:ticker` — 24-company EGX Universe & full Company Intelligence pages (8-timeframe Price Chart, Financials, 260-day Technicals RSI/MACD/SMA, Dividends & Ownership, Disclosures, Sector Peers)
- `/simulator` — Macro Scenario Simulator (6 presets, interactive Policy Rate / Brent / USD sliders, Cross-Market Sensitivity Heatmap, Index/Sector/Stock impact engine, AI transmission narrative, 7×7 Cross-Asset Correlation Matrix)
- `/ai` — Split-screen AI Investment Agent with Fact / Analysis / Interpretation separation and live Evidence & Visualization canvas
- `/screener` — Multi-factor Stock Screener with presets and live numeric range filters
- `/compare` — Side-by-side 4-company comparison with Recharts visual profile
- `/portfolio` — Portfolio Lab with localStorage positions ledger, USD Macro Shield Score, sector pie chart, and macro stress testing
- `/strategy` — Interactive 4-step investor profile & transparent criteria generator
- `/disclosures` & `/disclosures/:id` — Searchable Disclosure Center with structured AI reading
- `/blog` & `/blog/:slug` — Bilingual Journal (18 full English/Arabic research articles)
- `/learn` — Interactive financial metrics academy & quiz
- `/research` — Institutional Phase 2 Research Center roadmap
- `/calm` — Calm Mode executive morning briefing

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
