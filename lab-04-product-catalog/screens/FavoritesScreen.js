import React from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function FavoritesScreen({ navigation, products, favoriteIds, toggleFavorite }) {
  // valoare derivată, nu state separat
  const favorites = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={<Text style={styles.empty}>Nu ai produse favorite încă.</Text>}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Pressable
            style={styles.rowMain}
            onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
          >
            <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.title}</Text>
              <Text>${item.price}</Text>
            </View>
          </Pressable>

          <Pressable hitSlop={10} onPress={() => toggleFavorite(item.id)}>
            <Ionicons name="heart" size={22} color="#B0392F" />
          </Pressable>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: { textAlign: 'center', marginTop: 30, color: '#666' },
  row: {
    flexDirection: 'row', alignItems: 'center', padding: 10,
    borderBottomWidth: 1, borderColor: '#eee',
  },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  thumb: { width: 56, height: 56, marginRight: 12 },
  name: { fontWeight: 'bold' },
});