// src/screens/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  StatusBar,
  Alert,
} from 'react-native';
import { getHomeMeals, searchMealsByName } from '../api/mealApi';
import { toggleFavorite, getFavorites } from '../storage/localStorage';

const HomeScreen = ({ navigation }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [searching, setSearching] = useState(false);

  // ── Load data ────────────────────────────────
  const loadMeals = useCallback(async () => {
    try {
      const data = await getHomeMeals();
      setMeals(data);
    } catch {
      Alert.alert('Error', 'Failed to load meals. Check your internet connection.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const loadFavorites = useCallback(async () => {
    const favs = await getFavorites();
    setFavorites(favs.map((f) => f.idMeal));
  }, []);

  useEffect(() => {
    loadMeals();
    loadFavorites();
  }, []);

  // Re-load favorites when navigating back to this screen
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadFavorites();
    });
    return unsubscribe;
  }, [navigation]);

  // ── Search ───────────────────────────────────
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadMeals();
      return;
    }
    setSearching(true);
    try {
      const results = await searchMealsByName(searchQuery.trim());
      setMeals(results);
    } catch {
      Alert.alert('Error', 'Search failed. Try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    loadMeals();
  };

  // ── Favorites ────────────────────────────────
  const handleToggleFavorite = async (meal) => {
    const added = await toggleFavorite(meal);
    setFavorites((prev) =>
      added ? [...prev, meal.idMeal] : prev.filter((id) => id !== meal.idMeal)
    );
  };

  // ── Refresh ──────────────────────────────────
  const onRefresh = () => {
    setRefreshing(true);
    loadMeals();
  };

  // ── Render item ──────────────────────────────
  const renderMealCard = ({ item }) => {
    const isFav = favorites.includes(item.idMeal);
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Detail', { mealId: item.idMeal })}
        activeOpacity={0.85}
      >
        <Image source={{ uri: item.strMealThumb }} style={styles.cardImage} />
        <View style={styles.cardOverlay} />
        <TouchableOpacity
          style={styles.favButton}
          onPress={() => handleToggleFavorite(item)}
        >
          <Text style={styles.favIcon}>{isFav ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={2}>{item.strMeal}</Text>
          {item.strCategory && (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{item.strCategory}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF8F5" />

      {/* ── App Header / Logo ── */}
      <View style={styles.header}>
        <Text style={styles.logo}>🍽️</Text>
        <Text style={styles.logoText}>MealFinder</Text>
        <Text style={styles.logoTagline}>Discover · Cook · Enjoy</Text>
      </View>

      {/* ── Search Bar ── */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search meals..."
          placeholderTextColor="#aaa"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={handleClearSearch} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={handleSearch} style={styles.searchBtn}>
          {searching ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.searchBtnText}>🔍</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Section Title ── */}
      <Text style={styles.sectionTitle}>
        {searchQuery && meals.length > 0
          ? `Results for "${searchQuery}"`
          : 'Popular Meals'}
      </Text>

      {/* ── Content ── */}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#FF6B35" />
          <Text style={styles.loadingText}>Fetching delicious meals...</Text>
        </View>
      ) : meals.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.emptyIcon}>😕</Text>
          <Text style={styles.emptyText}>No meals found.</Text>
          <TouchableOpacity onPress={handleClearSearch} style={styles.retryBtn}>
            <Text style={styles.retryBtnText}>Show All Meals</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderMealCard}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF6B35" />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F5' },

  // Header / Logo
  header: {
    alignItems: 'center',
    paddingTop: 52,
    paddingBottom: 16,
    backgroundColor: '#FFF8F5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E8E0',
  },
  logo: { fontSize: 36 },
  logoText: { fontSize: 26, fontWeight: '800', color: '#FF6B35', letterSpacing: 1 },
  logoTagline: { fontSize: 11, color: '#aaa', letterSpacing: 2, marginTop: 2 },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    paddingLeft: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  searchInput: { flex: 1, fontSize: 15, color: '#2D2D2D', paddingVertical: 12 },
  clearBtn: { paddingHorizontal: 10 },
  clearBtnText: { color: '#aaa', fontSize: 15 },
  searchBtn: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  searchBtnText: { fontSize: 18 },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    marginHorizontal: 16,
    marginBottom: 8,
  },

  // List
  list: { paddingHorizontal: 12, paddingBottom: 24 },
  row: { justifyContent: 'space-between', marginBottom: 12 },

  // Card
  card: {
    flex: 0.48,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardImage: { width: '100%', height: 130 },
  cardOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  favButton: { position: 'absolute', top: 8, right: 8 },
  favIcon: { fontSize: 20 },
  cardContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 8 },
  cardTitle: { color: '#fff', fontWeight: '700', fontSize: 13, lineHeight: 17 },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FF6B35',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  categoryText: { color: '#fff', fontSize: 10, fontWeight: '600' },

  // States
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  loadingText: { color: '#888', marginTop: 12, fontSize: 14 },
  emptyIcon: { fontSize: 48, marginBottom: 8 },
  emptyText: { fontSize: 16, color: '#888', marginBottom: 16 },
  retryBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryBtnText: { color: '#fff', fontWeight: '600' },
});

export default HomeScreen;
