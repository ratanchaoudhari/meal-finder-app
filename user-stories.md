# MealFinder App – User Stories

## User Story 1: User Registration
**As a** new user,  
**I want to** create an account using my username, email, and password,  
**So that** I can access personalized features and save my favorite meals.

**Acceptance Criteria:**
- The sign-up screen contains fields for username, email, and password.
- Validation is performed on all fields before submission.
- An error message is shown if the email is already registered.
- On success, the user is redirected to the home screen.

---

## User Story 2: User Login
**As a** registered user,  
**I want to** log in with my email and password,  
**So that** I can securely access my account and personalized data.

**Acceptance Criteria:**
- The login screen contains fields for email and password.
- An error message is displayed when invalid credentials are entered.
- On successful login, the user is navigated to the home screen.
- A link to the sign-up screen is available for new users.

---

## User Story 3: Browse Meals on Home Screen
**As a** logged-in user,  
**I want to** see a list of meals on the home screen fetched from an external API,  
**So that** I can discover new recipes and meal ideas.

**Acceptance Criteria:**
- The home screen displays a scrollable list of meal cards.
- Each card shows the meal name and thumbnail image.
- The app header displays the MealFinder logo.
- A loading indicator is shown while data is being fetched.

---

## User Story 4: View Meal Details
**As a** user,  
**I want to** tap on a meal card to view its detailed information,  
**So that** I can learn the ingredients, instructions, and other information about the meal.

**Acceptance Criteria:**
- Tapping a meal card navigates to the detail screen.
- The detail screen shows the meal name, image, category, area, ingredients, and cooking instructions.
- A back navigation button is visible on the detail screen.

---

## User Story 5: Save Favorite Meals
**As a** user,  
**I want to** mark meals as favorites and view them in a dedicated favorites screen,  
**So that** I can quickly find meals I love without searching every time.

**Acceptance Criteria:**
- A favorites/heart icon is visible on each meal card and on the detail screen.
- Tapping the icon toggles the meal's favorite status.
- The favorites screen lists all saved favorite meals.
- Favorites persist across app restarts using local storage.

---

## User Story 6: Search and Filter Meals via External API
**As a** user,  
**I want to** search for meals by name or filter by category using the external API,  
**So that** I can quickly find specific recipes that match my preferences.

**Acceptance Criteria:**
- A search bar is visible on the home or API integration screen.
- Results are fetched in real-time from TheMealDB API.
- Empty-state messaging is shown when no results are found.
- The screen clearly displays fetched data from the external API.

---

## User Story 7: Manage App Settings
**As a** user,  
**I want to** access an app settings screen through a settings menu icon,  
**So that** I can customize my app experience including theme and account preferences.

**Acceptance Criteria:**
- A settings menu icon is visible in the navigation area.
- Tapping the icon opens a menu with multiple settings options.
- The settings screen includes options such as theme toggle, account info, and notification preferences.
- Changes made in settings are reflected throughout the app.

---

## User Story 8: Receive Push Notifications
**As a** user,  
**I want to** receive push notifications from the app,  
**So that** I am reminded about new meal recommendations or important app updates.

**Acceptance Criteria:**
- The app requests notification permissions on first launch.
- A test notification can be triggered from within the notifications screen.
- The notification displays a title and body message.
- The notification configuration setup is visible in the app settings or notifications screen.

---

## User Story 9: Persist Data Locally
**As a** user,  
**I want to** have my login session, favorites, and preferences saved locally on my device,  
**So that** I do not have to log in again or re-configure the app every time I open it.

**Acceptance Criteria:**
- User session data is saved to AsyncStorage on login.
- Favorite meals are stored and retrieved from AsyncStorage.
- App settings (e.g., dark mode) are persisted locally.
- Data is loaded from AsyncStorage on app launch, ensuring a seamless experience.
