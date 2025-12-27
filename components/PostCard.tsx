import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';
import { PLATFORMS, PlatformKey } from '../constants/Platforms';

interface PostCardProps {
  title: string;
  content: string;
  platform: PlatformKey;
  imageUrl?: string;
  status?: 'draft' | 'scheduled' | 'posted' | 'failed';
  scheduledTime?: string;
  onRegenerate?: () => void;
  onEdit?: () => void;
  onPublish?: () => void;
}

export default function PostCard({
  title,
  content,
  platform,
  imageUrl,
  status = 'draft',
  scheduledTime,
  onRegenerate,
  onEdit,
  onPublish,
}: PostCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const platformInfo = PLATFORMS[platform];

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Platform badges */}
      <View style={styles.platformBadges}>
        <View style={[styles.badge, { backgroundColor: platformInfo.color }]}>
          <Ionicons name={platformInfo.icon as any} size={16} color="#FFFFFF" />
        </View>
        {scheduledTime && (
          <View style={styles.timeContainer}>
            <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
            <Text style={[styles.timeText, { color: colors.textSecondary }]}>{scheduledTime}</Text>
          </View>
        )}
      </View>

      {/* Image if provided */}
      {imageUrl && (
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      )}

      {/* Content */}
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <View style={[styles.draftBadge, { backgroundColor: colors.background }]}>
          <Text style={[styles.draftText, { color: colors.textSecondary }]}>
            Draft: "{content.substring(0, 100)}{content.length > 100 ? '...' : ''}"
          </Text>
        </View>
      </View>

      {/* Actions */}
      {status === 'draft' && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, { borderColor: colors.border }]}
            onPress={onRegenerate}
          >
            <Ionicons name="refresh" size={18} color={colors.text} />
            <Text style={[styles.actionText, { color: colors.text }]}>Regenerate</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { borderColor: colors.border }]}
            onPress={onEdit}
          >
            <Ionicons name="create-outline" size={18} color={colors.text} />
            <Text style={[styles.actionText, { color: colors.text }]}>Edit Post</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Publish button */}
      {onPublish && (
        <TouchableOpacity
          style={[styles.publishButton, { backgroundColor: colors.primary }]}
          onPress={onPublish}
        >
          <Text style={styles.publishText}>Post Now</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  platformBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
    paddingBottom: 0,
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '500',
  },
  image: {
    width: '100%',
    height: 200,
    marginTop: Spacing.md,
  },
  content: {
    padding: Spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: Spacing.md,
    lineHeight: 28,
  },
  draftBadge: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  draftText: {
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.md,
    paddingTop: 0,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  publishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
    margin: Spacing.md,
    marginTop: 0,
    borderRadius: BorderRadius.md,
  },
  publishText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
