import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Home, Calendar, Clock } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import { useThemeStore } from '../../store/themeStore';

import CustomTabBar from '../../components/CustomTabBar';

export default function TabLayout() {
  const { colorScheme } = useThemeStore();
  const colors = Colors[colorScheme];

  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'none',
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
              /* @ts-ignore */
              <Home size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="schedule"
        options={{
          title: 'Scheduler',
          tabBarIcon: ({ color, size, focused }) => (
              /* @ts-ignore */
              <Calendar size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, size, focused }) => (
              /* @ts-ignore */
              <Clock size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="generate"
        options={{
          href: null,
        }}
      />
      
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
