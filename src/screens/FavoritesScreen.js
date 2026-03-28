// src/screens/FavoritesScreen.js
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getFavorites, getUser, toggleFavorite } from '../storage/localStorage';

const FavoritesScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);

  // Reload every time screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const [favs, userData] = await Promise.all([getFavorites(), getUser()]);
    setFavorites(favs);
    setUser(userData);
  };

  const handleRemoveFavorite = async (meal) => {
    Alert.alert(
      'Remove Favorite',
      `Remove "${meal.strMeal}" from favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await toggleFavorite(meal);
            setFavorites((prev) => prev.filter((f) => f.idMeal !== meal.idMeal));
          },
        },
      ]
    );
  };

  const renderFavoriteCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detail', { mealId: item.idMeal })}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>{item.strMeal}</Text>
        {item.strCategory && (
          <Text style={styles.cardCategory}>{item.strCategory}</Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => handleRemoveFavorite(item)}
      >
        <Text style={styles.removeIcon}>❤️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* ── Profile Header ── */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {user?.username ? user.username[0].toUpperCase() : '?'}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.username || 'Guest'}</Text>
        <Text style={styles.userEmail}>{user?.email || ''}</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
        </View>
      </View>

      {/* ── Favorites List ── */}
      <Text style={styles.sectionTitle}>My Favorite Meals</Text>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🤍</Text>
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptySubtitle}>Tap the heart icon on any meal to save it here.</Text>
          <TouchableOpacity
            style={styles.exploreBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.exploreBtnText}>Explore Meals</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderFavoriteCard}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F5' },

  // Profile Header
  profileHeader: {
    alignItems: 'center',
    paddingTop: 52,
    paddingBottom: 20,
    backgroundColor: '#FF6B35',
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#FF6B35' },
  userName: { fontSize: 20, fontWeight: '700', color: '#fff' },
  userEmail: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statsRow: { flexDirection: 'row', marginTop: 14 },
  statItem: { alignItems: 'center', paddingHorizontal: 20 },
  statNumber: { fontSize: 22, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 10,
  },

  // List
  list: { paddingHorizontal: 16, paddingBottom: 24 },

  // Card
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardImage: { width: 90, height: 90 },
  cardContent: { flex: 1, padding: 12, justifyContent: 'center' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#2D2D2D', lineHeight: 20 },
  cardCategory: { fontSize: 12, color: '#FF6B35', marginTop: 4, fontWeight: '500' },
  removeBtn: { justifyContent: 'center', paddingHorizontal: 14 },
  removeIcon: { fontSize: 22 },

  // Empty state
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  emptyIcon: { fontSize: 56, marginBottom: 12 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#2D2D2D', marginBottom: 6 },
  emptySubtitle: { fontSize: 14, color: '#888', textAlign: 'center', paddingHorizontal: 40 },
  exploreBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 20,
  },
  exploreBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default FavoritesScreen;
