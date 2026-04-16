# YT Dig

A browser-based tool for surfacing low-view and unsurfaced YouTube videos using a library of search pattern templates.

**[Launch YT Dig →](https://jakefelton.github.io/yt-dig/)**

---

## How It Works

Picks a search pattern from the library, fills in a random date or number, and opens the resulting YouTube search — sorted by upload date or view count depending on the pattern type. The goal is to find videos that have slipped through the algorithm entirely: default camera filenames, auto-generated titles, and other patterns that real people upload without ever optimizing for search.

## Usage

Open `index.html` directly in a browser — no server or build tools needed.

1. Filter the sidebar by era tab (New / Old / Pre-2008), tag chips, or search text
2. Optionally click a pattern in the sidebar to pin it
3. Click **Find Random Video**

Toggle off **Randomize Date** or **Randomize Number** to enter values manually.

## Pattern Library

The patterns are organized into three maps:

| Tab | Target | Sort |
|-----|--------|------|
| New | Brand-new ~0-view uploads | Upload Date |
| Old | Old & forgotten ~0-view videos | View Count |
| Pre-2008 | Low-view videos from 2006–2008 | View Count |

## Credits

Inspired by **KVNAUST** and his *YouTube's Recycle Bin* video series on YouTube ([@KVNAUST](https://www.youtube.com/@KVNAUST)). The search patterns are derived from the community-sourced pattern document built around that series. All credit for the underlying research and pattern discovery goes to him and the contributors to that document.

## Files

```
index.html   — Full app (HTML + CSS + JS, self-contained)
patterns.js  — Pattern library source reference
```
