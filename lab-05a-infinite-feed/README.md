# Lab 5 (Part 1) — Infinite Product Feed with Pagination

A product feed that loads data page by page (20 items at a time) with pull-to-refresh and infinite scrolling.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- Pagination with `limit` / `skip`
- Infinite scroll (`onEndReached`)
- Pull-to-refresh (`RefreshControl`)
- Separate error handling for the first page and for the next page, with a retry button
- Simulated slow server for testing (`delay` parameter)

## What I learned
- Managing several loading states (initial, refreshing, loading more)
- Avoiding duplicate requests and ignoring outdated responses
- `useCallback` and `useEffect` for data loading

## Tech stack
React Native · Expo · DummyJSON API · Expo SDK 54

## Project structure
```
App.js
screens/ProductFeedScreen.js   # pagination, refresh, infinite scroll
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
