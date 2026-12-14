import React, { useState } from 'react';
import {
  View, Text, FlatList, Image, TextInput, Pressable,
  ActivityIndicator, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductListScreen({
  navigation, products, loading, error, favoriteIds, toggleFavorite,
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toate');

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  // valori derivate, calculate la fiecare randare (nu sunt state)
  const categories = ['Toate', ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter(
    (p) =>
      (selectedCategory === 'Toate' || p.category === selectedCategory) &&
      p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <Pressable style={styles.favButton} onPress={() => navigation.navigate('Favorites')}>
        <Ionicons name="heart" size={18} color="#fff" />
        <Text style={styles.favButtonText}> Favorite ({favoriteIds.length})</Text>
      </Pressable>

      <TextInput
        style={styles.search}
        placeholder="Caută produs..."
        value={query}
        onChangeText={setQuery}
      />

      <View style={styles.categoryWrapper}>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(c) => c}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.chip, item === selectedCategory && styles.chipActive]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={item === selectedCategory ? styles.chipTextActive : styles.chipText}>
                {item}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={<Text style={styles.empty}>Nu există rezultate.</Text>}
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
              <Ionicons
                name={favoriteIds.includes(item.id) ? 'heart' : 'heart-outline'}
                size={22}
                color="#B0392F"
              />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  error: { color: 'red', padding: 20, textAlign: 'center' },
  empty: { textAlign: 'center', marginTop: 30, color: '#666' },
  favButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#B0392F', margin: 10, padding: 10, borderRadius: 8,
  },
  favButtonText: { color: '#fff', fontWeight: 'bold' },
  search: {
    borderWidth: 1, borderColor: '#aaa', borderRadius: 8,
    marginHorizontal: 10, padding: 8,
  },
  categoryWrapper: { height: 48, marginTop: 8 },
  chip: {
    paddingHorizontal: 14, justifyContent: 'center', height: 36,
    borderRadius: 18, borderWidth: 1, borderColor: '#aaa', marginHorizontal: 4,
  },
  chipActive: { backgroundColor: '#222', borderColor: '#222' },
  chipText: { color: '#222' },
  chipTextActive: { color: '#fff' },
  row: {
    flexDirection: 'row', alignItems: 'center', padding: 10,
    borderBottomWidth: 1, borderColor: '#eee',
  },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  thumb: { width: 56, height: 56, marginRight: 12 },
  name: { fontWeight: 'bold' },
});