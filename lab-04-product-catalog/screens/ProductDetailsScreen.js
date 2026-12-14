import React, { useEffect, useState } from 'react';
import { Text, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';

export default function ProductDetailsScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error('Eroare server: ' + response.status);
        setProduct(await response.json()); // obiect direct, nu { products: [...] }
      } catch (e) {
        setError(e.message.startsWith('Eroare') ? e.message : 'Eroare: ' + e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]); // [id], nu []

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.line}>Categorie: {product.category}</Text>
      <Text style={styles.line}>Pret: ${product.price}</Text>
      <Text style={styles.line}>Rating: {product.rating} ★</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  error: { color: 'red', padding: 20, textAlign: 'center' },
  image: { width: '100%', height: 240 },
  title: { fontSize: 22, fontWeight: 'bold', marginVertical: 8 },
  line: { fontSize: 16, marginBottom: 4 },
  desc: { marginTop: 10, fontSize: 15, lineHeight: 22 },
});