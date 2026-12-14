# Lab 8 — Nearby Cafés (Geolocation and Maps)

An app that finds cafés near the user's location, sorts them by distance and shows them in a list or on a map.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- Current location with `expo-location` and permission handling
- Live position tracking (updates every ~25 m)
- Real cafés from OpenStreetMap (Overpass API) or demo data
- Distance calculated with the Haversine formula, nearest first
- List / map view with markers (`react-native-maps`)
- "Navigate" button that opens the route in the maps app

## What I learned
- Geolocation permissions and subscriptions with proper cleanup (battery!)
- Working with a public API (Overpass) and request cancellation
- Pure utility functions (distance, formatting, sorting)
- Platform-specific code (map is not available on Web)

## Tech stack
React Native · Expo · expo-location · react-native-maps · OpenStreetMap / Overpass API · Expo SDK 56

## Project structure
```
App.js
screens/NearbyScreen.js
hooks/useLivePosition.js   # location subscription
api/overpass.js            # OpenStreetMap query
utils/distance.js          # Haversine, formatting, sorting
components/MapPanel.js
data/demoCafes.js
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
