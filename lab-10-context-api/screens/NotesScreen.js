import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNotes, useNotesActions } from '../context/NotesContext';
import { useTheme } from '../context/ThemeContext';

// Nicio proprietate de la părinte în afară de navigation
export default function NotesScreen() {
  console.log('render NotesScreen'); // Pasul 4 — temporar
  const { notes, loaded } = useNotes();
  const { addNote, deleteNote } = useNotesActions();
  const { colors } = useTheme();
  const [text, setText] = useState('');

  function handleAdd() {
    const trimmed = text.trim();
    if (!trimmed) return;
    addNote(trimmed);
    setText('');
  }

  if (!loaded) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { borderColor: colors.border, backgroundColor: colors.input, color: colors.text }]}
          placeholder="Notiță nouă…"
          placeholderTextColor={colors.muted}
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAdd}
        />
        <Pressable style={[styles.addButton, { backgroundColor: colors.primary }]} onPress={handleAdd}>
          <Text style={styles.addText}>Adaugă</Text>
        </Pressable>
      </View>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={[styles.empty, { color: colors.muted }]}>Nicio notiță încă.</Text>}
        renderItem={({ item }) => (
          <View style={[styles.note, { borderBottomColor: colors.border }]}>
            <Text style={[styles.noteText, { color: colors.text }]}>{item.text}</Text>
            <Pressable onPress={() => deleteNote(item.id)}>
              <Text style={[styles.delete, { color: colors.danger }]}>Șterge</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, padding: 16 },
  inputRow: { flexDirection: 'row', marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderRadius: 8, padding: 10, marginRight: 8 },
  addButton: { borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  addText: { color: '#fff', fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 24 },
  note: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  noteText: { flex: 1, fontSize: 16 },
  delete: { fontWeight: '600', marginLeft: 12 },
});