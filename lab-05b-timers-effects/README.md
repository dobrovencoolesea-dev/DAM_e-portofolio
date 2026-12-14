# Lab 5 (Part 2) — Timers and Side Effects

Two small components that practise `useEffect` with timers: a simulated progress bar and a stopwatch.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- Progress bar that fills up in 10% steps and stops at 100%
- Stopwatch with Start / Stop / Reset and mm:ss formatting

## What I learned
- `setInterval` inside `useEffect` with a cleanup function
- Functional state updates (`setValue(prev => ...)`)
- Starting and stopping an effect through a state flag

## Tech stack
React Native · Expo · Expo SDK 54

## Project structure
```
App.js
components/ProgressBarDemo.js
components/StopwatchDemo.js
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
