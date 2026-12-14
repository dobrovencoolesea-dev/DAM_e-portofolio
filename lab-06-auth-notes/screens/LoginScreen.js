import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, ActivityIndicator, StyleSheet,
} from 'react-native';

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const canSubmit = username.trim() !== '' && password !== '' && !loading;

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      await onLogin(username.trim(), password); // la succes, App schimbă ecranul
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
    // la succes nu apelăm setLoading: LoginScreen dispare din arbore
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Utilizator"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextInput
        style={styles.input}
        placeholder="Parolă"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable
        style={[styles.button, !canSubmit && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={!canSubmit}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Intră în cont</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 8, padding: 12 },
  error: { color: '#B0392F' },
  button: { backgroundColor: '#0B1F3A', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});