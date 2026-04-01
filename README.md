# Happy Birthday - Lady Valentine Josse

Minimal, heartwarming static site ready for GitHub Pages deployment.

## What is included

- Elegant one-page birthday experience
- Intro animation with confetti and a floating cake
- Gift reveal sections with smooth scroll/appear effects
- OpenStreetMap (Leaflet) centered on your plot coordinates
- Certificate button that opens a local PDF

## Certificate placement

Place your PDF certificate here:

`docs/assets/certificate/certificate.pdf`

This exact path is already wired in the page.

## Local preview

If you have Python installed:

```bash
cd docs
python3 -m http.server 8080
```

Then open:

[http://localhost:8080](http://localhost:8080)

## GitHub Pages deployment

1. Push this repo to GitHub on branch `main`.
2. In GitHub: **Settings > Pages**.
3. Ensure source is **GitHub Actions**.
4. The included workflow `.github/workflows/pages.yml` will publish `docs/`.
