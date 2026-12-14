import './notifications/setup'; // înregistrează handler-ul o singură dată
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RemindersScreen from './screens/RemindersScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <RemindersScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}