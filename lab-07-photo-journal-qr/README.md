# Lab 7 — Photo Journal and QR Scanner

A two-tab app: a photo journal (photos from the camera or gallery, saved on the device) and a QR code scanner.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- Add journal entries with a photo from the gallery or the camera
- Photos copied to a permanent app folder (`expo-file-system`)
- Entries saved with AsyncStorage
- QR scanner with `expo-camera`
- Scanned links are never opened automatically — the user confirms first
- Camera permission handling, including the "open settings" case

## What I learned
- Runtime permissions (camera, media library)
- Temporary vs permanent file URIs
- Treating scanned data as untrusted input
- Releasing the camera by unmounting the scanner screen

## Tech stack
React Native · Expo · expo-camera · expo-image-picker · expo-file-system · AsyncStorage · Expo SDK 56

## Project structure
```
App.js                     # tabs: Journal / QR Scanner
screens/JournalScreen.js
screens/ScannerScreen.js
storage/photoStore.js      # permanent photo storage
storage/entriesStorage.js
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
