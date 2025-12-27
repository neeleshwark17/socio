import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../../constants/Colors';

const PLATFORMS = [
  { id: 'twitter', name: 'Twitter (X)', icon: 'logo-twitter', color: '#000000' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'logo-linkedin', color: '#0077B5' },
  { id: 'instagram', name: 'Instagram', icon: 'logo-instagram', color: '#E4405F' },
  { id: 'tiktok', name: 'TikTok', icon: 'logo-tiktok', color: '#000000' },
];

const FREQUENCIES = [
  { id: 'daily', label: 'Daily' },
  { id: 'thrice', label: '3x per week' },
  { id: 'weekly', label: 'Weekly' },
];

export default function ConnectScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [connected, setConnected] = useState<string[]>(['linkedin']);
  const [frequency, setFrequency] = useState('daily');
  const [preferredTime, setPreferredTime] = useState('9:00 AM');

  const toggleConnect = (id: string) => {
    if (connected.includes(id)) {
      setConnected(connected.filter(c => c !== id));
    } else {
      setConnected([...connected, id]);
    }
  };

  const handleFinish = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Connect & Schedule</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, { backgroundColor: colors.border } ]} />
        <View style={[styles.progressDot, { backgroundColor: colors.border } ]} />
        <View style={[styles.progressDot, { backgroundColor: colors.border } ]} />
        <View style={[styles.progressLine, { backgroundColor: colors.primary }]} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.textSection}>
          <Text style={[styles.title, { color: colors.text }]}>Finalize your setup</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Connect your channels and set your preferred posting schedule.
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Connect Channels</Text>
        <View style={styles.platformsList}>
          {PLATFORMS.map((platform) => {
            const isConnected = connected.includes(platform.id);
            return (
              <View key={platform.id} style={[styles.platformCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.platformInfo}>
                  <View style={[styles.platformIcon, { backgroundColor: platform.color + '15' }]}>
                    <Ionicons name={platform.icon as any} size={24} color={platform.color} />
                  </View>
                  <Text style={[styles.platformName, { color: colors.text }]}>{platform.name}</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.connectBtn,
                    { 
                      backgroundColor: isConnected ? colors.success : colors.primary,
                      borderColor: isConnected ? colors.success : colors.primary
                    }
                  ]}
                  onPress={() => toggleConnect(platform.id)}
                >
                  <Text style={[styles.connectBtnText, { color: isConnected ? colors.success : '#FFFFFF' }]}>
                    {isConnected ? 'Connected' : 'Connect'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Posting Frequency</Text>
        <View style={styles.frequencyRow}>
          {FREQUENCIES.map((freq) => (
            <TouchableOpacity
              key={freq.id}
              style={[
                styles.freqCard,
                { 
                  backgroundColor: frequency === freq.id ? colors.primary : colors.card,
                  borderColor: frequency === freq.id ? colors.primary : colors.border
                }
              ]}
              onPress={() => setFrequency(freq.id)}
            >
              <Text style={[styles.freqLabel, { color: frequency === freq.id ? '#FFFFFF' : colors.text }]}>
                {freq.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Ideal Posting Time</Text>
        <TouchableOpacity style={[styles.timePicker, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="time-outline" size={24} color={colors.primary} />
          <Text style={[styles.timeText, { color: colors.text }]}>{preferredTime}</Text>
          <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.finishButton, { backgroundColor: colors.primary }]}
          onPress={handleFinish}
        >
          <Text style={styles.finishButtonText}>Finishing Setup</Text>
          <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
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
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginVertical: Spacing.md,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  progressLine: {
    width: 32,
    height: 8,
    borderRadius: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  textSection: {
    marginVertical: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  platformsList: {
    gap: Spacing.sm,
  },
  platformCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  platformInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  platformIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  platformName: {
    fontSize: 16,
    fontWeight: '600',
  },
  connectBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: BorderRadius.sm,
  },
  connectBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  frequencyRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  freqCard: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: 'center',
  },
  freqLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  timePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.md,
  },
  timeText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: Spacing.lg,
  },
  finishButton: {
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
