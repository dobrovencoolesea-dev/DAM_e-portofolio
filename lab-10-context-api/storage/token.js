// Tokenul se păstrează în SecureStore (neschimbat față de proiectul de pornire).
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'accessToken';

export const saveToken = (token) => SecureStore.setItemAsync(TOKEN_KEY, token);
export const loadToken = () => SecureStore.getItemAsync(TOKEN_KEY);
export const clearToken = () => SecureStore.deleteItemAsync(TOKEN_KEY);