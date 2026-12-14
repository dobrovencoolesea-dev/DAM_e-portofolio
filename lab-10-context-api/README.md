# Lab 10 — Refactoring with Context API (Global State)

A refactoring of the Lab 6 app (login + notes): the logic from one large `App.js` was split into contexts, without changing the behaviour. A new light/dark theme feature was added on top of the new structure.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- `AuthContext` — user, session restore, signIn / signOut
- `NotesContext` — notes managed with `useReducer`, separate contexts for state and actions
- `ThemeContext` — light / dark theme saved in AsyncStorage, no flicker on startup
- Screens receive nothing from the parent except `navigation`
- `App.js` reduced from 96 lines of logic to a few lines of providers

## What I learned
- Context API, custom hooks (`useAuth`, `useNotes`, `useTheme`) with clear errors outside the provider
- `useCallback` and `useMemo` to avoid unnecessary re-renders
- `useReducer` as a pure, testable function
- Provider order (NotesProvider must be inside AuthProvider)
- Refactoring safely with a regression checklist before and after

## Tech stack
React Native · Expo · React Navigation · Context API · useReducer · expo-secure-store · AsyncStorage · Expo SDK 55

## Project structure
```
App.js                      # providers only
context/AuthContext.js
context/NotesContext.js
context/notesReducer.js     # pure reducer
context/ThemeContext.js
navigation/RootNavigator.js # navigation only
api/auth.js
storage/token.js
storage/notes.js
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
