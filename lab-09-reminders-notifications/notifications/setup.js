import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const CHANNEL_ID = 'reminders';

// Handler pentru prim-plan: se înregistrează o singură dată, la importul modulului în App.js
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const isAllowed = (settings) =>
  settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;

// Canalul se creează ÎNAINTE de cererea permisiunii: pe Android 13+ dialogul apare abia după ce există un canal
export async function ensureNotificationPermission() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Remindere',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  let settings = await Notifications.getPermissionsAsync();
  if (!isAllowed(settings)) {
    settings = await Notifications.requestPermissionsAsync();
  }
  return isAllowed(settings);
}

// Pereche 1: reminder după un interval, în secunde
export function scheduleInSeconds(title, seconds) {
  const fireAt = Date.now() + seconds * 1000;
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Reminder',
      body: title,
      data: { title, kind: 'interval', fireAt },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      channelId: CHANNEL_ID,
    },
  });
}