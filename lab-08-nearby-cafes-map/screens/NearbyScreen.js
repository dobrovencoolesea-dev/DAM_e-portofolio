import { useState, useRef, useMemo, useEffect } from 'react';
import {
  View, Text, FlatList, Pressable, ActivityIndicator, Linking, StyleSheet,
} from 'react-native';
import * as Location from 'expo-location';
import { sortByDistance, formatDistance } from '../utils/distance';
import { generateDemoCafes } from '../data/demoCafes';
import { fetchCafes } from '../api/overpass';
import { useLivePosition } from '../hooks/useLivePosition';
import MapPanel from '../components/MapPanel';

export default function NearbyScreen() {
  // idle | locating | denied | blocked | error | ready
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState(null);
  const [position, setPosition] = useState(null);
  const [rawCafes, setRawCafes] = useState([]);
  const [source, setSource] = useState('demo');
  const [view, setView] = useState('list'); // list | map
  const [selectedId, setSelectedId] = useState(null);
  const [follow, setFollow] = useState(false);
  const controllerRef = useRef(null);

  // anulăm cererea în curs la ieșirea din ecran
  useEffect(() => () => controllerRef.current?.abort(), []);

  // distanțele sunt valori derivate: se recalculează din poziție și lista brută
  const cafes = useMemo(
    () => (position ? sortByDistance(position, rawCafes) : []),
    [position, rawCafes]
  );
  const selected = cafes.find((c) => c.id === selectedId) || null;

  useLivePosition(follow && status === 'ready', setPosition);

  const search = async (wantedSource) => {
    setStatus('locating');
    setNotice(null);
    setMessage('');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setStatus(permission.canAskAgain ? 'denied' : 'blocked');
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const here = { latitude: location.coords.latitude, longitude: location.coords.longitude };
      setPosition({ ...here, accuracy: location.coords.accuracy });

      let list;
      if (wantedSource === 'osm') {
        controllerRef.current?.abort();
        controllerRef.current = new AbortController();
        try {
          list = await fetchCafes(here, 1500, controllerRef.current.signal);
          if (list.length === 0) {
            setNotice('OpenStreetMap nu are cafenele în raza de 1,5 km. Afișăm datele demo.');
            list = generateDemoCafes(here);
            wantedSource = 'demo';
          }
        } catch (err) {
          if (err.name === 'AbortError') return;
          setNotice(`Nu am putut interoga OpenStreetMap (${err.message}). Afișăm datele demo.`);
          list = generateDemoCafes(here);
          wantedSource = 'demo';
        }
      } else {
        list = generateDemoCafes(here);
      }

      setRawCafes(list);
      setSource(wantedSource);
      setSelectedId(null);
      setStatus('ready');
    } catch (err) {
      setMessage(err.message);
      setStatus('error');
    }
  };

  const openDirections = (cafe) =>
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${cafe.latitude},${cafe.longitude}`
    );

  if (status === 'locating') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Se determină poziția...</Text>
      </View>
    );
  }

  if (status !== 'ready') {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Cafenele în apropiere</Text>
        {status === 'denied' && (
          <Text style={styles.warning}>Fără locație nu putem calcula distanțele.</Text>
        )}
        {status === 'blocked' && (
          <Pressable onPress={() => Linking.openSettings()}>
            <Text style={styles.warning}>Permisiunea este blocată. Atinge aici pentru Setări.</Text>
          </Pressable>
        )}
        {status === 'error' && <Text style={styles.warning}>Eroare: {message}</Text>}

        <Pressable style={styles.buttonPrimary} onPress={() => search('demo')}>
          <Text style={styles.buttonPrimaryText}>Găsește cafenele (date demo)</Text>
        </Pressable>
        <Pressable style={styles.buttonOutline} onPress={() => search('osm')}>
          <Text style={styles.buttonOutlineText}>Găsește cafenele reale (OpenStreetMap)</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.muted}>
          Sursa: {source === 'osm' ? 'OpenStreetMap' : 'date demo'}
          {position.accuracy != null ? ` · precizie ~${Math.round(position.accuracy)} m` : ''}
        </Text>
        {source === 'osm' && (
          <Text style={styles.attribution}>© contribuitorii OpenStreetMap</Text>
        )}
        {notice && <Text style={styles.warning}>{notice}</Text>}

        <View style={styles.row}>
          <Pressable style={styles.chip} onPress={() => search(source)}>
            <Text style={styles.chipText}>Actualizează</Text>
          </Pressable>
          <Pressable
            style={[styles.chip, follow && styles.chipActive]}
            onPress={() => setFollow((f) => !f)}
          >
            <Text style={follow ? styles.chipTextActive : styles.chipText}>
              {follow ? 'Urmărire pornită' : 'Urmărește poziția mea'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Pressable
            style={[styles.chip, view === 'list' && styles.chipActive]}
            onPress={() => setView('list')}
          >
            <Text style={view === 'list' ? styles.chipTextActive : styles.chipText}>Listă</Text>
          </Pressable>
          <Pressable
            style={[styles.chip, view === 'map' && styles.chipActive]}
            onPress={() => setView('map')}
          >
            <Text style={view === 'map' ? styles.chipTextActive : styles.chipText}>Hartă</Text>
          </Pressable>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        {view === 'list' ? (
          <FlatList
            data={cafes}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 12, gap: 8 }}
            renderItem={({ item, index }) => (
              <Pressable
                style={[
                  styles.card,
                  index === 0 && styles.cardNearest,
                  item.id === selectedId && styles.cardSelected,
                ]}
                onPress={() => setSelectedId(item.id)}
              >
                {index === 0 && <Text style={styles.badge}>Cea mai apropiată</Text>}
                <Text style={styles.cafeName}>{item.name}</Text>
                <Text style={styles.cafeDistance}>{formatDistance(item.distance)}</Text>
              </Pressable>
            )}
          />
        ) : (
          <MapPanel
            position={position}
            cafes={cafes}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        )}
      </View>

      {selected && (
        <View style={styles.selectedBar}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cafeName}>{selected.name}</Text>
            <Text style={styles.cafeDistance}>{formatDistance(selected.distance)}</Text>
          </View>
          <Pressable style={styles.buttonPrimarySmall} onPress={() => openDirections(selected)}>
            <Text style={styles.buttonPrimaryText}>Navighează</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0B1F3A' },
  muted: { color: '#5A6B7B', textAlign: 'center' },
  warning: { color: '#B0392F', textAlign: 'center' },
  attribution: { color: '#5A6B7B', fontSize: 12 },
  header: { padding: 12, gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
  chip: { borderWidth: 1, borderColor: '#0B1F3A', borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 },
  chipActive: { backgroundColor: '#0B1F3A' },
  chipText: { color: '#0B1F3A' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12 },
  cardNearest: { borderColor: '#1C7293', borderWidth: 2 },
  cardSelected: { backgroundColor: '#EAF6FC' },
  badge: { color: '#1C7293', fontWeight: 'bold', fontSize: 12, marginBottom: 2 },
  cafeName: { fontWeight: 'bold', fontSize: 16, color: '#0B1F3A' },
  cafeDistance: { color: '#1C7293', fontWeight: '600' },
  selectedBar: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12,
    borderTopWidth: 1, borderColor: '#ddd', backgroundColor: '#fff',
  },
  buttonPrimary: { backgroundColor: '#0B1F3A', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  buttonPrimarySmall: { backgroundColor: '#0B1F3A', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 14 },
  buttonPrimaryText: { color: '#fff', fontWeight: 'bold' },
  buttonOutline: { borderWidth: 2, borderColor: '#0B1F3A', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 16, alignItems: 'center' },
  buttonOutlineText: { color: '#0B1F3A', fontWeight: 'bold', textAlign: 'center' },
});