import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

const Stack = createNativeStackNavigator();

const LIST_URL =
  'https://dummyjson.com/products?limit=0&select=title,price,thumbnail,category&sortBy=title&order=asc';

export default function ProductStack() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(LIST_URL);
        if (!response.ok) throw new Error('Eroare server: ' + response.status);
        const data = await response.json();
        setProducts(data.products);
      } catch (e) {
        setError(e.message.startsWith('Eroare') ? e.message : 'Eroare: ' + e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" options={{ title: 'Acasă' }}>
        {(props) => (
          <HomeScreen
            {...props}
            productCount={products.length}
            favoritesCount={favoriteIds.length}
            loading={loading}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ProductList" options={{ title: 'Produse' }}>
        {(props) => (
          <ProductListScreen
            {...props}
            products={products}
            loading={loading}
            error={error}
            favoriteIds={favoriteIds}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: 'Detalii' }}
      />

      <Stack.Screen name="Favorites" options={{ title: 'Favorite' }}>
        {(props) => (
          <FavoritesScreen
            {...props}
            products={products}
            favoriteIds={favoriteIds}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}