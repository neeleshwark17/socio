import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as SplashScreen from "expo-splash-screen";
import { View, Image, StyleSheet, StatusBar } from "react-native";
import { useAuthStore } from "../store/authStore";
import { useThemeStore } from "../store/themeStore";

// Keep the native splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const loadToken = useAuthStore((state) => state.loadToken);
  const { colorScheme } = useThemeStore();
  const [appIsReady, setAppIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  // 1. Prepare App (Load Token) and Hide Native Splash
  useEffect(() => {
    async function prepare() {
      try {
        await loadToken();
      } catch (e) {
        console.warn("Prepare error:", e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepare();
  }, []);

  // 2. Handle JS Splash Sequence
  useEffect(() => {
    async function handleSplash() {
      if (appIsReady) {
        // App is ready. Hide Native Splash immediately to show JS Splash.
        await SplashScreen.hideAsync();

        // Keep JS Splash visible for 2 seconds
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Unmount JS Splash to reveal app
        setShowSplash(false);
      }
    }

    handleSplash();
  }, [appIsReady]);

  // Return the custom splash screen while loading or during the 2s timer
  if (showSplash) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0b0536" />
        <Image
          source={require("../assets/splash-screen-final.png")}
          style={styles.splashImage}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="create-post" options={{ presentation: "modal" }} />
        <Stack.Screen name="profile" options={{ presentation: "modal" }} />
      </Stack>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: "#1f0d48",
    justifyContent: "center",
    alignItems: "center",
  },
  splashImage: {
    width: 200,
    height: 200,
  },
});
