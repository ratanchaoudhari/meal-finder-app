// src/screens/SettingsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { getSettings, saveSettings, removeUser, getUser } from '../storage/localStorage';

const SettingsScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    darkMode: false,
    notificationsEnabled: true,
    language: 'English',
    fontSize: 'Medium',
  });
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const [s, u] = await Promise.all([getSettings(), getUser()]);
    setSettings(s);
    setUser(u);
  };

  const updateSetting = async (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    await saveSettings(updated);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await removeUser();
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  const handleLanguageChange = () => {
    Alert.alert(
      'Select Language',
      '',
      ['English', 'Hindi', 'Spanish', 'French'].map((lang) => ({
        text: lang,
        onPress: () => updateSetting('language', lang),
      }))
    );
  };

  const handleFontSizeChange = () => {
    Alert.alert(
      'Select Font Size',
      '',
      ['Small', 'Medium', 'Large'].map((size) => ({
        text: size,
        onPress: () => updateSetting('fontSize', size),
      }))
    );
  };

  // ── Reusable row components ──────────────────

  const SettingRow = ({ icon, label, value, onPress, type = 'arrow' }) => (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={type === 'switch' ? 1 : 0.7}
    >
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onPress}
          trackColor={{ false: '#E0E0E0', true: '#FF6B35' }}
          thumbColor={value ? '#fff' : '#fff'}
        />
      ) : (
        <View style={styles.settingRight}>
          {value ? <Text style={styles.settingValue}>{value}</Text> : null}
          <Text style={styles.settingArrow}>›</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const SectionHeader = ({ title }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      {/* ── Screen Header ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>⚙️ Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Account Section ── */}
        <SectionHeader title="ACCOUNT" />
        <View style={styles.settingsCard}>
          <View style={styles.accountRow}>
            <View style={styles.accountAvatar}>
              <Text style={styles.accountAvatarText}>
                {user?.username ? user.username[0].toUpperCase() : '?'}
              </Text>
            </View>
            <View style={styles.accountInfo}>
              <Text style={styles.accountName}>{user?.username || 'Guest'}</Text>
              <Text style={styles.accountEmail}>{user?.email || 'Not logged in'}</Text>
            </View>
          </View>
        </View>

        {/* ── Appearance ── */}
        <SectionHeader title="APPEARANCE" />
        <View style={styles.settingsCard}>
          <SettingRow
            icon="🌙"
            label="Dark Mode"
            value={settings.darkMode}
            onPress={(v) => updateSetting('darkMode', v)}
            type="switch"
          />
          <View style={styles.divider} />
          <SettingRow
            icon="🔤"
            label="Font Size"
            value={settings.fontSize}
            onPress={handleFontSizeChange}
          />
        </View>

        {/* ── Notifications ── */}
        <SectionHeader title="NOTIFICATIONS" />
        <View style={styles.settingsCard}>
          <SettingRow
            icon="🔔"
            label="Enable Notifications"
            value={settings.notificationsEnabled}
            onPress={(v) => updateSetting('notificationsEnabled', v)}
            type="switch"
          />
          <View style={styles.divider} />
          <SettingRow
            icon="📳"
            label="Notification Settings"
            onPress={() => navigation.navigate('Notifications')}
          />
        </View>

        {/* ── General ── */}
        <SectionHeader title="GENERAL" />
        <View style={styles.settingsCard}>
          <SettingRow
            icon="🌐"
            label="Language"
            value={settings.language}
            onPress={handleLanguageChange}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="ℹ️"
            label="About MealFinder"
            onPress={() =>
              Alert.alert(
                'About MealFinder',
                'MealFinder v1.0.0\n\nBuilt with React Native & Expo.\nRecipes powered by TheMealDB API.'
              )
            }
          />
          <View style={styles.divider} />
          <SettingRow
            icon="⭐"
            label="Rate the App"
            onPress={() => Alert.alert('Thank you!', 'Rating feature coming soon.')}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="💬"
            label="Send Feedback"
            onPress={() => Alert.alert('Feedback', 'Feedback feature coming soon.')}
          />
        </View>

        {/* ── Privacy ── */}
        <SectionHeader title="PRIVACY" />
        <View style={styles.settingsCard}>
          <SettingRow
            icon="🔒"
            label="Privacy Policy"
            onPress={() => Alert.alert('Privacy Policy', 'Your data is stored locally on your device only.')}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="📋"
            label="Terms of Service"
            onPress={() => Alert.alert('Terms', 'MealFinder Terms of Service v1.0')}
          />
        </View>

        {/* ── Logout ── */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>🚪 Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>MealFinder v1.0.0 • Powered by TheMealDB</Text>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: '#FFF8F5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E8E0',
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#2D2D2D' },
  scroll: { paddingBottom: 20 },

  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 1.2,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },

  settingsCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },

  // Account
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  accountAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  accountAvatarText: { fontSize: 22, fontWeight: '700', color: '#fff' },
  accountInfo: { flex: 1 },
  accountName: { fontSize: 16, fontWeight: '700', color: '#2D2D2D' },
  accountEmail: { fontSize: 13, color: '#888', marginTop: 2 },

  // Setting rows
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  settingIcon: { fontSize: 20, marginRight: 12 },
  settingLabel: { fontSize: 15, color: '#2D2D2D', fontWeight: '500' },
  settingRight: { flexDirection: 'row', alignItems: 'center' },
  settingValue: { fontSize: 14, color: '#888', marginRight: 4 },
  settingArrow: { fontSize: 20, color: '#CCC', fontWeight: '300' },
  divider: { height: 1, backgroundColor: '#F5F5F5', marginLeft: 48 },

  // Logout
  logoutBtn: {
    backgroundColor: '#FDE8E8',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F5BEBE',
  },
  logoutBtnText: { color: '#E74C3C', fontWeight: '700', fontSize: 16 },

  versionText: { textAlign: 'center', color: '#bbb', fontSize: 12, marginTop: 20 },
});

export default SettingsScreen;
