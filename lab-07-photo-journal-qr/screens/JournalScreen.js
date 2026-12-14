import { useState, useEffect } from 'react';
import {
  View, Text, TextInput, FlatList, Image, Pressable, Modal, Alert,
  Linking, Platform, useWindowDimensions, StyleSheet,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { persistPhoto, resolvePhotoUri, removePhoto } from '../storage/photoStore';
import { loadEntries, saveEntries } from '../storage/entriesStorage';

const COLUMNS = 3;
const GAP = 8;

export default function JournalScreen() {
  const { width } = useWindowDimensions();
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [caption, setCaption] = useState('');
  const [selected, setSelected] = useState(null);

  const tileSize = (width - 32 - GAP * (COLUMNS - 1)) / COLUMNS;

  // Citire la pornire
  useEffect(() => {
    loadEntries().then((list) => {
      setEntries(list);
      setLoaded(true);
    });
  }, []);

  // Salvare la fiecare modificare, dar numai după citire
  useEffect(() => {
    if (loaded) saveEntries(entries);
  }, [entries, loaded]);
const addEntry = async (result) => {
  if (result.canceled) return;
  let file;
  try {
    file = await persistPhoto(result.assets[0].uri);
  } catch (err) {
    Alert.alert('Nu am putut salva fotografia', err.message);
    return;
  }
  setEntries((prev) => [
    {
      id: String(Date.now()),
      file,
      caption: caption.trim() || 'Fără legendă',
      createdAt: new Date().toLocaleString('ro-RO'),
    },
    ...prev,
  ]);
  setCaption('');
};

  const pickFromLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7, // comprimăm: fotografiile pline sunt mari
    });
    addEntry(result);
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Permisiune necesară',
        'Aplicația are nevoie de cameră pentru a face fotografii.',
        permission.canAskAgain
          ? [{ text: 'Am înțeles' }]
          : [
              { text: 'Anulează', style: 'cancel' },
              { text: 'Deschide setările', onPress: () => Linking.openSettings() },
            ]
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    addEntry(result);
  };

  const confirmDelete = (entry) => {
    const remove = () => {
      removePhoto(entry.file); // dispare și fișierul, nu doar intrarea
      setEntries((prev) => prev.filter((e) => e.id !== entry.id));
    };
    if (Platform.OS === 'web') {
      remove(); // Alert cu butoane multiple nu funcționează pe Web
      return;
    }
    Alert.alert('Ștergi fotografia?', entry.caption, [
      { text: 'Nu', style: 'cancel' },
      { text: 'Da', style: 'destructive', onPress: remove },
    ]);
  };

  if (!loaded) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Se încarcă jurnalul...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Legenda următoarei fotografii"
        value={caption}
        onChangeText={setCaption}
      />
      <View style={styles.buttonsRow}>
        <Pressable style={styles.buttonPrimary} onPress={pickFromLibrary}>
          <Text style={styles.buttonPrimaryText}>Galerie</Text>
        </Pressable>
        <Pressable style={styles.buttonPrimary} onPress={takePhoto}>
          <Text style={styles.buttonPrimaryText}>Cameră</Text>
        </Pressable>
      </View>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        numColumns={COLUMNS}
        columnWrapperStyle={{ gap: GAP }}
        contentContainerStyle={{ gap: GAP }}
        ListEmptyComponent={<Text style={styles.muted}>Nicio fotografie încă. Adaugă prima!</Text>}
        renderItem={({ item }) => (
          <Pressable onPress={() => setSelected(item)} onLongPress={() => confirmDelete(item)}>
            <Image
              source={{ uri: resolvePhotoUri(item.file) }}
              style={{ width: tileSize, height: tileSize, borderRadius: 6, backgroundColor: '#EAF6FC' }}
            />
          </Pressable>
        )}
      />

      <Modal
        visible={selected !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelected(null)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setSelected(null)}>
          {selected && (
            <>
              <Image
                source={{ uri: resolvePhotoUri(selected.file) }}
                style={styles.modalImage}
                resizeMode="contain"
              />
              <Text style={styles.modalCaption}>{selected.caption}</Text>
              <Text style={styles.modalDate}>{selected.createdAt}</Text>
            </>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  muted: { color: '#5A6B7B', textAlign: 'center', marginTop: 20 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 8, padding: 10 },
  buttonsRow: { flexDirection: 'row', gap: 10 },
  buttonPrimary: { flex: 1, backgroundColor: '#0B1F3A', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  buttonPrimaryText: { color: '#fff', fontWeight: 'bold' },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center', alignItems: 'center', padding: 16,
  },
  modalImage: { width: '100%', height: '70%' },
  modalCaption: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 12 },
  modalDate: { color: '#aaa', marginTop: 4 },
});