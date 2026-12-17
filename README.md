# 2Kool Refrigeration — HVAC Website Concept

A responsive service website concept for **2Kool Refrigeration** in Las Cruces, New Mexico, with a focus on both commercial refrigeration and residential HVAC needs.

## Highlights

- Separate refrigeration, air-conditioning, and heating service pathways
- Interactive symptom helper for warm AC, rising cooler temperatures, and systems that will not start
- Pre-filled text-message prompts to make it easier to describe a service issue
- Service and symptom copy maintained in `src/data/content.ts`

The symptom helper offers basic guidance only and is not a technical diagnosis. Verify service details, text-message links, business information, and customer-facing claims before a live launch.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Use `npm run build` for a production build and `npm run preview` to preview it.

## Project structure

- `src/data/content.ts` — service, symptom, and contact content
- `src/components/` — page sections and interactions
- `src/index.css` — styles

`.env.example` documents runtime variables. Keep real credentials in your host’s secret manager.