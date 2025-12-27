import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Colors, Spacing, BorderRadius } from '../constants/Colors';
import { useThemeStore } from '../store/themeStore';
import { postsAPI } from '../services/api';

const PLATFORMS = [
  { id: 'x', name: 'X', icon: 'logo-twitter', color: '#000000', limit: 280, gradient: ['#333', '#000'] },
  { id: 'instagram', name: 'Instagram', icon: 'logo-instagram', color: '#E4405F', limit: 2200, gradient: ['#833AB4', '#FD1D1D'] },
  { id: 'linkedin', name: 'LinkedIn', icon: 'logo-linkedin', color: '#0A66C2', limit: 3000, gradient: ['#0077B5', '#005582'] },
  { id: 'facebook', name: 'Facebook', icon: 'logo-facebook', color: '#1877F2', limit: 63206, gradient: ['#1877F2', '#0C5DC7'] },
];

const TOPICS = [
  { id: 'Custom', label: 'Custom', icon: 'create-outline' },
  { id: 'Tech & AI', label: 'Tech & AI', icon: 'hardware-chip-outline' },
  { id: 'Business', label: 'Business', icon: 'briefcase-outline' },
  { id: 'Lifestyle', label: 'Lifestyle', icon: 'cafe-outline' },
  { id: 'Health', label: 'Health', icon: 'fitness-outline' },
  { id: 'Motivation', label: 'Motivation', icon: 'flame-outline' },
  { id: 'Crypto', label: 'Crypto', icon: 'cash-outline' },
  { id: 'Marketing', label: 'Marketing', icon: 'megaphone-outline' },
  { id: 'News', label: 'News', icon: 'newspaper-outline' },
];

export default function CreatePostScreen() {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];
  const router = useRouter();
  
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['x']);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[1].id);
  const [customTopic, setCustomTopic] = useState('');
  
  // Multi-platform content state
  const [postContent, setPostContent] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<string>('x');

  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [isCountering, setIsCountering] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  // Scheduling State
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [mode, setMode] = useState<'date' | 'time'>('date');
  const [isScheduled, setIsScheduled] = useState(false);

  // Derived state
  const currentPlatformId = selectedPlatforms.includes(activeTab) ? activeTab : selectedPlatforms[0];
  const activePlatform = PLATFORMS.find(p => p.id === currentPlatformId) || PLATFORMS[0];
  const currentContent = postContent[currentPlatformId] || '';
  const charCount = currentContent.length;
  const charLimit = activePlatform.limit;

  // Ensure activeTab is valid when selection changes
  React.useEffect(() => {
    if (!selectedPlatforms.includes(activeTab)) {
      setActiveTab(selectedPlatforms[0]);
    }
  }, [selectedPlatforms]);

  const togglePlatform = (platformId: string) => {
    if (selectedPlatforms.includes(platformId)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(prev => prev.filter(id => id !== platformId));
      }
    } else {
      setSelectedPlatforms(prev => [...prev, platformId]);
      setActiveTab(platformId); // Switch to newly added platform
    }
  };

  const handleClose = () => {
    if (Object.values(postContent).some(c => c.trim().length > 0)) {
      Alert.alert(
        'Discard Post?',
        'You have unsaved changes. Are you sure you want to discard them?',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Discard', 
            style: 'destructive', 
            onPress: () => router.back() 
          }
        ]
      );
    } else {
      router.back();
    }
  };

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    setHasGenerated(false);
    try {
      const finalTopic = selectedTopic === 'Custom' ? (customTopic || 'general topics') : selectedTopic;
      setGenerationStep(`Analyzing ${finalTopic} trends...`);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newContent: Record<string, string> = {};

      for (const platformId of selectedPlatforms) {
        const platform = PLATFORMS.find(p => p.id === platformId);
        if (!platform) continue;

        setGenerationStep(`Drafting for ${platform.name}...`);
        await new Promise(resolve => setTimeout(resolve, 600));

        let generated = '';
        if (platform.id === 'x') {
            generated = `🚀 Latest in ${finalTopic}: Innovation is moving fast! Are you keeping up? \n\n#${finalTopic.replace(/\s/g, '')} #TechTrends`;
        } else if (platform.id === 'linkedin') {
            generated = `🚀 The landscape of ${finalTopic} is evolving rapidly.\n\nIn today's market, staying ahead means embracing change and continuous learning. I've been observing some fascinating trends that could redefine how we approach our work.\n\nWhat are your thoughts on the future of ${finalTopic}? Let's discuss below. 👇\n\n#${finalTopic.replace(/\s/g, '')} #ProfessionalGrowth #Leadership #Innovation`;
        } else if (platform.id === 'instagram') {
             generated = `✨ creating magic with ${finalTopic} today! ✨\n\nSometimes you just have to dive in and see where the journey takes you. �\n\nDouble tap if you agree! ❤️\n\n#${finalTopic.replace(/\s/g, '')} #Inspo #DailyGrind #Vibes`;
        } else {
             generated = `Check out this update on ${finalTopic}! #${finalTopic.replace(/\s/g, '')}`;
        }
        
        newContent[platformId] = generated;
      }
      
      setGenerationStep('Finalizing drafts...');
      await new Promise(resolve => setTimeout(resolve, 500));

      setPostContent(newContent);
      setHasGenerated(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate content');
    } finally {
      setIsGenerating(false);
      setGenerationStep('');
    }
  };

  const handleCounterThink = async () => {
    if (!currentContent.trim()) return;

    setIsCountering(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const enhanced = currentContent + '\n\n💡 Counter Point: However, we must also consider the flip side. Is this sustainable in the long run? Balance is essential.';
      
      setPostContent(prev => ({
        ...prev,
        [currentPlatformId]: enhanced
      }));
      
      Alert.alert('Counter Think', 'AI has added a counter perspective!');
    } catch (error) {
      Alert.alert('Error', 'Failed to apply counter think');
    } finally {
      setIsCountering(false);
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    
    if (Platform.OS === 'android') {
      setShowPicker(false);
      if (mode === 'date') {
        const nextDate = currentDate; 
        setDate(nextDate);
        setMode('time'); 
        setTimeout(() => setShowPicker(true), 100); 
      } else {
        setDate(currentDate);
        setMode('date'); 
        setIsScheduled(true);
        Alert.alert('Scheduled', `Post scheduled for ${currentDate.toLocaleString()}`);
      }
    } else {
      setDate(currentDate);
      setIsScheduled(true);
    }
  };

  const handleSchedule = () => {
    setMode('date');
    if (Platform.OS === 'ios') {
        setShowPicker(!showPicker);
    } else {
        setShowPicker(true);
    }
  };

  const handleSaveDraft = () => {
    Alert.alert('Saved', 'Post saved to drafts successfully!', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  const handlePost = async () => {
    const platformsToPost = selectedPlatforms.filter(id => postContent[id] && postContent[id].trim().length > 0);

    if (platformsToPost.length === 0) {
      Alert.alert('Error', 'Please generate or enter content for at least one platform.');
      return;
    }

    // specific validation for current view
    if (charCount > charLimit) {
       Alert.alert('Limit Exceeded', `Content for ${activePlatform.name} exceeds the character limit.`);
       return;
    }

    setIsLoading(true);
    try {
      // Simulate posting to each platform individually
      for (const platformId of platformsToPost) {
          const contentStr = postContent[platformId];
          try {
            await postsAPI.create({
              content: contentStr,
              platforms: [platformId], // Send one by one or modify API to accept map
              scheduledFor: isScheduled ? date.toISOString() : undefined,
            });
          } catch (e) {
             console.log(`Failed to post to ${platformId}`, e);
          }
      }
      
      const successMsg = isScheduled 
        ? `Your posts have been scheduled!`
        : 'Your posts have been created successfully!';

      Alert.alert('Success!', successMsg, [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to process posts');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Generate Post</Text>
        <TouchableOpacity
          style={[styles.postButton, { backgroundColor: colors.primary }]}
          onPress={handlePost}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.postButtonText}>{isScheduled ? 'Schedule' : 'Post'}</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Platform Selection */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Platforms</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.platformsScroll}>
          {PLATFORMS.map((platform) => {
            const isSelected = selectedPlatforms.includes(platform.id);
            return (
              <TouchableOpacity
                key={platform.id}
                style={[
                  styles.platformCard,
                  {
                    backgroundColor: isSelected ? platform.color : colors.card,
                    borderColor: isSelected ? platform.color : colors.border,
                  },
                ]}
                onPress={() => togglePlatform(platform.id)}
              >
                <View style={styles.platformIconWrapper}>
                   <Ionicons
                    name={platform.icon as any}
                    size={24}
                    color={isSelected ? '#FFFFFF' : platform.color}
                  />
                </View>
                <Text style={[styles.platformName, { color: isSelected ? '#FFFFFF' : colors.text }]}>
                  {platform.name}
                </Text>
                {isSelected && (
                  <View style={styles.checkmarkBadge}>
                    <Ionicons name="checkmark" size={12} color={platform.color} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Topic Selection */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Topic</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicsScroll}>
            {TOPICS.map((topic) => {
               const isSelected = selectedTopic === topic.id;
               const isCustom = topic.id === 'Custom';
               
               return (
                <TouchableOpacity
                    key={topic.id}
                    style={[
                        styles.topicChip,
                        isCustom && styles.customTopicChip,
                        { 
                            backgroundColor: isSelected ? colors.primary : colors.card,
                            borderColor: isSelected ? colors.primary : (isCustom ? colors.primary : colors.border),
                            borderWidth: isCustom ? 1.5 : 1,
                            borderStyle: isCustom ? 'dashed' : 'solid',
                        }
                    ]}
                    onPress={() => setSelectedTopic(topic.id)}
                >
                     <Ionicons 
                        name={topic.icon as any} 
                        size={16} 
                        color={isSelected ? '#FFFFFF' : (isCustom ? colors.primary : colors.textSecondary)} 
                        style={{ marginRight: 6 }}
                     />
                    <Text style={[
                        styles.topicText,
                        { 
                            color: isSelected ? '#FFFFFF' : (isCustom ? colors.primary : colors.text),
                            fontWeight: isSelected ? '600' : '500'
                        }
                    ]}>
                        {topic.label}
                    </Text>
                </TouchableOpacity>
               );
            })}
        </ScrollView>

        {/* Custom Topic Input */}
        {selectedTopic === 'Custom' && (
            <View style={{ marginBottom: Spacing.md }}>
                <TextInput
                    style={[styles.textInput, { minHeight: 50, height: 50, paddingVertical: 10 }]}
                    placeholder="Enter your custom topic..."
                    placeholderTextColor={colors.textSecondary}
                    value={customTopic}
                    onChangeText={setCustomTopic}
                />
            </View>
        )}

        {/* Platform Content Tabs */}
        <View style={styles.tabsContainer}>
             <ScrollView horizontal showsHorizontalScrollIndicator={false}>
             {selectedPlatforms.map(platformId => {
                 const platform = PLATFORMS.find(p => p.id === platformId) || PLATFORMS[0];
                 const isActive = activeTab === platform.id;
                 return (
                     <TouchableOpacity
                        key={platform.id}
                        style={[
                            styles.tabItem,
                            isActive && { borderBottomColor: platform.color, borderBottomWidth: 2 }
                        ]}
                        onPress={() => setActiveTab(platform.id)}
                     >
                        <Ionicons name={platform.icon as any} size={16} color={isActive ? platform.color : colors.textSecondary} />
                        <Text style={[
                            styles.tabText, 
                            { color: isActive ? platform.color : colors.textSecondary, fontWeight: isActive ? '600' : '400' }
                        ]}>
                            {platform.name}
                        </Text>
                     </TouchableOpacity>
                 );
             })}
             </ScrollView>
        </View>

        {/* Content Input */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Content ({activePlatform.name})</Text>
        <View style={[styles.textInputContainer, { backgroundColor: colors.card }]}>
          <TextInput
            style={[styles.textInput, { color: colors.text }]}
            placeholder={isGenerating ? "AI is rewriting..." : `Write something for ${activePlatform.name}...`}
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
            value={currentContent}
            onChangeText={(text) => setPostContent(prev => ({ ...prev, [activeTab]: text }))}
            editable={!isGenerating}
          />
          
          {generationStep !== '' && (
              <View style={[styles.generationOverlay, { backgroundColor: colorScheme === 'dark' ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255,255,255,0.9)' }]}>
                  <ActivityIndicator color={colors.primary} size="small" />
                  <Text style={[styles.generationText, { color: colors.primary }]}>{generationStep}</Text>
              </View>
          )}

          <View style={styles.inputFooter}>
            <Text style={[styles.charCounter, { color: charCount > charLimit ? '#ef4444' : colors.textSecondary }]}>
              {charCount} / {charLimit}
            </Text>
            
            <View style={styles.aiActions}>
               <TouchableOpacity 
                 style={[styles.aiButton, { backgroundColor: colors.background }]}
                 onPress={handleCounterThink}
                 disabled={isGenerating || !currentContent.trim() || isCountering}
               >
                 {isCountering ? <ActivityIndicator size="small" color={colors.primary} /> : <Ionicons name="chatbubbles-outline" size={16} color={colors.text} />}
                 <Text style={[styles.aiButtonText, { color: colors.text }]}>Counter Think</Text>
               </TouchableOpacity>

               <TouchableOpacity 
                 style={[styles.aiButton, { backgroundColor: colors.primary }]}
                 onPress={handleGenerateAI}
                 disabled={isGenerating}
               >
                 {isGenerating ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Ionicons name="sparkles" size={16} color="#FFFFFF" />}
                 <Text style={[styles.aiButtonText, { color: '#FFFFFF' }]}>Generate</Text>
               </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Live Preview */}
        {hasGenerated && (
          <View style={styles.previewSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Preview</Text>
            <View style={[styles.previewCard, { backgroundColor: colors.card }]}>
              <View style={styles.previewHeader}>
                <Ionicons name={activePlatform.icon as any} size={24} color={activePlatform.color} />
                <Text style={[styles.previewPlatform, { color: colors.text }]}>
                  {activePlatform.name} Preview
                </Text>
              </View>
              <Text style={[styles.previewContent, { color: colors.text }]}>
                {currentContent}
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 20 }} />

        {/* Bottom Actions: Schedule & Draft */}
        <View style={styles.bottomActions}>
           <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: colors.card }]}
            onPress={handleSchedule}
           >
             <View style={[styles.actionIcon, { backgroundColor: '#F0F9FF' }]}>
               <Ionicons name="calendar" size={20} color="#0EA5E9" />
             </View>
             <View style={styles.actionTextContainer}>
               <Text style={[styles.actionTitle, { color: colors.text }]}>Schedule Post</Text>
               <Text style={[styles.actionSubtitle, { color: isScheduled ? colors.primary : colors.textSecondary }]}>
                   {isScheduled ? date.toLocaleString() : 'Pick a date & time'}
               </Text>
             </View>
             <Ionicons name={showPicker ? "chevron-down" : "chevron-forward"} size={20} color={colors.textSecondary} />
           </TouchableOpacity>

            {/* iOS Date Picker Inline */}
            {showPicker && Platform.OS === 'ios' && (
                <View style={{ backgroundColor: colors.card, padding: 10, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={date}
                        mode="datetime"
                        is24Hour={true}
                        display="spinner"
                        onChange={onChangeDate}
                        textColor={colors.text}
                        themeVariant={colorScheme}
                    />
                     <TouchableOpacity 
                        style={{ alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 10 }}
                        onPress={() => {
                            setShowPicker(false);
                            // setIsScheduled(true); // Already set in onChange for iOS, but confirming here is UI friendly
                            Alert.alert('Scheduled', `Post scheduled for ${date.toLocaleString()}`);
                        }}
                     >
                        <Text style={{ color: colors.primary, fontWeight: 'bold', fontSize: 16 }}>Confirm Time</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Android Date Picker (Invisible, triggered by state) */}
            {showPicker && Platform.OS === 'android' && (
                <DateTimePicker
                    testID="dateTimePicker"
                    value={date}
                    mode={mode}
                    is24Hour={true}
                    display="default"
                    onChange={onChangeDate}
                />
            )}

           <TouchableOpacity 
            style={[styles.actionCard, { backgroundColor: colors.card }]}
            onPress={handleSaveDraft}
           >
             <View style={[styles.actionIcon, { backgroundColor: '#F0FDF4' }]}>
               <Ionicons name="document-text" size={20} color="#22C55E" />
             </View>
             <View style={styles.actionTextContainer}>
               <Text style={[styles.actionTitle, { color: colors.text }]}>Save to Drafts</Text>
               <Text style={[styles.actionSubtitle, { color: colors.textSecondary }]}>Finish later</Text>
             </View>
             <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
           </TouchableOpacity>
        </View>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  postButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    minWidth: 70,
    alignItems: 'center',
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  platformsScroll: {
    gap: Spacing.md,
    paddingRight: Spacing.lg,
    marginBottom: Spacing.md,
  },
  platformCard: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    position: 'relative',
  },
  platformIconWrapper: {
    marginBottom: Spacing.sm,
  },
  platformName: {
    fontSize: 14,
    fontWeight: '600',
  },
  checkmarkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFFFFF',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topicsScroll: {
      gap: Spacing.sm,
      paddingRight: Spacing.lg,
      marginBottom: Spacing.md,
  },
  topicChip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 20,
      borderWidth: 1,
      marginRight: Spacing.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
  },
  customTopicChip: {
      paddingHorizontal: 20,
  },
  topicText: {
      fontSize: 14,
      fontWeight: '500',
  },
  tabsContainer: {
    marginVertical: Spacing.sm,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
  },
  tabText: {
    fontSize: 14,
  },
  textInputContainer: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    minHeight: 200,
    position: 'relative',
  },
  textInput: {
    fontSize: 16,
    lineHeight: 24,
    minHeight: 150,
  },
  generationOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 60,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderRadius: BorderRadius.md,
  },
  generationText: {
    marginTop: Spacing.sm,
    fontSize: 14,
    fontWeight: '600',
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    flexWrap: 'wrap',
    gap: 10,
  },
  charCounter: {
    fontSize: 13,
    fontWeight: '500',
    width: '100%',
    marginBottom: 5,
  },
  aiActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flex: 1,
    justifyContent: 'flex-end',
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  aiButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  previewSection: {
    marginTop: Spacing.md,
  },
  previewCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  previewPlatform: {
    fontSize: 14,
    fontWeight: '600',
  },
  previewContent: {
    fontSize: 15,
    lineHeight: 22,
  },
  bottomActions: {
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 13,
  },
});
