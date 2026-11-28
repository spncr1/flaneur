# Flâneur frontend prototype

An interactive, mobile-first Stockholm prototype based on the supplied *Flâneur Initial Designs.pdf*. The colours, embedded photos, and available font glyphs come from that design file.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## What works

- Discover the pictured Stockholm venues and filter by category.
- Search venues and filter by the pictured vibes.
- Open venue profiles.
- Add venues to the pictured ASIA 2026 itinerary dates, review them, and remove them. These changes stay in this browser through local storage.
- Open the pictured Euro Summer 2025 journal entries.

The prototype intentionally leaves out folder saving, friend recommendations, social and profile areas, journal editing, new project creation, and backend services while their behaviour is being decided.

## Check

```bash
npm run build
npm test
```
