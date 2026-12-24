---
title: Disk Usage for Windows
summary: A desktop app that shows which folders fill up a Windows drive, which ones keep growing, and what is safe to clean.
period: 2026 – present
role: Creator and developer
kind: personal
order: 3
color: '#f5c27a'
links:
  - { label: View the code, url: 'https://github.com/Corny-YM/disk-usage-windows' }
stack:
  - { group: App, items: [Rust, gpui-kit] }
  - { group: Core, items: [Win32 API, Rayon, SQLite] }
  - { group: Delivery, items: [GitHub Actions, Inno Setup] }
cover:
  src: ./cover.webp
  alt: Disk Usage overview in light and dark themes, showing free space and the largest folders
---

## The problem

A drive fills up quietly. Windows says how much space is left, but not which folder grew this week or what can go without breaking anything.

## What it does

The app scans a drive or folder, shows the largest folders, and compares scans to find what grew. It suggests things to clean, grouped by how safe they are, and can scan on a schedule. It needs no administrator rights and sends nothing over the network.

The main screens work and are in testing. There is no packaged release yet, so for now it runs from source.

![Changes screen with a seven-day chart and the folders that grew and shrank the most](./changes.webp)

## The hard part: scanning fast on two kinds of drive

- On an SSD, folders are read in batches and in parallel. A first scan of 1.19 million files took 16.6 seconds and peaked at 92 MB of memory.
- On a spinning drive, the read head is the bottleneck. Reading folders in the order they sit on disk, with 32 requests in flight, was about three times faster in testing.
- Files with several hard links are counted once, and always in the same folder. Otherwise the comparison would report growth that never happened.

## Cleaning up without regret

The app never deletes for good. It only moves things to the Recycle Bin, and checks each item again right before moving it. If an item does not fit, or would push older things out of the bin, it stays where it is.

![Cleanup screen with suggestions grouped by safety level](./cleanup.webp)

## Credit

Inspired by [hudy9x/disk-usage](https://github.com/hudy9x/disk-usage), a macOS app. This one is written from scratch for Windows and is not an official version. The screenshots use sample data.
