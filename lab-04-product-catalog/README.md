# Lab 4 — Product Catalog with Stack Navigation

A product catalog app that loads products from the DummyJSON API and lets the user browse, search, filter by category and mark favorites.

> Course: *Dezvoltarea aplicațiilor mobile* — UTM, Centrul Universitar „B.P. Hasdeu” din Cahul. The app interface is in Romanian.

## Features
- Product list loaded from a REST API (`fetch`)
- Search by name and horizontal category filter chips
- Product details screen
- Favorites list with a live counter
- Loading and error states

## What I learned
- Stack navigation with `@react-navigation/native-stack`
- Passing data and callbacks between screens
- Derived values (filtered list, categories) computed during render instead of extra state
- `FlatList` for performant lists

## Tech stack
React Native · Expo · React Navigation · DummyJSON API · @expo/vector-icons · Expo SDK 54

## Project structure
```
App.js
navigation/ProductStack.js     # navigator + shared state (products, favorites)
screens/HomeScreen.js
screens/ProductListScreen.js   # search + category filter
screens/ProductDetailsScreen.js
screens/FavoritesScreen.js
```

## How to run
```bash
npm install
npx expo start
```
Then scan the QR code with the **Expo Go** app on your phone.
