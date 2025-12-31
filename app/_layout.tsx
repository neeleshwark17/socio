import { useEffect, useState } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as SplashScreen from "expo-splash-screen";
import { LinearGradient } from "expo-linear-gradient";
import { useAuthStore } from "../store/authStore";
import { useThemeStore } from "../store/themeStore";
import CustomSplashScreen from "../components/CustomSplashScreen";

// Keep the native splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const loadToken = useAuthStore((state) => state.loadToken);
  const { colorScheme } = useThemeStore();
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  // Load token and initialize app
  useEffect(() => {
    async function prepare() {
      try {
        // Hide native splash immediately
        await SplashScreen.hideAsync();
        await loadToken();
      } catch (e) {
        console.warn("Prepare error:", e);
      }
    }
    prepare();
  }, []);

  // Auth Navigation Guard and Splash Hiding
  const { isAuthenticated, isLoading: isAuthLoading } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isAuthLoading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated && !inAuthGroup) {
      // If not authenticated and not in an auth screen, redirect to login
      router.replace("/(auth)/welcome");
    } else if (isAuthenticated && inAuthGroup) {
      // If authenticated and in an auth screen, redirect to home
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, segments, isAuthLoading]);

  // Show custom splash screen
  if (showCustomSplash) {
    return <CustomSplashScreen onFinish={() => setShowCustomSplash(false)} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <LinearGradient
        colors={
          colorScheme === "dark"
            ? ["#0F172A", "#0F172A"]
            : ["#E0F2FE", "#F0FDFA", "#FDF2F8"]
        }
        style={{ flex: 1 }}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "transparent" },
          }}
        >
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="notifications" />
          <Stack.Screen
            name="create-post"
            options={{ presentation: "modal" }}
          />
          <Stack.Screen name="profile" options={{ presentation: "modal" }} />
        </Stack>
      </LinearGradient>
    </QueryClientProvider>
  );
}
