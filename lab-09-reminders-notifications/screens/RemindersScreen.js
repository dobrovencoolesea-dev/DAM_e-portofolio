import { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TextInput, FlatList, Pressable, Alert, Platform, StyleSheet,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { ensureNotificationPermission } from '../notifications/setup';
import { scheduleOnce, scheduleDaily } from '../notifications/scheduler';
import { loadReminders, saveReminders } from '../storage/remindersStorage';

const pad = (n) => String(n).padStart(2, '0');

export default function RemindersScreen() {
  const [reminders, setReminders] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState('once'); // once | daily
  const [minutes, setMinutes] = useState('1');
  const [hour, setHour] = useState('9');
  const [minute, setMinute] = useState('0');
  const [opened, setOpened] = useState(null);

  // doar reminderele care mai există printre cele programate în sistem
  const reconcile = useCallback(async (saved) => {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    const ids = new Set(scheduled.map((n) => n.identifier));
    return saved.filter((r) => ids.has(r.id));
  }, []);

  // Citire + reconciliere + ascultători
  useEffect(() => {
    if (Platform.OS === 'web') return;
    let active = true;

    loadReminders().then(async (saved) => {
      const kept = await reconcile(saved);
      if (active) {
        setReminders(kept);
        setLoaded(true);
      }
    });

    // notificare primită cât timp aplicația este deschisă: scoatem reminderul "o dată" declanșat
    const received = Notifications.addNotificationReceivedListener((n) => {
      if (n.request.content.data?.kind === 'once') {
        setReminders((prev) => prev.filter((r) => r.id !== n.request.identifier));
      }
    });
    // utilizatorul a atins notificarea
    const response = Notifications.addNotificationResponseReceivedListener((r) => {
      setOpened(r.notification.request.content.data?.title ?? null);
    });

    return () => {
      active = false;
      received.remove();
      response.remove();
    };
  }, [reconcile]);

  // Salvare, dar numai după citire
  useEffect(() => {
    if (loaded) saveReminders(reminders);
  }, [reminders, loaded]);

  const handleAdd = async () => {
    const text = title.trim();
    if (text === '') return;

    // validare: nu programăm cu valori fără sens
    const h = Number(hour), m = Number(minute), mins = Number(minutes);
    if (kind === 'daily' && !(Number.isInteger(h) && h >= 0 && h <= 23 && Number.isInteger(m) && m >= 0 && m <= 59)) {
      Alert.alert('Oră invalidă', 'Ora trebuie să fie între 0 și 23, iar minutul între 0 și 59.');
      return;
    }
    if (kind === 'once' && !(Number.isFinite(mins) && mins >= 1)) {
      Alert.alert('Valoare invalidă', 'Introdu un număr de minute mai mare sau egal cu 1.');
      return;
    }

    if (!(await ensureNotificationPermission())) {
      Alert.alert('Permisiune necesară', 'Fără permisiunea pentru notificări, reminderele nu pot fi afișate.');
      return;
    }

    let reminder;
    if (kind === 'daily') {
      const id = await scheduleDaily(text, h, m);
      reminder = { id, title: text, kind, hour: h, minute: m };
    } else {
      const fireAt = Date.now() + mins * 60 * 1000;
      const id = await scheduleOnce(text, new Date(fireAt));
      reminder = { id, title: text, kind, fireAt };
    }
    setReminders((prev) => [reminder, ...prev]);
    setTitle('');
  };

  const handleRemove = async (reminder) => {
    await Notifications.cancelScheduledNotificationAsync(reminder.id);
    setReminders((prev) => prev.filter((r) => r.id !== reminder.id));
  };

  const handleRemoveAll = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    setReminders([]);
  };

  if (Platform.OS === 'web') {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>
          Notificările locale se testează pe telefon. Deschide proiectul în „My Device” (Expo Go).
        </Text>
      </View>
    );
  }

  if (!loaded) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Se încarcă reminderele...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {opened && <Text style={styles.opened}>Ai deschis reminderul: {opened}</Text>}

      <TextInput
        style={styles.input}
        placeholder="Ce vrei să-ți amintim?"
        value={title}
        onChangeText={setTitle}
      />

      <View style={styles.row}>
        <Pressable
          style={[styles.chip, kind === 'once' && styles.chipActive]}
          onPress={() => setKind('once')}
        >
          <Text style={kind === 'once' ? styles.chipTextActive : styles.chipText}>O dată</Text>
        </Pressable>
        <Pressable
          style={[styles.chip, kind === 'daily' && styles.chipActive]}
          onPress={() => setKind('daily')}
        >
          <Text style={kind === 'daily' ? styles.chipTextActive : styles.chipText}>Zilnic</Text>
        </Pressable>
      </View>

      {kind === 'once' ? (
        <View style={styles.row}>
          <Text style={styles.label}>Peste (minute):</Text>
          <TextInput
            style={[styles.input, styles.small]}
            value={minutes}
            onChangeText={setMinutes}
            keyboardType="number-pad"
          />
        </View>
      ) : (
        <View style={styles.row}>
          <Text style={styles.label}>Ora:</Text>
          <TextInput
            style={[styles.input, styles.small]}
            value={hour}
            onChangeText={setHour}
            keyboardType="number-pad"
          />
          <Text style={styles.label}>:</Text>
          <TextInput
            style={[styles.input, styles.small]}
            value={minute}
            onChangeText={setMinute}
            keyboardType="number-pad"
          />
        </View>
      )}

      <Pressable style={styles.buttonPrimary} onPress={handleAdd}>
        <Text style={styles.buttonPrimaryText}>Programează</Text>
      </Pressable>

      <FlatList
        data={reminders}
        keyExtractor={(r) => r.id}
        ListEmptyComponent={<Text style={styles.muted}>Niciun reminder programat.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.muted}>
                {item.kind === 'daily'
                  ? `Zilnic la ${pad(item.hour)}:${pad(item.minute)}`
                  : `O dată, la ${new Date(item.fireAt).toLocaleTimeString('ro-RO')}`}
              </Text>
            </View>
            <Pressable hitSlop={10} onPress={() => handleRemove(item)}>
              <Text style={styles.delete}>Anulează</Text>
            </Pressable>
          </View>
        )}
      />

      {reminders.length > 0 && (
        <Pressable style={styles.buttonOutline} onPress={handleRemoveAll}>
          <Text style={styles.buttonOutlineText}>Anulează toate</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  muted: { color: '#5A6B7B', textAlign: 'center' },
  opened: { backgroundColor: '#EAF6FC', color: '#0B1F3A', padding: 10, borderRadius: 8 },
  input: { borderWidth: 1, borderColor: '#aaa', borderRadius: 8, padding: 10 },
  small: { width: 70, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { color: '#0B1F3A' },
  chip: { borderWidth: 1, borderColor: '#0B1F3A', borderRadius: 16, paddingVertical: 6, paddingHorizontal: 14 },
  chipActive: { backgroundColor: '#0B1F3A' },
  chipText: { color: '#0B1F3A' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12,
    borderBottomWidth: 1, borderColor: '#eee',
  },
  cardTitle: { fontWeight: 'bold', fontSize: 16, color: '#0B1F3A' },
  delete: { color: '#B0392F', fontWeight: '600' },
  buttonPrimary: { backgroundColor: '#0B1F3A', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  buttonPrimaryText: { color: '#fff', fontWeight: 'bold' },
  buttonOutline: { borderWidth: 2, borderColor: '#0B1F3A', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  buttonOutlineText: { color: '#0B1F3A', fontWeight: 'bold' },
});