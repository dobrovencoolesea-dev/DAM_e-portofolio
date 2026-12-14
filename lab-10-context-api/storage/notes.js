// Notițele se păstrează în AsyncStorage, separat pentru fiecare utilizator.
import AsyncStorage from '@react-native-async-storage/async-storage';

const keyFor = (userId) => `notes:${userId}`;

export async function loadNotes(userId) {
  try {
    const raw = await AsyncStorage.getItem(keyFor(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // Date corupte => listă goală
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((n) => n && typeof n.id === 'string' && typeof n.text === 'string');
  } catch {
    return [];
  }
}

export async function saveNotes(userId, notes) {
  await AsyncStorage.setItem(keyFor(userId), JSON.stringify(notes));
}