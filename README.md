# 📱 React Native Labs — Mobile App Development

Laboratory works for the course **„Dezvoltarea aplicațiilor mobile”**
(Universitatea Tehnică a Moldovei, Centrul Universitar „B.P. Hasdeu” din Cahul, group IT2401).

All apps are built with **React Native + Expo** and run on Android and iOS through Expo Go.

**Author:** Olesea Dobrovenco

## Projects

| # | Project | Topics |
|---|---------|--------|
| 4 | [Product Catalog](./lab-04-product-catalog) | Stack navigation, REST API, search & filters, favorites |
| 5.1 | [Infinite Product Feed](./lab-05a-infinite-feed) | Pagination, infinite scroll, pull-to-refresh, error handling |
| 5.2 | [Timers and Effects](./lab-05b-timers-effects) | `useEffect` with timers, cleanup, progress bar, stopwatch |
| 6 | [Auth and Notes](./lab-06-auth-notes) | Login, token in SecureStore, session restore, persistent notes |
| 7 | [Photo Journal and QR Scanner](./lab-07-photo-journal-qr) | Camera, image picker, file system, QR scanning, permissions |
| 8 | [Nearby Cafés](./lab-08-nearby-cafes-map) | Geolocation, maps, OpenStreetMap API, Haversine distance |
| 9 | [Reminders](./lab-09-reminders-notifications) | Local notifications, channels, triggers, scheduling |
| 10 | [Context API Refactoring](./lab-10-context-api) | Context API, `useReducer`, `useMemo`/`useCallback`, theming |

## Tech stack

React Native · Expo · JavaScript · React Navigation · AsyncStorage · SecureStore ·
expo-camera · expo-location · expo-notifications · react-native-maps · REST APIs (DummyJSON, OpenStreetMap)

## How to run any project

```bash
cd lab-04-product-catalog   # or any other folder
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android / iOS).
