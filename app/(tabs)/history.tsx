import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Colors, Spacing, BorderRadius } from '../../constants/Colors';
import { useThemeStore } from '../../store/themeStore';
import { postsAPI } from '../../services/api';

type FilterType = 'all' | 'success' | 'failed';

export default function HistoryScreen() {
  const { colorScheme, toggleTheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const queryClient = useQueryClient();

  const { data: posts, isLoading } = useQuery({
    queryKey: ['posts', 'history', activeFilter],
    queryFn: async () => {
      try {
        const statusMap = { all: undefined, success: 'posted', failed: 'failed' };
        const response = await postsAPI.getHistory(statusMap[activeFilter]);
        return response.data;
      } catch (e) {
        return [];
      }
    },
  });

  const retryMutation = useMutation({
    mutationFn: (postId: string) => postsAPI.publishPost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      Alert.alert('Success', 'Post published!');
    },
  });

  const totalPosted = 124; // Mock data
  const totalFailed = 2;
  const totalPending = 5;

  // Mock posts for demo
  const mockPosts = [
    {
      id: '1',
      title: 'Just published my tho...',
      platform: 'linkedin',
      time: '10:45 AM',
      status: 'posted',
      section: 'TODAY',
    },
    {
      id: '2',
      title: 'Excited to announce o...',
      platform: 'x',
      time: '9:30 AM',
      status: 'failed',
      section: 'TODAY',
    },
    {
      id: '3',
      title: 'Top 5 tips for prompt...',
      platform: 'instagram',
      time: '2 days ago',
      status: 'posted',
      section: 'YESTERDAY',
    },
    {
      id: '4',
      title: 'Weekly Roundup: AI t...',
      platform: 'blog',
      time: 'Scheduled 5:00 PM',
      status: 'pending',
      section: 'YESTERDAY',
    },
  ];

  const groupedPosts = {
    TODAY: mockPosts.filter(p => p.section === 'TODAY'),
    YESTERDAY: mockPosts.filter(p => p.section === 'YESTERDAY'),
  };

  const getPlatformIcon = (platform: string) => {
    const icons: any = {
      linkedin: { name: 'briefcase', color: '#0A66C2', bg: colors.border },
      x: { name: 'logo-twitter', color: '#000000', bg: colors.border },
      instagram: { name: 'logo-instagram', color: '#E4405F', bg: colors.border },
      blog: { name: 'newspaper', color: '#F59E0B', bg: colors.border },
    };
    return icons[platform] || icons.x;
  };

  const getStatusConfig = (status: string) => {
    const configs: any = {
      posted: { label: 'Posted', color: '#10B981', bg: colors.border },
      failed: { label: 'Failed', color: '#EF4444', bg: colors.border },
      pending: { label: 'Pending', color: '#F59E0B', bg: colors.border },
    };
    return configs[status] || configs.posted;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Post History</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: colors.card }]}
            onPress={toggleTheme}
          >
            <Ionicons name={colorScheme === 'dark' ? 'moon' : 'sunny'} size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconButton, { backgroundColor: colors.card }]}>
            <Ionicons name="options" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats Cards */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScroll}>
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.border }]}>
              <Ionicons name="arrow-forward" size={20} color={colors.primary} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Posted</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>{totalPosted}</Text>
            </View>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.border }]}>
              <Ionicons name="close-circle" size={20} color={colors.error} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Failed</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>{totalFailed}</Text>
            </View>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.border }]}>
              <Ionicons name="time" size={20} color={colors.warning} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Pending</Text>
              <Text style={[styles.statValue, { color: colors.text }]}>{totalPending}</Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        {(['all', 'success', 'failed'] as FilterType[]).map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterTab,
              { backgroundColor: activeFilter === filter ? colors.primary : colors.card },
            ]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text
              style={[
                styles.filterText,
                { color: activeFilter === filter ? '#FFFFFF' : colors.text },
              ]}
            >
              {filter === 'success' ? 'Success' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Posts List */}
      <ScrollView style={styles.postsList} showsVerticalScrollIndicator={false}>
        {Object.entries(groupedPosts).map(([dateGroup, groupPosts]) => {
          if (groupPosts.length === 0) return null;

          return (
            <View key={dateGroup} style={styles.dateGroup}>
              <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>
                {dateGroup}
              </Text>

              {groupPosts.map((post: any) => {
                const platformInfo = getPlatformIcon(post.platform);
                const statusInfo = getStatusConfig(post.status);

                return (
                  <View
                    key={post.id}
                    style={[styles.postCard, { backgroundColor: colors.card }]}
                  >
                    <View style={[styles.platformIconContainer, { backgroundColor: platformInfo.bg }]}>
                      <Ionicons name={platformInfo.name as any} size={24} color={platformInfo.color} />
                    </View>

                    <View style={styles.postContent}>
                      <Text style={[styles.postTitle, { color: colors.text }]} numberOfLines={1}>
                        {post.title}
                      </Text>
                      <View style={styles.postMeta}>
                        <Text style={[styles.postMetaText, { color: colors.textSecondary }]}>
                          {post.platform === 'linkedin' ? 'LinkedIn' : post.platform === 'x' ? 'X (Twitter)' : post.platform === 'instagram' ? 'Instagram' : 'Blog'} • {post.time}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.postActions}>
                      <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                        <Text style={[styles.statusText, { color: statusInfo.color }]}>
                          {statusInfo.label}
                        </Text>
                      </View>
                      {post.status === 'failed' && (
                        <TouchableOpacity
                          style={[styles.retryButton, { borderColor: colors.primary }]}
                          onPress={() => retryMutation.mutate(post.id)}
                        >
                          <Text style={[styles.retryText, { color: colors.primary }]}>Retry</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsScroll: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
    minWidth: 160,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statContent: {
    gap: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  filterTabs: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  filterTab: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  postsList: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  dateGroup: {
    marginBottom: Spacing.lg,
  },
  dateLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  postCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  platformIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  postContent: {
    flex: 1,
  },
  postTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postMetaText: {
    fontSize: 13,
  },
  postActions: {
    alignItems: 'flex-end',
    gap: Spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  retryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  retryText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
