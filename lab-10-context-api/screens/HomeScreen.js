import { Image, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import { useTheme } from '../context/ThemeContext';

// Nicio proprietate de la părinte, în afară de navigation: tot ce are nevoie vine din contexte
export default function HomeScreen({ navigation }) {
  console.log('render HomeScreen'); // Pasul 4 — temporar
  const { user, signOut } = useAuth();
  const { notes } = useNotes();
  const { mode, colors, toggleTheme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {user.image ? <Image source={{ uri: user.image }} style={styles.avatar} /> : null}
      <Text style={[styles.name, { color: colors.text }]}>{user.firstName} {user.lastName}</Text>
      <Text style={[styles.email, { color: colors.muted }]}>{user.email}</Text>
      <Text style={[styles.count, { color: colors.text }]}>Notițe: {notes.length}</Text>

      <View style={styles.themeRow}>
        <Text style={{ color: colors.text, fontSize: 16 }}>Temă întunecată</Text>
        <Switch value={mode === 'dark'} onValueChange={toggleTheme} />
      </View>

      <Pressable style={[styles.button, { backgroundColor: colors.primary }]} onPress={() => navigation.navigate('Notes')}>
        <Text style={styles.buttonText}>Notitele mele</Text>
      </Pressable>
      <Pressable style={[styles.button, { backgroundColor: colors.danger }]} onPress={signOut}>
        <Text style={styles.buttonText}>Deconectare</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 24 },
  avatar: { width: 96, height: 96, borderRadius: 48, marginBottom: 16, backgroundColor: '#eee' },
  name: { fontSize: 22, fontWeight: '700' },
  email: { fontSize: 15, marginBottom: 16 },
  count: { fontSize: 16, marginBottom: 16 },
  themeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: 24 },
  button: { padding: 14, borderRadius: 8, alignItems: 'center', alignSelf: 'stretch', marginBottom: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});