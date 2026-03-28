# 🍽️ MealFinder — React Native Mobile App

A full-featured recipe discovery mobile application built with **React Native** and **Expo**. MealFinder allows users to discover, search, and save meal recipes sourced from the free [TheMealDB API](https://www.themealdb.com/api.php).

---

## 📱 App Features

| Feature | Details |
|---|---|
| **Authentication** | Signup + Login with local AsyncStorage validation |
| **Home Screen** | Fetches & displays meal cards from TheMealDB API with logo |
| **Detail Screen** | Full meal info: ingredients, instructions, YouTube link |
| **Favorites** | Heart icon toggle; persisted via AsyncStorage |
| **Settings Menu** | Accessible via ⚙️ tab; multiple configurable options |
| **Notifications** | expo-notifications: permission, preferences, test trigger |
| **Local Storage** | AsyncStorage for auth, favorites, and settings |
| **External API** | TheMealDB — no API key required |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app (on iOS/Android device or use an emulator)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/meal-finder-app.git
cd meal-finder-app

# 2. Install dependencies
npm install

# 3. Start the Expo development server
npx expo start

# 4. Scan the QR code with Expo Go (Android) or Camera (iOS)
```

---

## 📁 Project Structure

```
MealFinderApp/
├── App.js                          # Root entry point + auth routing
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
├── babel.config.js
├── user-stories.md                 # All 9 user stories
│
└── src/
    ├── screens/
    │   ├── LoginScreen.js          # Login (email + password + signup link)
    │   ├── SignupScreen.js         # Signup (username + email + password)
    │   ├── HomeScreen.js           # Home with logo header + API meal list
    │   ├── DetailScreen.js         # Full meal detail + navigation icon
    │   ├── FavoritesScreen.js      # Saved favorites + profile
    │   ├── SettingsScreen.js       # Settings menu + all options
    │   └── NotificationsScreen.js  # Push notification config + test
    │
    ├── navigation/
    │   └── AppNavigator.js         # Stack + Tab navigation setup
    │
    ├── storage/
    │   └── localStorage.js         # AsyncStorage: auth, favorites, settings
    │
    └── api/
        └── mealApi.js              # TheMealDB API integration
```

---

## 📸 Required Screenshots Guide

After running the app, take the following screenshots:

### 1. `figma-evidence1.png`
> Create in Figma: Login, Registration, Home, Detail, Favorites/Profile screens

### 2. `figma-evidence2.png`
> Create in Figma: API integration screen, settings menu, settings screen, notifications screen

### 3. `signup_screen_evidence.png`
> Screenshot of SignupScreen — shows username, email, password fields + Sign Up button + login link

### 4. `signup_error.png`
> Screenshot of SignupScreen — enter an already-registered email to trigger the error banner

### 5. `login_screen_evidence.png`
> Screenshot of LoginScreen — shows email, password fields + Log In button + sign up link

### 6. `login_error.png`
> Screenshot of LoginScreen — enter wrong credentials to show the red error banner

### 7. `home-screen-evidence.png`
> Screenshot of HomeScreen — shows 🍽️ MealFinder logo in the header + meal cards grid

### 8. `evidence-detail-navigation.png`
> Screenshot of HomeScreen — shows any meal card (the tap target = navigation icon to detail)

### 9. `evidence-detail-screen.png`
> Screenshot of DetailScreen — shows meal name, image, ingredients, instructions

### 10. `evidence-persistence.png`
> Screenshot of AsyncStorage (use Expo DevTools or React Native Debugger to view storage) showing stored keys like `@mealfinder_favorites`

### 11. `evidence-integrateScreen-persistence.png`
> Screenshot of Favorites screen showing a saved meal + AsyncStorage showing it stored

### 12. `evidence-api-ux.png`
> Screenshot of HomeScreen showing the fetched meal cards from TheMealDB API

### 13. `evidence-menu-icon.png`
> Screenshot showing the ⚙️ Settings tab icon in the bottom navigation bar

### 14. `evidence-menu-items.png`
> Screenshot of SettingsScreen showing all menu items (Account, Appearance, Notifications, General, Privacy, Logout)

### 15. `evidence-settings-screen.png`
> Full screenshot of the SettingsScreen

### 16. `evidence-notification-configure.png`
> Screenshot of NotificationsScreen showing permission status and preferences toggles

### 17. `evidence-notification-alert.png`
> Screenshot of the triggered test notification alert (shown on device)

---

## 🔗 Key File Links for Submission

| Task | File |
|---|---|
| Signup Implementation | `src/screens/SignupScreen.js` |
| Login Implementation | `src/screens/LoginScreen.js` |
| Home Screen | `src/screens/HomeScreen.js` |
| Detail Screen | `src/screens/DetailScreen.js` |
| Local Storage | `src/storage/localStorage.js` |
| API Integration | `src/api/mealApi.js` |
| Settings Menu | `src/screens/SettingsScreen.js` |
| Settings Screen | `src/screens/SettingsScreen.js` |
| Notifications | `src/screens/NotificationsScreen.js` |
| User Stories | `user-stories.md` |

---

## 🌐 External API

**TheMealDB** — [https://www.themealdb.com/api.php](https://www.themealdb.com/api.php)

- Free, public API — no key required
- Endpoints used:
  - `GET /filter.php?c={category}` — filter meals by category
  - `GET /search.php?s={name}` — search meals by name
  - `GET /lookup.php?i={id}` — get full meal details
  - `GET /categories.php` — get all categories
  - `GET /random.php` — get a random meal

---

## 💾 Local Storage Keys

| Key | Purpose |
|---|---|
| `@mealfinder_user` | Currently logged-in user session |
| `@mealfinder_registered_users` | All registered users (simulated backend) |
| `@mealfinder_favorites` | Saved favorite meals |
| `@mealfinder_settings` | App settings (dark mode, language, etc.) |

---

## 📦 Tech Stack

- **React Native** + **Expo** (~50)
- **React Navigation** v6 (Stack + Bottom Tabs)
- **AsyncStorage** — local persistence
- **expo-notifications** — push notifications
- **TheMealDB API** — meal data source

---

## 👤 Author

Your Name — Final Project Submission
