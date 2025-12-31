import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, BorderRadius } from "../../constants/Colors";
import { useThemeStore } from "../../store/themeStore";

export default function ScheduleScreen() {
  const { colorScheme, toggleTheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const [isEnabled, setIsEnabled] = useState(true);
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");

  const schedules = [
    {
      id: "1",
      time: "08:00 AM",
      platform: "Instagram",
      note: "High Engagement",
      icon: "sparkles",
      iconBg: colors.border,
      iconColor: colors.primary,
      badge: "AI PICK",
    },
    {
      id: "2",
      time: "12:30 PM",
      platform: "LinkedIn",
      note: "Lunch Break Rush",
      icon: "briefcase",
      iconBg: colors.border,
      iconColor: "#0A66C2",
    },
    {
      id: "3",
      time: "06:15 PM",
      platform: "Twitter",
      note: "Evening Commute",
      icon: "logo-twitter",
      iconBg: colors.border,
      iconColor: "#000000",
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Scheduler</Text>
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: colors.card }]}
          onPress={toggleTheme}
        >
          <Ionicons
            name={colorScheme === "dark" ? "moon" : "sunny"}
            size={20}
            color={colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Auto-Post Status */}
        <View style={[styles.statusCard, { backgroundColor: colors.card }]}>
          <View style={styles.statusContent}>
            <Text style={[styles.statusTitle, { color: colors.text }]}>
              Auto-Post Status
            </Text>
            <Text
              style={[styles.statusSubtitle, { color: colors.textSecondary }]}
            >
              AI is currently scheduling posts.
            </Text>
            {/* Progress bar */}
            <View
              style={[styles.progressBar, { backgroundColor: colors.border }]}
            >
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: colors.primary, width: "60%" },
                ]}
              />
            </View>
          </View>
          <Switch
            value={isEnabled}
            onValueChange={setIsEnabled}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={
              Platform.OS === "ios"
                ? undefined
                : isEnabled
                ? colors.primary
                : "#FFFFFF"
            }
          />
        </View>

        {/* Frequency Selection */}
        <View style={styles.frequencyContainer}>
          <TouchableOpacity
            style={[
              styles.frequencyButton,
              {
                backgroundColor:
                  frequency === "daily"
                    ? colorScheme === "dark"
                      ? colors.green
                      : colors.primary
                    : colors.card,
              },
            ]}
            onPress={() => setFrequency("daily")}
          >
            <Text
              style={[
                styles.frequencyText,
                { color: frequency === "daily" ? "#FFFFFF" : colors.text },
              ]}
            >
              Daily
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.frequencyButton,
              {
                backgroundColor:
                  frequency === "weekly"
                    ? colorScheme === "dark"
                      ? colors.green
                      : colors.primary
                    : colors.card,
              },
            ]}
            onPress={() => setFrequency("weekly")}
          >
            <Text
              style={[
                styles.frequencyText,
                { color: frequency === "weekly" ? "#FFFFFF" : colors.text },
              ]}
            >
              Weekly
            </Text>
          </TouchableOpacity>
        </View>

        {/* Today's Schedule */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Today's Schedule
          </Text>
          <View style={[styles.postsBadge, { backgroundColor: colors.border }]}>
            <Text style={[styles.postsBadgeText, { color: colors.text }]}>
              3 Posts
            </Text>
          </View>
        </View>

        {/* Schedule Items */}
        <View style={styles.scheduleList}>
          {schedules.map((schedule) => (
            <View
              key={schedule.id}
              style={[styles.scheduleCard, { backgroundColor: colors.card }]}
            >
              <View
                style={[
                  styles.scheduleIcon,
                  { backgroundColor: schedule.iconBg },
                ]}
              >
                <Ionicons
                  name={schedule.icon as any}
                  size={24}
                  color={schedule.iconColor}
                />
              </View>

              <View style={styles.scheduleContent}>
                <View style={styles.scheduleHeader}>
                  <Text style={[styles.scheduleTime, { color: colors.text }]}>
                    {schedule.time}
                  </Text>
                  {schedule.badge && (
                    <View
                      style={[
                        styles.aiBadge,
                        { backgroundColor: colors.primary },
                      ]}
                    >
                      <Text style={styles.aiBadgeText}>{schedule.badge}</Text>
                    </View>
                  )}
                </View>
                <Text
                  style={[
                    styles.schedulePlatform,
                    { color: colors.textSecondary },
                  ]}
                >
                  {schedule.platform} • {schedule.note}
                </Text>
              </View>

              <TouchableOpacity>
                <Ionicons
                  name="ellipsis-vertical"
                  size={20}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Add Time Slot Button */}
        <TouchableOpacity
          style={[styles.addButton, { borderColor: colors.border }]}
          onPress={() => Alert.alert("Add Time Slot", "Coming soon!")}
        >
          <Ionicons name="add" size={20} color={colors.primary} />
          <Text style={[styles.addButtonText, { color: colors.primary }]}>
            Add specific time slot
          </Text>
        </TouchableOpacity>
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
    fontSize: 20,
    fontWeight: "600",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  statusCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  statusContent: {
    flex: 1,
    marginRight: Spacing.md,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  statusSubtitle: {
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  frequencyContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  frequencyButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
  },
  frequencyText: {
    fontSize: 15,
    fontWeight: "600",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  postsBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: 12,
  },
  postsBadgeText: {
    fontSize: 13,
    fontWeight: "500",
  },
  scheduleList: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  scheduleCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  scheduleIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  scheduleContent: {
    flex: 1,
  },
  scheduleHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: 4,
  },
  scheduleTime: {
    fontSize: 16,
    fontWeight: "600",
  },
  aiBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  aiBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  schedulePlatform: {
    fontSize: 14,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderStyle: "dashed",
    marginBottom: Spacing.xl,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: "500",
  },
});
