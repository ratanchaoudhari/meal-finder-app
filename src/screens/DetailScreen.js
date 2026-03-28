// src/screens/DetailScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Linking,
  Alert,
} from 'react-native';
import { getMealById, parseIngredients } from '../api/mealApi';
import { toggleFavorite, isFavorite } from '../storage/localStorage';

const DetailScreen = ({ route, navigation }) => {
  const { mealId } = route.params;

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    loadMealDetail();
  }, [mealId]);

  const loadMealDetail = async () => {
    try {
      const data = await getMealById(mealId);
      setMeal(data);
      if (data) {
        const fav = await isFavorite(data.idMeal);
        setFavorite(fav);
      }
    } catch {
      Alert.alert('Error', 'Failed to load meal details.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!meal) return;
    const added = await toggleFavorite(meal);
    setFavorite(added);
  };

  const handleWatchVideo = () => {
    if (meal?.strYoutube) {
      Linking.openURL(meal.strYoutube).catch(() =>
        Alert.alert('Error', 'Unable to open the video link.')
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading meal details...</Text>
      </View>
    );
  }

  if (!meal) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Meal not found.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const ingredients = parseIngredients(meal);

  return (
    <View style={styles.container}>
      {/* ── Custom Navigation Header ── */}
      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleToggleFavorite} style={styles.favHeaderBtn}>
          <Text style={styles.favHeaderIcon}>{favorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* ── Hero Image ── */}
        <Image source={{ uri: meal.strMealThumb }} style={styles.heroImage} />

        {/* ── Meal Name + Meta ── */}
        <View style={styles.section}>
          <Text style={styles.mealName}>{meal.strMeal}</Text>
          <View style={styles.metaRow}>
            {meal.strCategory && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>🍴 {meal.strCategory}</Text>
              </View>
            )}
            {meal.strArea && (
              <View style={[styles.badge, styles.badgeArea]}>
                <Text style={styles.badgeText}>🌍 {meal.strArea}</Text>
              </View>
            )}
          </View>
        </View>

        {/* ── Ingredients ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <View style={styles.ingredientsGrid}>
            {ingredients.map((item, index) => (
              <View key={index} style={styles.ingredientItem}>
                <Text style={styles.ingredientBullet}>•</Text>
                <Text style={styles.ingredientText}>
                  <Text style={styles.ingredientMeasure}>{item.measure} </Text>
                  {item.ingredient}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── Instructions ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructions}>{meal.strInstructions}</Text>
        </View>

        {/* ── Watch Video ── */}
        {meal.strYoutube ? (
          <TouchableOpacity style={styles.videoBtn} onPress={handleWatchVideo}>
            <Text style={styles.videoBtnText}>▶ Watch on YouTube</Text>
          </TouchableOpacity>
        ) : null}

        {/* ── Tags ── */}
        {meal.strTags ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tags</Text>
            <View style={styles.tagsRow}>
              {meal.strTags.split(',').map((tag, i) => (
                <View key={i} style={styles.tag}>
                  <Text style={styles.tagText}>{tag.trim()}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F5' },

  // Navigation Header
  navHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
    backgroundColor: '#FFF8F5',
    zIndex: 10,
  },
  backButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  favHeaderBtn: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  favHeaderIcon: { fontSize: 22 },

  scroll: { paddingBottom: 24 },

  // Hero image
  heroImage: { width: '100%', height: 260, resizeMode: 'cover' },

  // Section
  section: { paddingHorizontal: 20, paddingTop: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B35',
    paddingLeft: 10,
  },

  // Name + badges
  mealName: { fontSize: 24, fontWeight: '800', color: '#2D2D2D', marginBottom: 10, lineHeight: 30 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badge: {
    backgroundColor: '#FF6B35',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginRight: 8,
    marginBottom: 4,
  },
  badgeArea: { backgroundColor: '#2D9CDB' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },

  // Ingredients
  ingredientsGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    marginBottom: 8,
    paddingRight: 8,
  },
  ingredientBullet: { color: '#FF6B35', fontWeight: '700', marginRight: 4, fontSize: 16 },
  ingredientText: { flex: 1, fontSize: 13, color: '#555', lineHeight: 18 },
  ingredientMeasure: { color: '#FF6B35', fontWeight: '600' },

  // Instructions
  instructions: { fontSize: 14, color: '#555', lineHeight: 22 },

  // Video button
  videoBtn: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#E74C3C',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  videoBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  // Tags
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: '#F0E8E0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: { color: '#FF6B35', fontSize: 12, fontWeight: '600' },

  // States
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#888', marginTop: 12 },
  errorText: { fontSize: 16, color: '#888', marginBottom: 16 },
  backBtn: { backgroundColor: '#FF6B35', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
  backBtnText: { color: '#fff', fontWeight: '600' },
});

export default DetailScreen;
