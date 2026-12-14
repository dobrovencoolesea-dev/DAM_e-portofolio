import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import JournalScreen from './screens/JournalScreen';
import ScannerScreen from './screens/ScannerScreen';

export default function App() {
  const [tab, setTab] = useState('journal');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.tabs}>
          <Pressable
            style={[styles.tab, tab === 'journal' && styles.tabActive]}
            onPress={() => setTab('journal')}
          >
            <Text style={tab === 'journal' ? styles.tabTextActive : styles.tabText}>Jurnal</Text>
          </Pressable>
          <Pressable
            style={[styles.tab, tab === 'scanner' && styles.tabActive]}
            onPress={() => setTab('scanner')}
          >
            <Text style={tab === 'scanner' ? styles.tabTextActive : styles.tabText}>Scanner QR</Text>
          </Pressable>
        </View>

        {/* Randare condiționată: ScannerScreen dispare din arbore când schimbăm tab-ul,
            deci camera este eliberată (o singură previzualizare poate fi activă) */}
        {tab === 'journal' ? <JournalScreen /> : <ScannerScreen />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row' },
  tab: { flex: 1, padding: 14, alignItems: 'center', borderBottomWidth: 3, borderColor: 'transparent' },
  tabActive: { borderColor: '#0B1F3A' },
  tabText: { color: '#5A6B7B' },
  tabTextActive: { color: '#0B1F3A', fontWeight: 'bold' },
});