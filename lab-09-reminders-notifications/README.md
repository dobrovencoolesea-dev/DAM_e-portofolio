# Lab 9 — Reminders with Local Notifications

A reminders app that schedules local notifications — once after a number of minutes or daily at a chosen time.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- One-time reminders ("in N minutes") and daily reminders (hour:minute)
- Notification permission request and Android notification channel
- List of scheduled reminders saved in AsyncStorage
- Cancel one reminder or all reminders
- Shows which reminder the user opened from a notification

## What I learned
- `expo-notifications`: handler, channels, triggers (interval, date, daily)
- Why the Android channel must exist before asking for permission (Android 13+)
- Keeping the app state in sync with the system's scheduled notifications

## Tech stack
React Native · Expo · expo-notifications · AsyncStorage · Expo SDK 56

## Project structure
```
App.js
screens/RemindersScreen.js
notifications/setup.js       # handler, channel, permission
notifications/scheduler.js   # once / daily triggers
storage/remindersStorage.js
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
