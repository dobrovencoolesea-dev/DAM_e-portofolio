import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

// Pe Web păstrăm URI-ul primit (valabil doar în sesiune).
const isWeb = Platform.OS === 'web';

const DIR = () => FileSystem.documentDirectory + 'photos/';

function extensionOf(uri) {
  const match = /\.([a-zA-Z0-9]+)(?:\?.*)?$/.exec(uri);
  return match ? match[1] : 'jpg';
}

async function ensureDir() {
  const info = await FileSystem.getInfoAsync(DIR());
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(DIR(), { intermediates: true });
  }
}

// Copiază fotografia în folderul permanent și întoarce NUMELE fișierului
export async function persistPhoto(tempUri) {
  if (isWeb) return tempUri;
  await ensureDir();
  const fileName = `${Date.now()}.${extensionOf(tempUri)}`;
  await FileSystem.copyAsync({ from: tempUri, to: DIR() + fileName });
  return fileName;
}

// Reconstruiește URI-ul de afișare din numele salvat
export function resolvePhotoUri(stored) {
  if (isWeb) return stored;
  return DIR() + stored;
}

export async function removePhoto(stored) {
  if (isWeb) return;
  try {
    await FileSystem.deleteAsync(DIR() + stored, { idempotent: true });
  } catch {
    // fișierul lipsește deja
  }
}