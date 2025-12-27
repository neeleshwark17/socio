import React from 'react';
import { ExpoRoot } from 'expo-router';
import { useThemeStore } from './store/themeStore';

/**
 * ENTRY POINT
 * This is the root component of the application.
 * It initializes the Expo Router context.
 * 
 * NOTE: The visual Home Page you see is driven by app/(tabs)/index.tsx.
 * The navigation structure is defined in app/_layout.tsx and app/(tabs)/_layout.tsx.
 */
export default function App() {
  // @ts-ignore
  const ctx = require.context('./app');

  return <ExpoRoot context={ctx} />;
}
