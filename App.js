// App.js — MealFinder Entry Point
import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';

// Storage
import { getUser } from './src/storage/localStorage';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ── Bottom Tabs ───────────────────────────────────────────────────
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#F0E8E0',
        paddingBottom: 8,
        paddingTop: 6,
        height: 66,
      },
      tabBarActiveTintColor: '#FF6B35',
      tabBarInactiveTintColor: '#AAAAAA',
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: 2 },
    }}
  >
    <Tab.Screen
      name="HomeTab"
      component={HomeScreen}
      options={{
        tabBarLabel: 'Discover',
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: focused ? 24 : 20 }}>🏠</Text>
        ),
      }}
    />
    <Tab.Screen
      name="FavoritesTab"
      component={FavoritesScreen}
      options={{
        tabBarLabel: 'Favorites',
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: focused ? 24 : 20 }}>❤️</Text>
        ),
      }}
    />
    <Tab.Screen
      name="SettingsTab"
      component={SettingsTabStack}
      options={{
        tabBarLabel: 'Settings',
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: focused ? 24 : 20 }}>⚙️</Text>
        ),
      }}
    />
  </Tab.Navigator>
);

// Settings has its own stack so Notifications is a sub-screen
const SettingsTabStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="SettingsMain" component={SettingsScreen} />
    <Stack.Screen name="Notifications" component={NotificationsScreen} />
  </Stack.Navigator>
);

// ── Root App ──────────────────────────────────────────────────────
export default function App() {
  const [initialRoute, setInitialRoute] = useState(null); // null = loading

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const user = await getUser();
    setInitialRoute(user ? 'MainTabs' : 'Login');
  };

  if (!initialRoute) {
    return (
      <View style={styles.splash}>
        <Text style={styles.splashLogo}>🍽️</Text>
        <Text style={styles.splashText}>MealFinder</Text>
        <ActivityIndicator color="#FF6B35" style={{ marginTop: 20 }} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
          {/* Auth */}
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />

          {/* Main App (tabs + nested stacks) */}
          <Stack.Screen name="MainTabs" component={MainTabs} />

          {/* Detail Screen — accessible from Home and Favorites */}
          <Stack.Screen name="Detail" component={DetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: '#FFF8F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: { fontSize: 72, marginBottom: 12 },
  splashText: { fontSize: 32, fontWeight: '800', color: '#FF6B35', letterSpacing: 2 },
});
