import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  LayoutChangeEvent,
  Animated,
  Platform,
  Dimensions,
} from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { BlurView } from "expo-blur";
import { Colors } from "../constants/Colors";
import { useThemeStore } from "../store/themeStore";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const TAB_BAR_WIDTH_PERCENT = 0.65; // 65% width
const TAB_BAR_WIDTH = SCREEN_WIDTH * TAB_BAR_WIDTH_PERCENT;

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  // Filter out routes that have href: null OR are explicitly hidden
  // We use an explicit Allow-List to ensure perfect layout spacing
  const ALLOWED_TABS = ["index", "schedule", "history"];
  const visibleRoutes = state.routes.filter((route) => {
    return ALLOWED_TABS.includes(route.name);
  });

  const focusedRoute = state.routes[state.index];
  const focusedIndex = visibleRoutes.findIndex(
    (r) => r.key === focusedRoute.key
  );

  // Animation value for the sliding indicator
  const translateX = useRef(new Animated.Value(0)).current;
  const [tabWidth, setTabWidth] = useState(0);

  // Animate when the focused index changes
  useEffect(() => {
    if (tabWidth > 0 && focusedIndex !== -1) {
      Animated.spring(translateX, {
        toValue: focusedIndex * tabWidth,
        useNativeDriver: true,
        bounciness: 10,
        speed: 12,
      }).start();
    }
  }, [focusedIndex, tabWidth]);

  const onLayout = (e: LayoutChangeEvent) => {
    const width = e.nativeEvent.layout.width;
    // Divide width by the number of VISIBLE routes
    if (visibleRoutes.length > 0) {
      setTabWidth(width / visibleRoutes.length);
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.blurWrapper, { width: TAB_BAR_WIDTH }]}>
        <BlurView
          intensity={Platform.OS === "ios" ? 40 : 30}
          tint={colorScheme === "dark" ? "dark" : "light"}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={[
            styles.glassBorder,
            {
              borderColor:
                colorScheme === "dark"
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(255,255,255,0.4)",
            },
          ]}
        />

        <View style={styles.tabsContainer} onLayout={onLayout}>
          {/* Animated Indicator */}
          {tabWidth > 0 && focusedIndex !== -1 && (
            <Animated.View
              style={[
                styles.activeIndicator,
                {
                  width: tabWidth,
                  transform: [{ translateX }],
                },
              ]}
            >
              <View
                style={[
                  styles.activeIndicatorInner,
                  {
                    backgroundColor:
                      colorScheme === "dark"
                        ? "rgba(255,255,255,0.15)"
                        : //  '#14b01fff'
                          "rgba(0,0,0,0.08)",
                  },
                ]}
              />
            </Animated.View>
          )}

          {visibleRoutes.map((route, index) => {
            const options = descriptors[route.key].options as any;
            const isFocused = focusedIndex === index;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: "tabLongPress",
                target: route.key,
              });
            };

            // Render the icon function passed in options
            const Icon = options.tabBarIcon;

            return (
              <TouchableOpacity
                key={route.key}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                testID={options.tabBarTestID}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabItem}
              >
                {Icon &&
                  Icon({
                    focused: isFocused,
                    color: isFocused ? colors.primary : colors.textSecondary,
                    size: 24,
                  })}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 25,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  blurWrapper: {
    height: 65,
    borderRadius: 35,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  glassBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1,
    borderRadius: 35,
  },
  tabsContainer: {
    flexDirection: "row",
    height: "100%",
    width: "100%",
  },
  tabItem: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1, // Ensure icons are above the indicator
  },
  activeIndicator: {
    position: "absolute",
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 0,
  },
  activeIndicatorInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
});
