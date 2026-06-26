# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static site for **Barman App** ("Tu Bar Personal") — a cocktail/drink recipe mobile app. This repo hosts the public-facing landing page (waitlist + SEO) and privacy policy, deployed on Vercel.

## Architecture

- **No build step, no framework, no dependencies** — pure HTML/CSS/JS
- Bilingual (Spanish/English) via `data-lang` attribute + `lang-es`/`lang-en` spans
- Language detection: `localStorage` → `navigator.language` → default `es`
- Deployed via Vercel (project: `barmanapp-site`), auto-deploy on push to `main`
- The companion mobile app lives at github.com/albertoguinda/barmanapp (Expo/React Native + Supabase)

## File Structure

```
index.html        — Landing page (hero, features, roulette, quiz, waitlist, FAQ)
privacy.html      — Privacy policy (bilingual)
css/styles.css    — Full design system (glass-morphism, responsive, animations)
js/main.js        — Interactivity (language toggle, scroll reveal, roulette, quiz, waitlist form, FAQ accordion)
vercel.json       — Security headers, cache control, redirects
sitemap.xml       — SEO sitemap
robots.txt        — Crawler instructions
```

## Design System

- **Palette:** Midnight (#0a0e1a dark), Amber (#d4a017 primary), Copper (#b87333 secondary)
- **Fonts:** Playfair Display (headings), Inter (body) via Google Fonts
- **Techniques:** Glass-morphism cards, CSS particles, gradient text, scroll reveal animations
- **Breakpoints:** mobile-first — 640px (sm), 1024px (lg), 1440px (xl)
- **Accessibility:** `prefers-reduced-motion` respected, ARIA attributes, 44px touch targets, `focus-visible` outlines

## Development

Open `index.html` directly in a browser — no build or dev server needed.

**Note:** Waitlist form uses Formspree. Replace `YOUR_FORM_ID` in index.html with the actual Formspree endpoint.

## Deployment

Pushes to `main` trigger automatic Vercel deployment.
