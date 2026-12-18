# Rakesh BM: Landing page and portfolio

A static two-page website with no build step and no dependencies.

- `index.html` is one scrolling page. The first screen is the landing page (circular portrait that tilts toward the cursor, with messages when you move left, right or to the centre). "Explore portfolio" scrolls down to the portfolio: hero, skills periodic table, projects, journey, certificates, achievements and contact. The "RB Rakesh BM" badge in the nav scrolls back to the landing screen.

## Run locally

```bash
python3 -m http.server 3000      # then open http://localhost:3000
# or
npm start
```

## Structure

```
index.html            landing screen + portfolio (one page)
css/landing.css       landing styles
css/portfolio.css     portfolio styles (light and dark themes)
js/landing.js         cursor zones, tilt, messages
js/portfolio.js       skills table, project cards, scroll animations, theme toggle, cursor-rotating ID badge
assets/img/           photos
assets/favicon.svg
```

## Deploy

GitHub Pages: Settings, Pages, deploy from the `main` branch, root folder. Netlify and Vercel also work with no configuration. Fonts load from Google Fonts.
