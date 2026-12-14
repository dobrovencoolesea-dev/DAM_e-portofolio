# Lab 6 — Authentication and Persistent Notes

An app with login through the DummyJSON auth API, session restore on startup and personal notes saved on the device.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- Login with server error messages
- Token stored securely with `expo-secure-store` (AsyncStorage fallback on Web)
- Session restore on app start (`GET /auth/me`)
- Notes per user: add, delete, persist between launches
- Logout

## What I learned
- Token-based authentication flow
- SecureStore vs AsyncStorage — what is secure and what is not
- Conditional navigation (login screens vs app screens)
- Loading data before saving it (`loaded` flag) to avoid overwriting stored data

## Tech stack
React Native · Expo · React Navigation · expo-secure-store · AsyncStorage · DummyJSON Auth · Expo SDK 56

## Project structure
```
App.js                    # session, notes, navigation
api/auth.js               # login, getMe
storage/tokenStorage.js   # SecureStore / AsyncStorage
storage/notesStorage.js
screens/LoginScreen.js
screens/HomeScreen.js
screens/NotesScreen.js
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
