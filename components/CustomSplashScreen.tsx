import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, Animated, Easing } from "react-native";
import { useThemeStore } from "../store/themeStore";

interface CustomSplashScreenProps {
  onFinish: () => void;
}

export default function CustomSplashScreen({
  onFinish,
}: CustomSplashScreenProps) {
  const { colorScheme } = useThemeStore();
  const [fadeAnim] = useState(new Animated.Value(1));
  const [scaleAnim] = useState(new Animated.Value(0.3));
  const [logoOpacity] = useState(new Animated.Value(0));

  useEffect(() => {
    // Animation sequence
    Animated.sequence([
      // 1. Logo fade in and scale up with spring effect
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      // 2. Small pause at full scale
      Animated.delay(600),
      // 3. Subtle pulse effect
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 200,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
      // 4. Small pause before fade out
      Animated.delay(200),
    ]).start(() => {
      // Fade out the entire splash screen
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
        easing: Easing.in(Easing.cubic),
      }).start(() => {
        onFinish();
      });
    });
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colorScheme === "dark" ? "#000000" : "#ffffff",
          opacity: fadeAnim,
        },
      ]}
    >
      <Animated.View
        style={{
          opacity: logoOpacity,
          transform: [{ scale: scaleAnim }],
        }}
      >
        <Image
          source={require("../assets/icon-app-blank.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
  },
});
