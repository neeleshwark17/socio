import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius } from '../../constants/Colors';

const TOPICS = [
  { id: 'tech', label: 'Technology', icon: 'laptop-outline' },
  { id: 'marketing', label: 'Marketing', icon: 'megaphone-outline' },
  { id: 'ai', label: 'AI & ML', icon: 'bulb-outline' },
  { id: 'crypto', label: 'Crypto', icon: 'logo-bitcoin' },
  { id: 'business', label: 'Business', icon: 'briefcase-outline' },
  { id: 'wellness', label: 'Wellness', icon: 'leaf-outline' },
  { id: 'travel', label: 'Travel', icon: 'airplane-outline' },
  { id: 'food', label: 'Food', icon: 'restaurant-outline' },
  { id: 'fashion', label: 'Fashion', icon: 'shirt-outline' },
  { id: 'gaming', label: 'Gaming', icon: 'game-controller-outline' },
  { id: 'realestate', label: 'Real Estate', icon: 'home-outline' },
  { id: 'art', label: 'Art', icon: 'color-palette-outline' },
];

export default function InterestsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['tech', 'ai', 'business']);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTopic = (id: string) => {
    if (selectedTopics.includes(id)) {
      setSelectedTopics(selectedTopics.filter(t => t !== id));
    } else {
      setSelectedTopics([...selectedTopics, id]);
    }
  };

  const handleContinue = () => {
    if (selectedTopics.length < 3) {
      Alert.alert('Select Topics', 'Please select at least 3 topics to help our AI.');
      return;
    }
    router.push('/(onboarding)/connect');
  };

  const filteredTopics = TOPICS.filter(t => 
    t.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Interests</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, { backgroundColor: colors.border }]} />
        <View style={[styles.progressLine, { backgroundColor: colors.primary }]} />
        <View style={[styles.progressDot, { backgroundColor: colors.border }]} />
        <View style={[styles.progressDot, { backgroundColor: colors.border }]} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.textSection}>
          <Text style={[styles.title, { color: colors.text }]}>What do you post about?</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Select at least 3 topics to help our AI generate relevant content for you.
          </Text>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            placeholder="Search categories"
            placeholderTextColor={colors.textSecondary + '80'}
            style={[styles.searchInput, { color: colors.text }]}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.grid}>
          {filteredTopics.map((topic) => {
            const isSelected = selectedTopics.includes(topic.id);
            return (
              <TouchableOpacity
                key={topic.id}
                style={[
                  styles.topicCard,
                  { 
                    backgroundColor: isSelected ? colors.primary : colors.card,
                    borderColor: isSelected ? colors.primary : colors.border
                  },
                ]}
                onPress={() => toggleTopic(topic.id)}
              >
                <View style={styles.topicHeader}>
                  <Ionicons 
                    name={topic.icon as any} 
                    size={24} 
                    color={isSelected ? '#FFFFFF' : colors.primary} 
                  />
                  {isSelected && (
                    <View style={styles.checkContainer}>
                      <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
                <Text style={[styles.topicLabel, { color: isSelected ? '#FFFFFF' : colors.text }]}>
                  {topic.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueButton, { backgroundColor: colors.primary }]}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/(onboarding)/connect')}>
          <Text style={[styles.skipText, { color: colors.textSecondary }]}>Skip for now</Text>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    height: 52,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    fontSize: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    justifyContent: 'space-between',
    paddingBottom: Spacing.xl,
  },
  topicCard: {
    width: '47%',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  topicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkContainer: {
    position: 'absolute',
    right: -4,
    top: -4,
  },
  topicLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    padding: Spacing.lg,
    gap: Spacing.md,
    alignItems: 'center',
  },
  continueButton: {
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
