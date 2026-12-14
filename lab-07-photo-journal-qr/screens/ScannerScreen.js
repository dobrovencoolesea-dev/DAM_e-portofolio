import { useState } from 'react';
import { View, Text, Pressable, Alert, Linking, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(null); // { data, type } sau null

  if (!permission) return <View style={styles.center} />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Scanarea codurilor QR are nevoie de acces la cameră.</Text>
        <Pressable
          style={styles.buttonPrimary}
          onPress={permission.canAskAgain ? requestPermission : () => Linking.openSettings()}
        >
          <Text style={styles.buttonPrimaryText}>
            {permission.canAskAgain ? 'Permite camera' : 'Deschide setările'}
          </Text>
        </Pressable>
      </View>
    );
  }

  // conținutul scanat este o intrare nesigură: nu se deschide niciodată automat
  const looksLikeUrl = scanned && /^https?:\/\//i.test(scanned.data);

  const openLink = () => {
    Alert.alert('Deschizi linkul?', scanned.data, [
      { text: 'Nu', style: 'cancel' },
      { text: 'Da', onPress: () => Linking.openURL(scanned.data) },
    ]);
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        // după prima citire oprim ascultarea: altfel evenimentul s-ar repeta
        onBarcodeScanned={scanned ? undefined : ({ data, type }) => setScanned({ data, type })}
      />

      <View style={styles.result}>
        {scanned ? (
          <>
            <Text style={styles.resultLabel}>Conținut scanat:</Text>
            <Text style={styles.resultText} numberOfLines={5}>{scanned.data}</Text>
            {looksLikeUrl && (
              <Pressable style={styles.buttonPrimary} onPress={openLink}>
                <Text style={styles.buttonPrimaryText}>Deschide linkul</Text>
              </Pressable>
            )}
            <Pressable style={styles.buttonOutline} onPress={() => setScanned(null)}>
              <Text style={styles.buttonOutlineText}>Scanează din nou</Text>
            </Pressable>
          </>
        ) : (
          <Text style={styles.message}>Îndreaptă camera spre un cod QR.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  message: { textAlign: 'center', color: '#0B1F3A' },
  camera: { flex: 1 },
  result: { padding: 16, gap: 8 },
  resultLabel: { color: '#5A6B7B' },
  resultText: { fontSize: 16, fontWeight: '600', color: '#0B1F3A' },
  buttonPrimary: { backgroundColor: '#0B1F3A', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  buttonPrimaryText: { color: '#fff', fontWeight: 'bold' },
  buttonOutline: { borderWidth: 2, borderColor: '#0B1F3A', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  buttonOutlineText: { color: '#0B1F3A', fontWeight: 'bold' },
});