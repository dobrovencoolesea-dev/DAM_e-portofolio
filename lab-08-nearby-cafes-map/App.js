import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import NearbyScreen from './screens/NearbyScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <NearbyScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}