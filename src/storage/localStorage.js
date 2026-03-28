// src/storage/localStorage.js
// Handles all AsyncStorage operations for the MealFinder app

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  USER: '@mealfinder_user',
  FAVORITES: '@mealfinder_favorites',
  SETTINGS: '@mealfinder_settings',
  REGISTERED_USERS: '@mealfinder_registered_users',
};

// ─────────────────────────────────────────────
// AUTH / USER
// ─────────────────────────────────────────────

/**
 * Save the current logged-in user to AsyncStorage.
 * @param {Object} user - { username, email, password }
 */
export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
    return true;
  } catch (error) {
    console.error('Error saving user:', error);
    return false;
  }
};

/**
 * Get the currently saved user from AsyncStorage.
 * @returns {Object|null} user object or null
 */
export const getUser = async () => {
  try {
    const user = await AsyncStorage.getItem(KEYS.USER);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

/**
 * Remove the current user session (logout).
 */
export const removeUser = async () => {
  try {
    await AsyncStorage.removeItem(KEYS.USER);
    return true;
  } catch (error) {
    console.error('Error removing user:', error);
    return false;
  }
};

// ─────────────────────────────────────────────
// REGISTERED USERS (simulated backend)
// ─────────────────────────────────────────────

/**
 * Register a new user. Stores in a list of all registered users.
 * @param {Object} user - { username, email, password }
 * @returns {{ success: boolean, message: string }}
 */
export const registerUser = async (user) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.REGISTERED_USERS);
    const users = existing ? JSON.parse(existing) : [];

    const alreadyExists = users.find((u) => u.email === user.email);
    if (alreadyExists) {
      return { success: false, message: 'Email is already registered.' };
    }

    users.push(user);
    await AsyncStorage.setItem(KEYS.REGISTERED_USERS, JSON.stringify(users));
    return { success: true, message: 'Registration successful.' };
  } catch (error) {
    console.error('Error registering user:', error);
    return { success: false, message: 'Registration failed. Please try again.' };
  }
};

/**
 * Validate login credentials against stored registered users.
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, user: Object|null, message: string }}
 */
export const loginUser = async (email, password) => {
  try {
    const existing = await AsyncStorage.getItem(KEYS.REGISTERED_USERS);
    const users = existing ? JSON.parse(existing) : [];

    const match = users.find((u) => u.email === email && u.password === password);
    if (match) {
      return { success: true, user: match, message: 'Login successful.' };
    }
    return { success: false, user: null, message: 'Invalid email or password.' };
  } catch (error) {
    console.error('Error logging in:', error);
    return { success: false, user: null, message: 'Login failed. Please try again.' };
  }
};

// ─────────────────────────────────────────────
// FAVORITES
// ─────────────────────────────────────────────

/**
 * Get all saved favorite meals.
 * @returns {Array} Array of meal objects
 */
export const getFavorites = async () => {
  try {
    const favs = await AsyncStorage.getItem(KEYS.FAVORITES);
    return favs ? JSON.parse(favs) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

/**
 * Toggle a meal in/out of favorites.
 * @param {Object} meal - meal object from API
 * @returns {boolean} true if added, false if removed
 */
export const toggleFavorite = async (meal) => {
  try {
    const favs = await getFavorites();
    const index = favs.findIndex((f) => f.idMeal === meal.idMeal);

    if (index === -1) {
      favs.push(meal);
      await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs));
      return true; // added
    } else {
      favs.splice(index, 1);
      await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs));
      return false; // removed
    }
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return false;
  }
};

/**
 * Check if a meal is in favorites.
 * @param {string} mealId
 * @returns {boolean}
 */
export const isFavorite = async (mealId) => {
  try {
    const favs = await getFavorites();
    return favs.some((f) => f.idMeal === mealId);
  } catch (error) {
    return false;
  }
};

// ─────────────────────────────────────────────
// SETTINGS
// ─────────────────────────────────────────────

const DEFAULT_SETTINGS = {
  darkMode: false,
  notificationsEnabled: true,
  language: 'English',
  fontSize: 'Medium',
};

/**
 * Get app settings from AsyncStorage.
 * @returns {Object} settings object
 */
export const getSettings = async () => {
  try {
    const settings = await AsyncStorage.getItem(KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Error getting settings:', error);
    return DEFAULT_SETTINGS;
  }
};

/**
 * Save app settings to AsyncStorage.
 * @param {Object} settings
 */
export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

/**
 * Clear ALL app data (used for full logout/reset).
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([KEYS.USER, KEYS.FAVORITES, KEYS.SETTINGS]);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

export { KEYS };
