# Socio Mobile App

React Native mobile app for AI-powered social media automation.

## Setup

```bash
# Install dependencies
npm install

# Start Expo dev server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### iOS Simulator (Alternative Method)

If you encounter code signing issues, you can build and run on the iOS simulator directly:

```bash
# Build for iOS simulator
xcodebuild -workspace ios/socio.xcworkspace -scheme Socio -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build

# Install on simulator (replace "iPhone 17 Pro" with your simulator name)
xcrun simctl install "iPhone 17 Pro" ios/build/Build/Products/Debug-iphonesimulator/Socio.app

# Launch the app
xcrun simctl launch "iPhone 17 Pro" com.binary.socio
```

To list available simulators:

```bash
xcrun simctl list devices available
```

## Features

✅ **Authentication**

- Login/Register with JWT
- Secure token storage
- Auto-login on app start

✅ **Onboarding**

- Topic selection (12 categories)
- Search functionality
- Multi-select with validation

✅ **Home Dashboard**

- AI-generated post preview
- Stats cards (posts, engagement)
- Upcoming posts calendar
- Generate new posts

✅ **Post History**

- Filter by status (All, Posted, Failed)
- Grouped by date (Today, Yesterday, Older)
- Retry failed posts
- Stats overview

✅ **Generate**

- Platform selection (X, Instagram, Facebook, LinkedIn)
- AI pipeline visualization
- Real-time generation with loading states

✅ **Schedule**

- Daily/Weekly frequency
- Time picker
- Auto-posting toggle
- Upcoming posts preview

✅ **Settings**

- Profile management
- Content preferences (topics, tone, language)
- Connected accounts (OAuth placeholders)
- App settings
- Logout

## Design Features

- 🌓 Dark/Light mode support
- 🎨 Platform-specific colors and icons
- ✨ Smooth animations
- 📱 Responsive layouts
- 🎯 Matches uploaded designs

## API Integration

All screens are connected to the FastAPI backend:

- Real-time post generation
- Post history with filters
- Schedule management
- User authentication

## Tech Stack

- React Native (Expo)
- TypeScript
- Expo Router (file-based routing)
- TanStack Query (data fetching)
- Zustand (state management)
- Axios (API client)

## Project Structure

```
app/
├── (auth)/
│   ├── login.tsx
│   └── register.tsx
├── (onboarding)/
│   └── interests.tsx
└── (tabs)/
    ├── index.tsx        # Home
    ├── generate.tsx     # Generate
    ├── history.tsx      # History
    ├── schedule.tsx     # Schedule
    └── settings.tsx     # Settings

components/
├── StatCard.tsx
└── PostCard.tsx

services/
└── api.ts

store/
└── authStore.ts

constants/
├── Colors.ts
└── Platforms.ts
```

## Environment

Update `services/api.ts` to point to your backend:

```typescript
const API_URL = __DEV__
  ? "http://localhost:8000" // Local development
  : "https://your-api.com"; // Production
```

## Next Steps

- [ ] Add OAuth flows for social platforms
- [ ] Implement push notifications
- [ ] Add post editor screen
- [ ] Implement image generation
- [ ] Add analytics dashboard
