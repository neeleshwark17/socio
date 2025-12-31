import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  Image,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Colors, Spacing, BorderRadius } from "../../constants/Colors";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";

export default function SettingsScreen() {
  const { colorScheme, toggleTheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [tone, setTone] = useState<"funny" | "professional" | "emotional">(
    "funny"
  );
  const [creativityLevel, setCreativityLevel] = useState(75);
  const [topics, setTopics] = useState({
    technology: true,
    finance: false,
    health: true,
  });

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/login");
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.doneButton, { color: colors.primary }]}>
            Done
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: colors.card }]}>
          <Image
            source={require("../../assets/profile.png")}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.text }]}>
              {user?.email?.split("@")[0] || "Alex Doe"}
            </Text>
            <View style={styles.linkedPlatforms}>
              <Text
                style={[styles.linkedLabel, { color: colors.textSecondary }]}
              >
                Linked:
              </Text>
              <Ionicons
                name="logo-twitter"
                size={16}
                color={colors.textSecondary}
              />
              <Ionicons
                name="logo-linkedin"
                size={16}
                color={colors.textSecondary}
              />
              <Ionicons
                name="logo-instagram"
                size={16}
                color={colors.textSecondary}
              />
              <Ionicons
                name="logo-facebook"
                size={16}
                color={colors.textSecondary}
              />
            </View>
          </View>
        </View>

        {/* AI Personality */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          AI Personality
        </Text>

        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            Content Tone
          </Text>
          <View style={styles.toneButtons}>
            {(["funny", "professional", "emotional"] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.toneButton,
                  {
                    backgroundColor:
                      tone === t ? colors.primary : colors.background,
                  },
                ]}
                onPress={() => setTone(t)}
              >
                <Ionicons
                  name={
                    t === "funny"
                      ? "happy"
                      : t === "professional"
                      ? "briefcase"
                      : "heart"
                  }
                  size={16}
                  color={tone === t ? "#FFFFFF" : colors.text}
                />
                <Text
                  style={[
                    styles.toneButtonText,
                    { color: tone === t ? "#FFFFFF" : colors.text },
                  ]}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <View style={styles.creativityHeader}>
            <View style={styles.creativityLabel}>
              <Ionicons name="sparkles" size={16} color={colors.primary} />
              <Text
                style={[styles.sectionLabel, { color: colors.textSecondary }]}
              >
                Creativity Level
              </Text>
            </View>
            <Text style={[styles.creativityValue, { color: colors.primary }]}>
              High ({creativityLevel}%)
            </Text>
          </View>
          <View style={styles.sliderContainer}>
            <Text style={[styles.sliderLabel, { color: colors.textSecondary }]}>
              Safe
            </Text>
            <View style={[styles.slider, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.sliderFill,
                  {
                    backgroundColor: colors.primary,
                    width: `${creativityLevel}%`,
                  },
                ]}
              />
              <View
                style={[
                  styles.sliderThumb,
                  {
                    backgroundColor: colors.primary,
                    left: `${creativityLevel}%`,
                  },
                ]}
              />
            </View>
            <Text style={[styles.sliderLabel, { color: colors.textSecondary }]}>
              Wild
            </Text>
          </View>
        </View>

        {/* Localization */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Localization
        </Text>
        <TouchableOpacity
          style={[styles.settingRow, { backgroundColor: colors.card }]}
        >
          <View style={styles.settingLeft}>
            <Ionicons name="globe" size={20} color={colors.primary} />
            <Text style={[styles.settingText, { color: colors.text }]}>
              Output Language
            </Text>
          </View>
          <View style={styles.settingRight}>
            <Text
              style={[styles.settingValue, { color: colors.textSecondary }]}
            >
              English (US)
            </Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textSecondary}
            />
          </View>
        </TouchableOpacity>

        {/* Appearance */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Appearance
        </Text>
        <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
          <View style={styles.settingLeft}>
            <Ionicons
              name={colorScheme === "dark" ? "moon" : "sunny"}
              size={20}
              color={colors.primary}
            />
            <Text style={[styles.settingText, { color: colors.text }]}>
              Dark Mode
            </Text>
          </View>
          <Switch
            value={colorScheme === "dark"}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={
              Platform.OS === "ios"
                ? undefined
                : colorScheme === "dark"
                ? colors.primary
                : "#FFFFFF"
            }
          />
        </View>

        {/* Active Topics */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Active Topics
        </Text>
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          {Object.entries(topics).map(([topic, enabled]) => (
            <View key={topic} style={styles.topicRow}>
              <View style={styles.topicLeft}>
                <Ionicons
                  name={
                    topic === "technology"
                      ? "laptop"
                      : topic === "finance"
                      ? "card"
                      : "fitness"
                  }
                  size={20}
                  color={colors.textSecondary}
                />
                <Text style={[styles.topicText, { color: colors.text }]}>
                  {topic === "technology"
                    ? "Technology"
                    : topic === "finance"
                    ? "Finance"
                    : "Health & Wellness"}
                </Text>
              </View>
              <Switch
                value={enabled}
                onValueChange={(value) =>
                  setTopics({ ...topics, [topic]: value })
                }
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={
                  Platform.OS === "ios"
                    ? undefined
                    : enabled
                    ? colors.primary
                    : "#FFFFFF"
                }
              />
            </View>
          ))}
        </View>

        {/* Preview Output */}
        <View style={[styles.previewCard, { backgroundColor: colors.card }]}>
          <View style={styles.previewHeader}>
            <Ionicons
              name="eye-outline"
              size={16}
              color={colors.textSecondary}
            />
            <Text
              style={[styles.previewLabel, { color: colors.textSecondary }]}
            >
              PREVIEW OUTPUT
            </Text>
          </View>
          <Text style={[styles.previewText, { color: colors.text }]}>
            "Why did the neural network break up with the database? There was no
            connection! 🤖💔 #AIHumor #TechLife"
          </Text>
        </View>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={[styles.logoutText, { color: colors.error }]}>
            Log Out
          </Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.textSecondary }]}>
          Version 2.4.0 (Build 302)
        </Text>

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
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  doneButton: {
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  linkedPlatforms: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  linkedLabel: {
    fontSize: 13,
    marginRight: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  section: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  sectionLabel: {
    fontSize: 14,
    marginBottom: Spacing.sm,
  },
  toneButtons: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  toneButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  toneButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  creativityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  creativityLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  creativityValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  sliderContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  sliderLabel: {
    fontSize: 12,
  },
  slider: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    position: "relative",
  },
  sliderFill: {
    height: "100%",
    borderRadius: 3,
  },
  sliderThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: "absolute",
    top: -7,
    marginLeft: -10,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  settingText: {
    fontSize: 15,
    fontWeight: "500",
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  settingValue: {
    fontSize: 14,
  },
  topicRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  topicLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  topicText: {
    fontSize: 15,
    fontWeight: "500",
  },
  previewCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  previewHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  previewLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  previewText: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: "italic",
  },
  logoutButton: {
    paddingVertical: Spacing.lg,
    alignItems: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
  },
  version: {
    fontSize: 13,
    textAlign: "center",
    marginTop: Spacing.md,
  },
});
