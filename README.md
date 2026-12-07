# Pocket Gallery

An accessible, offline-capable mobile and web art exploration app built with **React Native (0.88.1)**, **Expo SDK 58 (`expo ~58.0.26`)**, **Expo Router**, **SQLite + Drizzle ORM**, and **TypeScript**, powered by the **Cleveland Museum of Art Open Access API (CC0 1.0 Universal)**.

## Key Features

* **Collection Search & Pagination:** Search public-domain artworks by keyword or artist with one-tap clear (`✕`), request cancellation on rapid input, and incremental pagination (`Load more`).
* **Offline Favorites (SQLite + Drizzle / Web Storage):** Save artworks locally to browse without an internet connection, with a dismissible **UNDO** banner when removing items.
* **Comfort View:** Full-screen, distraction-free artwork viewer with safe-area and landscape orientation support.
* **Accessibility-First Design:**
  * **High Contrast Mode:** Pure black background, thicker borders, high-contrast typography, and yellow active highlights.
  * **Data Saver Mode:** Hides search list thumbnails to reduce mobile data usage while still loading full artwork images on demand.
  * **Dynamic Text Scaling (up to 200%):** Responsive stacked layouts and scrollable headers/footers across Search, Detail, Saved, and Settings.
  * **Screen Reader Support:** Semantic roles, accessible labels, switch state announcements, and live regions verified with iOS VoiceOver.
  * **Session Continuity:** Optionally remembers the last search term across app restarts, with a manual reset in Settings.

## Architecture (MVVM)

```text
src/
├── api/          # Cleveland Museum of Art REST client (with web CORS cache-busting)
├── app/          # Expo Router entry points ((tabs)/index, saved, settings, detail/[id])
├── components/   # Reusable UI components (ArtworkCard, ComfortViewModal)
├── context/      # Global settings & theme state (SettingsContext)
├── db/           # Local SQLite + Drizzle schema and persistence helpers (web localStorage fallback)
├── hooks/        # ViewModel hooks (useArtworkSearch, useArtworkDetail, useSavedArtworks)
├── screens/      # Screen views (SearchScreen, DetailScreen, SavedScreen, SettingsScreen)
└── theme/        # Standard and High Contrast design tokens
```

## Getting Started

### Tech Stack & Prerequisites

* **Expo SDK:** 58 (`expo ~58.0.26`, React Native `0.88.1`, React `19.3.0`, TypeScript `6.0.3`)
* **Local Persistence:** `expo-sqlite ~58.0.18` with `drizzle-orm ^0.45.4`
* Node.js (LTS) and npm
* **Expo Go** (compatible with Expo SDK 58) on iOS or Android, or a modern web browser

### Installation & Running

```bash
npm install
npx expo start
```

* Press `w` to open the web version (`http://localhost:8081`).
* Scan the QR code (or select the server in **Expo Go**) to run on a physical device on the same Wi-Fi network.
* Run `npx tsc --noEmit` to verify TypeScript types.

## Verification & Release Tags

* `before-test`: Baseline feature-complete implementation prior to physical-device accessibility and break-it testing.
* `v1-final`: Final release incorporating fixes for iOS tab bar safe-area insets, 200% font-scaling scrollability, iOS switch contrast, landscape `ComfortViewModal` orientation and safe areas, dismissible `UNDO` banner, search clear action, and web CORS cache handling.

## Data Attribution

Artwork metadata and public-domain images are provided by the [Cleveland Museum of Art Open Access API](https://openaccess-api.clevelandart.org/) under the **CC0 1.0 Universal** license.