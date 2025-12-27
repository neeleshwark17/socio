import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';
import { useThemeStore } from '../store/themeStore';

const NOTIFICATIONS = [
  {
    id: '1',
    title: 'Post Scheduled',
    message: 'Your AI draft "The future of automation" is scheduled for tomorrow at 9:00 AM.',
    time: '2m ago',
    icon: 'calendar',
    iconColor: '#2563EB',
    unread: true,
  },
  {
    id: '2',
    title: 'Growth Spike!',
    message: 'Your last post on LinkedIn is performing 40% better than average.',
    time: '1h ago',
    icon: 'trending-up',
    iconColor: '#10B981',
    unread: true,
  },
  {
    id: '3',
    title: 'New Suggestions',
    message: 'AI has generated 3 new content ideas based on your latest interests.',
    time: '5h ago',
    icon: 'sparkles',
    iconColor: '#F59E0B',
    unread: false,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
        <TouchableOpacity>
          <Text style={[styles.markRead, { color: colors.primary }]}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {NOTIFICATIONS.map((item) => (
          <View key={item.id} style={[styles.notificationCard, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
            <View style={[styles.iconContainer, { backgroundColor: item.iconColor + '20' }]}>
              <Ionicons name={item.icon as any} size={20} color={item.iconColor} />
            </View>
            <View style={styles.textContainer}>
              <View style={styles.topRow}>
                <Text style={[styles.notifTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.notifTime, { color: colors.textSecondary }]}>{item.time}</Text>
              </View>
              <Text style={[styles.notifMessage, { color: colors.textSecondary }]}>{item.message}</Text>
            </View>
            {item.unread && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
          </View>
        ))}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    marginTop: 40,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  markRead: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  notificationCard: {
    flexDirection: 'row',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  notifTime: {
    fontSize: 12,
  },
  notifMessage: {
    fontSize: 14,
    lineHeight: 20,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
    marginTop: 22,
  },
});
