---
title: Corntube
summary: A web app to browse, search and save videos through Piped, with no ads and no account needed to look around.
period: 2023 – present
role: Creator and developer
kind: personal
order: 4
color: '#a6e4e8'
links:
  - { label: Open the app, url: 'https://corntube-nine.vercel.app' }
  - { label: View the code, url: 'https://github.com/Corny-YM/corntube' }
stack:
  - { group: App, items: [Next.js 16, React 19, TypeScript, Tailwind CSS 4, hls.js] }
  - { group: Data, items: [Piped API, Zod, Neon Postgres, Drizzle ORM, Better Auth] }
  - { group: Quality, items: [Vitest, Vercel] }
cover:
  src: ./cover.webp
  alt: Corntube search results for Vietnam landscape videos, with filters for videos, channels and playlists
---

## The problem

Piped is an open-source way to watch YouTube without ads. It runs on servers kept up by volunteers, so any of them can be slow, half-working or gone on a given day.

## What it does

Browse trending videos by region, search with suggestions and filters, open channels and playlists, and read comments. Guests keep their history in the browser. Signing in with Google adds subscriptions, saved playlists and synced history.

It began in 2023 as a Vue app and was rebuilt in Next.js in 2026.

![Corntube search results in the dark theme](./dark.webp)

## The hard part: building on servers that fail

- The app keeps a list of servers and tries them in order. One that just failed moves to the back of the line for 60 seconds.
- A reply can be successful but empty, so the app also checks that it is useful before accepting it.
- For video streams, it asks every server at once and takes the first usable answer.
- Every reply is validated before it reaches the page.

## Where it stands

YouTube currently blocks playback on the public Piped servers, so most videos do not play. Browsing, search and comments still work, and the player explains what happened and offers a retry. Hosting a private Piped server may solve it, and the app only needs its address.
