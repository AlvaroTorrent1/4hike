# Sanity CMS — Fase 2

Schemas planificados (migrar desde mock data en `src/lib/data/`):

- `product` — nombre i18n, precio, buyOnline, dealerOnly, stripePriceId, specs
- `dealer` — nombre, ciudad, coords, website
- `guide` — título, body portable text, directAnswer, imagen
- `video` — provider (youtube|mux), youtubeId, muxPlaybackId, transcript
- `siteSettings` — hero copy, youtube ID, SEO defaults

```bash
npm create sanity@latest -- --project 4hike --dataset production
```

Variables de entorno:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=
```
