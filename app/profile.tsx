import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import {
  X,
  Moon,
  Sun,
  User,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  FileText,
  TrendingUp,
  Users,
  Star,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { Colors, Spacing, BorderRadius } from "../constants/Colors";
import { useAuthStore } from "../store/authStore";
import { useThemeStore } from "../store/themeStore";

export default function ProfileScreen() {
  const { colorScheme, toggleTheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/welcome");
        },
      },
    ]);
  };

  const stats = [
    { label: "Posts", value: "124", icon: FileText },
    { label: "Engagement", value: "4.8%", icon: TrendingUp },
    { label: "Followers", value: "2.3K", icon: Users },
  ];

  const menuItems = [
    {
      id: "edit",
      label: "Edit Profile",
      icon: User,
      onPress: () => router.push("/(tabs)/settings"),
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      onPress: () => router.push("/(tabs)/settings"),
    },
    {
      id: "theme",
      label: colorScheme === "dark" ? "Light Mode" : "Dark Mode",
      icon: colorScheme === "dark" ? Sun : Moon,
      onPress: toggleTheme,
    },
    {
      id: "help",
      label: "Help & Support",
      icon: HelpCircle,
      onPress: () => Alert.alert("Help", "Support coming soon!"),
    },
  ];

  const glassBackgroundColor =
    colorScheme === "dark"
      ? "rgba(255, 255, 255, 0.05)"
      : "rgba(255, 255, 255, 0.4)";

  const glassBorderColor =
    colorScheme === "dark"
      ? "rgba(255, 255, 255, 0.1)"
      : "rgba(255, 255, 255, 0.6)";

  const iconColor = colorScheme === "dark" ? "#fff" : "#333";

  const textColor = colorScheme === "dark" ? "#fff" : "#1a1a1a";
  const textSeecondaryColor =
    colorScheme === "dark" ? "rgba(255, 255, 255, 0.6)" : "rgba(0, 0, 0, 0.6)";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          {/* @ts-ignore: Lucide color prop */}
          <X size={24} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: textColor }]}>Profile</Text>
        <TouchableOpacity style={styles.headerButton} onPress={toggleTheme}>
          {colorScheme === "dark" ? (
            // @ts-ignore: Lucide color prop
            <Moon size={22} color={textColor} />
          ) : (
            // @ts-ignore: Lucide color prop
            <Sun size={22} color={textColor} />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <BlurView
          intensity={Platform.OS === "ios" ? 40 : 100}
          tint={colorScheme === "dark" ? "dark" : "light"}
          style={[styles.profileCard, { borderColor: glassBorderColor }]}
        >
          <View style={styles.avatarContainer}>
            <Image
              source={require("../assets/profile.png")}
              style={styles.avatar}
            />
            <View style={[styles.statusDot, { backgroundColor: "#4ADE80" }]} />
          </View>

          <Text style={[styles.name, { color: textColor }]}>
            {user?.email?.split("@")[0] || "User"}
          </Text>
          <Text style={[styles.email, { color: textSeecondaryColor }]}>
            {user?.email || "user@socio.app"}
          </Text>

          <LinearGradient
            colors={["#FF3CAC", "#784BA0", "#2B86C5"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.planBadge}
          >
            {/* @ts-ignore: Lucide color prop */}
            <Star size={14} color="#FFFFFF" fill="#FFFFFF" />
            <Text style={styles.planText}>{user?.plan || "Premium"} Plan</Text>
          </LinearGradient>
        </BlurView>

        {/* Stats */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <BlurView
                key={index}
                intensity={Platform.OS === "ios" ? 30 : 80}
                tint={colorScheme === "dark" ? "dark" : "light"}
                style={[styles.statCard, { borderColor: glassBorderColor }]}
              >
                <View
                  style={[
                    styles.statIcon,
                    { backgroundColor: glassBackgroundColor },
                  ]}
                >
                  {/* @ts-ignore: Lucide color prop */}
                  <Icon
                    size={20}
                    color={colorScheme === "dark" ? "#60A5FA" : "#2563EB"}
                  />
                </View>
                <Text style={[styles.statValue, { color: textColor }]}>
                  {stat.value}
                </Text>
                <Text
                  style={[styles.statLabel, { color: textSeecondaryColor }]}
                >
                  {stat.label}
                </Text>
              </BlurView>
            );
          })}
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={item.onPress}
                activeOpacity={0.8}
              >
                <BlurView
                  intensity={Platform.OS === "ios" ? 20 : 60}
                  tint={colorScheme === "dark" ? "dark" : "light"}
                  style={[styles.menuItem, { borderColor: glassBorderColor }]}
                >
                  <View style={styles.menuItemLeft}>
                    {/* @ts-ignore: Lucide color prop */}
                    <Icon size={22} color={textColor} />
                    <Text style={[styles.menuItemText, { color: textColor }]}>
                      {item.label}
                    </Text>
                  </View>
                  {/* @ts-ignore: Lucide color prop */}
                  <ChevronRight size={20} color={textSeecondaryColor} />
                </BlurView>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Logout Button */}
        <TouchableOpacity onPress={handleLogout} activeOpacity={0.8}>
          <BlurView
            intensity={Platform.OS === "ios" ? 20 : 50}
            tint={colorScheme === "dark" ? "dark" : "light"}
            style={[
              styles.logoutButton,
              { borderColor: "rgba(239, 68, 68, 0.3)" },
            ]}
          >
            {/* @ts-ignore: Lucide color prop */}
            <LogOut size={22} color="#EF4444" />
            <Text style={[styles.logoutText, { color: "#EF4444" }]}>
              Logout
            </Text>
          </BlurView>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.md,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  profileCard: {
    alignItems: "center",
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl, // Morel rounded for liquid feel
    marginBottom: Spacing.lg,
    overflow: "hidden",
    borderWidth: 1,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: Spacing.md,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.5)",
  },
  statusDot: {
    position: "absolute",
    bottom: 5,
    right: 5,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 3,
    borderColor: "white",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
    textShadowColor: "rgba(0, 0, 0, 0.1)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  email: {
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  planBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
  },
  planText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  statsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  menuSection: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: "500",
  },
  logoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
