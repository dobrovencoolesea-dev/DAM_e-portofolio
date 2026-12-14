import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation, user, noteCount, onLogout }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: user.image }} style={styles.avatar} />
      <Text style={styles.name}>{user.firstName} {user.lastName}</Text>
      <Text style={styles.email}>{user.email}</Text>

      <Pressable style={styles.button} onPress={() => navigation.navigate('Notes')}>
        <Text style={styles.buttonText}>Notițe ({noteCount})</Text>
      </Pressable>

      <Pressable style={styles.buttonOutline} onPress={onLogout}>
        <Text style={styles.buttonOutlineText}>Ieșire din cont</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 10 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#EAF6FC' },
  name: { fontSize: 22, fontWeight: 'bold' },
  email: { color: '#5A6B7B', marginBottom: 16 },
  button: { backgroundColor: '#0B1F3A', borderRadius: 8, padding: 14, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  buttonOutline: { borderWidth: 2, borderColor: '#0B1F3A', borderRadius: 8, padding: 12, width: '100%', alignItems: 'center' },
  buttonOutlineText: { color: '#0B1F3A', fontWeight: 'bold' },
});