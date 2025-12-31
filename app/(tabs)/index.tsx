import React, { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme as useSystemColorScheme,
  Image,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { Colors, Spacing, BorderRadius } from "../../constants/Colors";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";
import { postsAPI } from "../../services/api";

export default function HomeScreen() {
  const router = useRouter();
  const { colorScheme, toggleTheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  // Fetch latest draft post
  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts", "history"],
    queryFn: async () => {
      try {
        const response = await postsAPI.getHistory();
        return response.data;
      } catch (e) {
        return [];
      }
    },
  });

  const latestPost = posts?.find((p: any) => p.status === "draft") || {
    id: "mock-1",
    title:
      "The future of automation is not replacing humans, but empowering them.",
    content:
      "Automation allows us to focus on creativity while machines handle the repetition. How are you leveraging AI in your workflow today? 🚀",
    status: "draft",
    created_at: new Date().toISOString(),
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileRow}>
            <TouchableOpacity
              style={styles.avatarContainer}
              onPress={() => router.push("/profile")}
            >
              <Image
                source={require("../../assets/profile.png")}
                style={styles.avatar}
              />
              <View
                style={[
                  styles.onlineIndicator,
                  { borderColor: colors.background },
                ]}
              />
            </TouchableOpacity>
            <View>
              <Text
                style={[styles.welcomeBack, { color: colors.textSecondary }]}
              >
                WELCOME BACK
              </Text>
              <Text style={[styles.userName, { color: colors.text }]}>
                {user?.email?.split("@")[0] || "Alex Johnson"}
              </Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[
                styles.headerIcon,
                {
                  backgroundColor:
                    colorScheme === "dark" ? colors.green : colors.primary,
                  elevation: 5,
                  shadowOpacity: 0.5,
                  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.1)",
                },
              ]}
              onPress={() => router.push("/settings")}
            >
              <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.headerIcon,
                {
                  backgroundColor:
                    colorScheme === "dark" ? colors.green : colors.primary,
                  elevation: 5,
                  shadowOpacity: 0.5,
                  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.1)",
                },
              ]}
              onPress={toggleTheme}
            >
              <Ionicons
                name={colorScheme === "dark" ? "moon" : "sunny"}
                size={20}
                color="#FFFFFF"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.headerIcon,
                {
                  backgroundColor:
                    colorScheme === "dark" ? colors.green : colors.primary,
                  elevation: 5,
                  shadowOpacity: 0.5,
                  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.1)",
                },
              ]}
              onPress={() => router.push("/notifications")}
            >
              <Ionicons name="notifications" size={20} color="#FFFFFF" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <View style={styles.statIconHeader}>
              <View
                style={[styles.miniIconBg, { backgroundColor: colors.border }]}
              >
                <Ionicons name="bar-chart" size={16} color="#2563EB" />
              </View>
              <Text
                style={[styles.statCardLabel, { color: colors.textSecondary }]}
              >
                THIS WEEK
              </Text>
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: colors.text }]}>12</Text>
              <Text style={[styles.statTrend, { color: colors.success }]}>
                +2
              </Text>
            </View>
            <Text style={[styles.statDetail, { color: colors.textSecondary }]}>
              Posts published
            </Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <View style={styles.statIconHeader}>
              <View
                style={[styles.miniIconBg, { backgroundColor: colors.border }]}
              >
                <Ionicons name="trending-up" size={16} color="#F59E0B" />
              </View>
              <Text
                style={[styles.statCardLabel, { color: colors.textSecondary }]}
              >
                ENGAGEMENT
              </Text>
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                4.8%
              </Text>
              <Text style={[styles.statTrend, { color: colors.success }]}>
                +1.5%
              </Text>
            </View>
            <Text style={[styles.statDetail, { color: colors.textSecondary }]}>
              Avg. rate
            </Text>
          </View>
        </View>

        {/* Ready to grow? */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Ready to grow?
          </Text>
          <Text
            style={[styles.sectionSubtitle, { color: colors.textSecondary }]}
          >
            AI has prepared your daily content.
          </Text>
        </View>

        {isLoading ? (
          <View style={[styles.loadingCard, { backgroundColor: colors.card }]}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <>
            <View
              style={[styles.mainPostCard, { backgroundColor: colors.card }]}
            >
              <View style={styles.postHeader}>
                <View style={styles.postHeaderLeft}>
                  <View
                    style={[
                      styles.aiBadge,
                      { backgroundColor: colors.primary },
                    ]}
                  >
                    <Ionicons name="sparkles" size={14} color="#FFFFFF" />
                  </View>
                  <Text
                    style={[styles.postHeaderTitle, { color: colors.text }]}
                  >
                    Generated for Today • 9:00 AM
                  </Text>
                </View>
                <View style={styles.platformIconRow}>
                  <View
                    style={[
                      styles.platformBubble,
                      { backgroundColor: "#0077B5" },
                    ]}
                  >
                    <Ionicons name="logo-linkedin" size={14} color="#FFFFFF" />
                  </View>
                  <View
                    style={[
                      styles.platformBubble,
                      { backgroundColor: "#000000" },
                    ]}
                  >
                    <Ionicons name="logo-twitter" size={10} color="#FFFFFF" />
                  </View>
                </View>
              </View>

              <View style={styles.postImageContainer}>
                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
                  }}
                  style={styles.postImage}
                />
                <View style={styles.hashtagOverlay}>
                  <Text style={styles.hashtagText}>
                    #Tech #AI #FutureOfWork
                  </Text>
                </View>
              </View>

              <View style={styles.postContent}>
                <Text style={[styles.postTitle, { color: colors.text }]}>
                  {latestPost?.title}
                </Text>
                <Text
                  style={[styles.postDraft, { color: colors.textSecondary }]}
                >
                  Draft: "{latestPost?.content}"
                </Text>

                <View style={styles.postFooter}>
                  <TouchableOpacity
                    style={styles.regenerateRow}
                    onPress={() =>
                      Alert.alert("Regenerate", "AI is thinking...")
                    }
                  >
                    <Ionicons
                      name="refresh"
                      size={16}
                      color={colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.regenerateText,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Regenerate with AI
                    </Text>
                  </TouchableOpacity>
                  <Text
                    style={[
                      styles.aiConfidence,
                      { color: colors.textSecondary },
                    ]}
                  >
                    AI Confidence: 94%
                  </Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[
                  styles.editBtn,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
                onPress={() => router.push("/create-post")}
              >
                <Ionicons name="pencil" size={20} color={colors.text} />
                <Text style={[styles.editBtnText, { color: colors.text }]}>
                  Edit
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.postBtn,
                  {
                    backgroundColor:
                      colorScheme === "dark" ? colors.green : colors.primary,
                  },
                ]}
                onPress={() => Alert.alert("Post", "Publishing...")}
              >
                <Text style={styles.postBtnText}>Post Now</Text>
                <Ionicons name="paper-plane" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Coming Up */}
        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitleSmall, { color: colors.text }]}>
            Coming Up
          </Text>
          <TouchableOpacity onPress={() => router.push("/(tabs)/schedule")}>
            <Text style={[styles.viewAll, { color: colors.primary }]}>
              View Calendar
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.upcomingList}>
          <View style={[styles.upcomingCard, { backgroundColor: colors.card }]}>
            <View
              style={[styles.upcomingIcon, { backgroundColor: colors.border }]}
            >
              <Ionicons name="logo-linkedin" size={18} color="#0077B5" />
            </View>
            <View style={styles.upcomingDetails}>
              <Text style={[styles.upcomingTitle, { color: colors.text }]}>
                Product Launch Teaser
              </Text>
              <View style={styles.upcomingTimeRow}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={colors.textSecondary}
                />
                <Text
                  style={[styles.upcomingTime, { color: colors.textSecondary }]}
                >
                  Tomorrow, 2:00 PM
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: colors.background },
              ]}
            >
              <Text
                style={[styles.statusText, { color: colors.textSecondary }]}
              >
                SCHEDULED
              </Text>
            </View>
          </View>

          <View style={[styles.upcomingCard, { backgroundColor: colors.card }]}>
            <View
              style={[styles.upcomingIcon, { backgroundColor: colors.border }]}
            >
              <Ionicons name="logo-twitter" size={18} color="#000000" />
            </View>
            <View style={styles.upcomingDetails}>
              <Text style={[styles.upcomingTitle, { color: colors.text }]}>
                Weekly Insight Thread
              </Text>
              <View style={styles.upcomingTimeRow}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={colors.textSecondary}
                />
                <Text
                  style={[styles.upcomingTime, { color: colors.textSecondary }]}
                >
                  Wed, 10:00 AM
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: colors.background },
              ]}
            >
              <Text
                style={[styles.statusText, { color: colors.textSecondary }]}
              >
                SCHEDULED
              </Text>
            </View>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.fab,
          {
            // backgroundColor: "#ff0509ff"
            backgroundColor:
              colorScheme === "dark" ? colors.green : colors.primary,
            elevation: 5,
            shadowOpacity: 0.5,
            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.1)",
          },
        ]}
        onPress={() => router.push("/create-post")}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
  },
  welcomeBack: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  headerActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  statCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  statIconHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  miniIconBg: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  statCardLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  statContent: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: Spacing.xs,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
  },
  statTrend: {
    fontSize: 12,
    fontWeight: "700",
  },
  statDetail: {
    fontSize: 12,
    marginTop: 2,
  },
  sectionHeader: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
  },
  loadingCard: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.xl * 2,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  mainPostCard: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.md,
  },
  postHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  aiBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  postHeaderTitle: {
    fontSize: 12,
    fontWeight: "600",
  },
  platformIconRow: {
    flexDirection: "row",
    gap: -8,
  },
  platformBubble: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  postImageContainer: {
    paddingHorizontal: Spacing.md,
    position: "relative",
  },
  postImage: {
    width: "100%",
    height: 180,
    borderRadius: BorderRadius.md,
  },
  hashtagOverlay: {
    position: "absolute",
    bottom: 12,
    left: 24,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  hashtagText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  postContent: {
    padding: Spacing.md,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: Spacing.sm,
  },
  postDraft: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  postFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  regenerateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  regenerateText: {
    fontSize: 12,
    fontWeight: "500",
  },
  aiConfidence: {
    fontSize: 10,
  },
  actionRow: {
    flexDirection: "row",
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  editBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  editBtnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  postBtn: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  postBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  sectionTitleSmall: {
    fontSize: 18,
    fontWeight: "bold",
  },
  viewAll: {
    fontSize: 12,
    fontWeight: "600",
  },
  upcomingList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  upcomingCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  upcomingIcon: {
    width: 44,
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  upcomingDetails: {
    flex: 1,
  },
  upcomingTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  upcomingTimeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  upcomingTime: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "700",
  },
  fab: {
    position: "absolute",
    bottom: 100,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
