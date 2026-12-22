---
title: ShuttleClub
summary: A web app that runs a badminton club, from booking a session to splitting the bill and settling debts.
period: 2026 – present
role: Creator and developer
kind: personal
order: 1
color: '#cfe3f8'
links:
  - { label: Open the app, url: 'https://shuttle-club-kit.vercel.app' }
stack:
  - { group: App, items: [Next.js 16, React 19, TypeScript, Tailwind CSS 4, HeroUI] }
  - { group: Data, items: [Neon Postgres, Drizzle ORM, Better Auth] }
  - { group: Services, items: [Ably, Cloudinary, Google Gemini] }
  - { group: Quality, items: [Vitest, GitHub Actions, Vercel] }
companion:
  label: Read the user guide
  url: 'https://shuttle-club-docs-steel.vercel.app/en/'
  description: A separate guide for hosts and members, in Vietnamese and English, with light and dark screenshots.
  stack: [Docusaurus 3, React 19, TypeScript, MDX, Playwright, Vercel]
cover:
  src: ./cover.webp
  alt: ShuttleClub screen listing what each player owes for one session
---

## The problem

After every session, someone has to work out who played, who paid for the court, and who still owes for drinks. Most clubs do this by hand in a group chat.

## What it does

Hosts create a session, lock the player list and enter the costs. The app splits the bill. Members see what they owe across sessions, pay several at once with a VietQR code, and wait for the host to confirm. ShuttleClub never holds money.

## The hard part: money that always adds up

- Amounts are whole Vietnamese dong, never decimals. The leftover from a division is handed out by largest remainder, so the shares always equal the bill.
- A charge that has been paid is never edited. A later change creates a separate adjustment.
- Confirming a payment locks its row inside one database transaction, so two people pressing the button at once cannot count it twice.

![Club statistics with monthly costs by category](./stats.webp)

## An assistant with limits

The in-app assistant can look up a member's own sessions and debts. Its tools are read-only, and the user ID comes from the login session, not from the model.

![The in-app assistant with suggested questions](./assistant.webp)
