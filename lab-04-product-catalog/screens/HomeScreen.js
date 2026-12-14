import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation, productCount, favoritesCount, loading }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catalog de produse</Text>
      <Text style={styles.info}>
        {loading ? 'Se încarcă catalogul...' : `Produse în catalog: ${productCount}`}
      </Text>

      <View style={styles.btn}>
        <Button title="Vezi produsele" onPress={() => navigation.navigate('ProductList')} />
      </View>
      <View style={styles.btn}>
        <Button
          title={`Favorite (${favoritesCount})`}
          onPress={() => navigation.navigate('Favorites')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  info: { fontSize: 16, textAlign: 'center', marginBottom: 24 },
  btn: { marginBottom: 12 },
});