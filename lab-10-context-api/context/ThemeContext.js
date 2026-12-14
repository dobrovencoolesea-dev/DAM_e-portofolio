import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'theme';

export const PALETTES = {
  light: {
    background: '#ffffff',
    card: '#ffffff',
    text: '#111111',
    muted: '#666666',
    border: '#e0e0e0',
    input: '#ffffff',
    primary: '#1565c0',
    danger: '#c62828',
  },
  dark: {
    background: '#121212',
    card: '#1e1e1e',
    text: '#f2f2f2',
    muted: '#a0a0a0',
    border: '#333333',
    input: '#1e1e1e',
    primary: '#64b5f6',
    danger: '#ef5350',
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');
  const [loaded, setLoaded] = useState(false);

  // Citim tema salvată
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => {
        if (saved === 'light' || saved === 'dark') setMode(saved);
      })
      .finally(() => setLoaded(true));
  }, []);

  // Salvăm alegerea, doar după citire
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, mode);
  }, [mode, loaded]);

  const toggleTheme = useCallback(
    () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
    []
  );

  const value = useMemo(
    () => ({ mode, colors: PALETTES[mode], toggleTheme }),
    [mode, toggleTheme]
  );

  // Până nu știm tema salvată, nu randăm nimic: evităm o clipire în tema greșită
  if (!loaded) return null;

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme trebuie folosit în interiorul unui ThemeProvider');
  }
  return context;
}