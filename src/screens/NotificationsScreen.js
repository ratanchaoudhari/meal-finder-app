// src/screens/NotificationsScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
  ScrollView,
  Platform,
} from 'react-native';
import * as Notifications from 'expo-notifications';

// ── Configure how notifications appear when app is in foreground ──
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

const NotificationsScreen = ({ navigation }) => {
  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [expoPushToken, setExpoPushToken] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [dailyReminder, setDailyReminder] = useState(false);
  const [newRecipeAlert, setNewRecipeAlert] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Register for push notifications on mount
    registerForPushNotifications();

    // Listener: fires when a notification is received while app is foregrounded
    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      const { title, body } = notification.request.content;
      setNotifications((prev) => [
        { id: notification.request.identifier, title, body, time: new Date().toLocaleTimeString() },
        ...prev,
      ]);
    });

    // Listener: fires when user taps on a notification
    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log('Notification tapped:', response);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  // ── Request permission & get Expo push token ──
  const registerForPushNotifications = async () => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      setPermissionStatus(finalStatus);

      if (finalStatus !== 'granted') return;

      // Get Expo push token (works on physical devices)
      if (Platform.OS !== 'web') {
        try {
          const tokenData = await Notifications.getExpoPushTokenAsync();
          setExpoPushToken(tokenData.data);
        } catch (e) {
          // On simulator, this may fail — that's expected
          setExpoPushToken('(Available on physical device)');
        }
      }

      // Android channel setup
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'MealFinder Notifications',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF6B35',
        });
      }
    } catch (error) {
      console.error('Error registering for notifications:', error);
    }
  };

  // ── Send an immediate local test notification ──
  const sendTestNotification = async () => {
    if (permissionStatus !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Please grant notification permissions to send test notifications.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Grant Permission', onPress: registerForPushNotifications },
        ]
      );
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🍽️ MealFinder Alert!',
        body: "Today's pick: Butter Chicken with Naan. Tap to view the recipe!",
        data: { screen: 'Home' },
        sound: true,
        badge: 1,
      },
      trigger: null, // null = send immediately
    });

    Alert.alert('✅ Success', 'Test notification sent! Check your notification tray.');
  };

  // ── Schedule a daily reminder notification ──
  const scheduleDailyReminder = async (enabled) => {
    setDailyReminder(enabled);
    if (enabled) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🍴 Time to Cook!',
          body: "Check today's featured recipe on MealFinder.",
          sound: true,
        },
        trigger: {
          hour: 18,
          minute: 0,
          repeats: true,
        },
      });
      Alert.alert('Daily Reminder Set', 'You will get a reminder every day at 6:00 PM.');
    } else {
      await Notifications.cancelAllScheduledNotificationsAsync();
      Alert.alert('Reminder Cancelled', 'Daily reminder has been turned off.');
    }
  };

  // ── Dismiss all notifications ──
  const dismissAll = async () => {
    await Notifications.dismissAllNotificationsAsync();
    setNotifications([]);
    Alert.alert('Cleared', 'All notifications dismissed.');
  };

  // ── Permission Status Label ──
  const getStatusLabel = () => {
    switch (permissionStatus) {
      case 'granted': return { label: 'Granted ✅', color: '#27AE60' };
      case 'denied': return { label: 'Denied ❌', color: '#E74C3C' };
      default: return { label: 'Not Determined ⏳', color: '#F39C12' };
    }
  };
  const statusInfo = getStatusLabel();

  return (
    <View style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🔔 Notifications</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Permission Status ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Permission Status</Text>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Notification Access:</Text>
            <Text style={[styles.statusValue, { color: statusInfo.color }]}>
              {statusInfo.label}
            </Text>
          </View>
          {expoPushToken ? (
            <View style={styles.tokenBox}>
              <Text style={styles.tokenLabel}>Push Token:</Text>
              <Text style={styles.tokenValue} numberOfLines={2}>{expoPushToken}</Text>
            </View>
          ) : null}
          {permissionStatus !== 'granted' && (
            <TouchableOpacity style={styles.grantBtn} onPress={registerForPushNotifications}>
              <Text style={styles.grantBtnText}>Grant Permission</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ── Notification Preferences ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Preferences</Text>

          <View style={styles.prefRow}>
            <View style={styles.prefLeft}>
              <Text style={styles.prefIcon}>🌅</Text>
              <View>
                <Text style={styles.prefLabel}>Daily Recipe Reminder</Text>
                <Text style={styles.prefSubLabel}>Every day at 6:00 PM</Text>
              </View>
            </View>
            <Switch
              value={dailyReminder}
              onValueChange={scheduleDailyReminder}
              trackColor={{ false: '#E0E0E0', true: '#FF6B35' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.prefRow}>
            <View style={styles.prefLeft}>
              <Text style={styles.prefIcon}>🆕</Text>
              <View>
                <Text style={styles.prefLabel}>New Recipe Alerts</Text>
                <Text style={styles.prefSubLabel}>When new recipes are added</Text>
              </View>
            </View>
            <Switch
              value={newRecipeAlert}
              onValueChange={setNewRecipeAlert}
              trackColor={{ false: '#E0E0E0', true: '#FF6B35' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.prefRow}>
            <View style={styles.prefLeft}>
              <Text style={styles.prefIcon}>📰</Text>
              <View>
                <Text style={styles.prefLabel}>Weekly Digest</Text>
                <Text style={styles.prefSubLabel}>Top meals of the week</Text>
              </View>
            </View>
            <Switch
              value={weeklyDigest}
              onValueChange={setWeeklyDigest}
              trackColor={{ false: '#E0E0E0', true: '#FF6B35' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* ── Test Notification ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Test Notifications</Text>
          <Text style={styles.testDescription}>
            Send a test notification to verify that notifications are working correctly on your device.
          </Text>
          <TouchableOpacity style={styles.testBtn} onPress={sendTestNotification}>
            <Text style={styles.testBtnText}>🚀 Send Test Notification</Text>
          </TouchableOpacity>
        </View>

        {/* ── Recent Notifications (in-app) ── */}
        {notifications.length > 0 && (
          <View style={styles.card}>
            <View style={styles.recentHeader}>
              <Text style={styles.cardTitle}>Recent (This Session)</Text>
              <TouchableOpacity onPress={dismissAll}>
                <Text style={styles.clearText}>Clear All</Text>
              </TouchableOpacity>
            </View>
            {notifications.map((n) => (
              <View key={n.id} style={styles.notifItem}>
                <Text style={styles.notifItemTitle}>{n.title}</Text>
                <Text style={styles.notifItemBody}>{n.body}</Text>
                <Text style={styles.notifItemTime}>{n.time}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#FFF8F5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E8E0',
  },
  backBtn: { marginRight: 12 },
  backBtnText: { fontSize: 22, color: '#FF6B35', fontWeight: '700' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#2D2D2D' },

  scroll: { padding: 16 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#2D2D2D', marginBottom: 12 },

  // Permission
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusLabel: { fontSize: 14, color: '#555' },
  statusValue: { fontSize: 14, fontWeight: '700' },
  tokenBox: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  tokenLabel: { fontSize: 12, color: '#888', marginBottom: 4 },
  tokenValue: { fontSize: 11, color: '#555', fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
  grantBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  grantBtnText: { color: '#fff', fontWeight: '700' },

  // Preferences
  prefRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 },
  prefLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  prefIcon: { fontSize: 22, marginRight: 12 },
  prefLabel: { fontSize: 14, fontWeight: '600', color: '#2D2D2D' },
  prefSubLabel: { fontSize: 12, color: '#888', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F5F5F5', marginVertical: 10 },

  // Test
  testDescription: { fontSize: 13, color: '#888', lineHeight: 20, marginBottom: 14 },
  testBtn: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 3,
  },
  testBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  // Recent
  recentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  clearText: { color: '#E74C3C', fontWeight: '600', fontSize: 13 },
  notifItem: {
    backgroundColor: '#FFF8F5',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#FF6B35',
  },
  notifItemTitle: { fontSize: 14, fontWeight: '700', color: '#2D2D2D' },
  notifItemBody: { fontSize: 13, color: '#555', marginTop: 2 },
  notifItemTime: { fontSize: 11, color: '#aaa', marginTop: 4 },
});

export default NotificationsScreen;
