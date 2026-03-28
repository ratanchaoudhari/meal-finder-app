// src/api/mealApi.js
// API integration with TheMealDB (https://www.themealdb.com/api.php)
// Free public API — no key required

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// ─────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────
const fetchJSON = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API fetch error:', error);
    throw error;
  }
};

// ─────────────────────────────────────────────
// MEALS
// ─────────────────────────────────────────────

/**
 * Search meals by name.
 * @param {string} query - Search term
 * @returns {Array} Array of meal objects
 */
export const searchMealsByName = async (query) => {
  const data = await fetchJSON(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
  return data.meals || [];
};

/**
 * Get a random meal.
 * @returns {Object|null} Single meal object
 */
export const getRandomMeal = async () => {
  const data = await fetchJSON(`${BASE_URL}/random.php`);
  return data.meals ? data.meals[0] : null;
};

/**
 * Get meal details by ID.
 * @param {string} id - Meal ID
 * @returns {Object|null} Single meal object with full details
 */
export const getMealById = async (id) => {
  const data = await fetchJSON(`${BASE_URL}/lookup.php?i=${id}`);
  return data.meals ? data.meals[0] : null;
};

/**
 * Get all meal categories.
 * @returns {Array} Array of category objects
 */
export const getMealCategories = async () => {
  const data = await fetchJSON(`${BASE_URL}/categories.php`);
  return data.categories || [];
};

/**
 * Filter meals by category.
 * @param {string} category - Category name
 * @returns {Array} Array of meals in that category
 */
export const getMealsByCategory = async (category) => {
  const data = await fetchJSON(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals || [];
};

/**
 * Filter meals by area/cuisine.
 * @param {string} area - Area name (e.g., 'Indian', 'Italian')
 * @returns {Array} Array of meals from that area
 */
export const getMealsByArea = async (area) => {
  const data = await fetchJSON(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
  return data.meals || [];
};

/**
 * Get all available areas/cuisines.
 * @returns {Array} Array of area strings
 */
export const getAllAreas = async () => {
  const data = await fetchJSON(`${BASE_URL}/list.php?a=list`);
  return data.meals || [];
};

/**
 * Get a list of meals for the home screen.
 * Fetches meals from multiple popular categories and returns a combined list.
 * @returns {Array} Array of meal objects
 */
export const getHomeMeals = async () => {
  try {
    // Fetch from popular categories to populate the home screen
    const [indian, italian, chinese] = await Promise.all([
      getMealsByCategory('Chicken'),
      getMealsByCategory('Seafood'),
      getMealsByCategory('Vegetarian'),
    ]);

    const combined = [...(indian || []), ...(italian || []), ...(chinese || [])];
    // Remove duplicates by idMeal
    const unique = combined.filter(
      (meal, index, self) => index === self.findIndex((m) => m.idMeal === meal.idMeal)
    );
    return unique.slice(0, 30); // limit to 30 for performance
  } catch (error) {
    console.error('Error fetching home meals:', error);
    return [];
  }
};

/**
 * Parse ingredient list from a meal detail object.
 * TheMealDB stores ingredients as strIngredient1..20 and strMeasure1..20.
 * @param {Object} meal - Full meal detail object
 * @returns {Array} Array of { ingredient, measure } objects
 */
export const parseIngredients = (meal) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure ? measure.trim() : '',
      });
    }
  }
  return ingredients;
};
