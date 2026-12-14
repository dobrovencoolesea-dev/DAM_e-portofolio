import { useRef, useEffect } from 'react';
import { View, Text, Platform } from 'react-native';
import { formatDistance } from '../utils/distance';

// react-native-maps не работает в Web, поэтому подключаем его только на телефоне
const Maps = Platform.OS === 'web' ? null : require('react-native-maps');

export default function MapPanel({ position, cafes, selectedId, onSelect }) {
  const mapRef = useRef(null);

  // когда выбрана кофейня (из списка или с карты), перемещаем карту на неё
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const cafe = cafes.find((c) => c.id === selectedId);
    if (cafe) {
      mapRef.current?.animateToRegion(
        { latitude: cafe.latitude, longitude: cafe.longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 },
        400
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  if (Platform.OS === 'web') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={{ textAlign: 'center', color: '#5A6B7B' }}>
          Harta nu este disponibilă pe Web. Deschide proiectul pe dispozitiv (Expo Go) pentru a o vedea.
        </Text>
      </View>
    );
  }

  const MapView = Maps.default;
  const Marker = Maps.Marker;

  return (
    <MapView
      ref={mapRef}
      style={{ flex: 1 }}
      initialRegion={{
        latitude: position.latitude,
        longitude: position.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }}
      showsUserLocation
    >
      {cafes.map((cafe) => (
        <Marker
          key={cafe.id}
          coordinate={{ latitude: cafe.latitude, longitude: cafe.longitude }}
          title={cafe.name}
          description={formatDistance(cafe.distance)}
          pinColor={cafe.id === selectedId ? '#1C7293' : undefined}
          onPress={() => onSelect(cafe.id)}
        />
      ))}
    </MapView>
  );
}