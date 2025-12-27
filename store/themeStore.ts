import { create } from 'zustand';
import { Appearance, ColorSchemeName } from 'react-native';

interface ThemeState {
  theme: 'light' | 'dark' | 'system';
  colorScheme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'system',
  colorScheme: Appearance.getColorScheme() === 'dark' ? 'dark' : 'light',
  
  setTheme: (theme) => {
    let colorScheme: 'light' | 'dark' = 'light';
    if (theme === 'system') {
      colorScheme = Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
    } else {
      colorScheme = theme;
    }
    set({ theme, colorScheme });
  },

  toggleTheme: () => {
    const current = get().colorScheme;
    const next = current === 'light' ? 'dark' : 'light';
    set({ theme: next, colorScheme: next });
  },
}));

// Listen for system theme changes
Appearance.addChangeListener(({ colorScheme }) => {
  const { theme, setTheme } = useThemeStore.getState();
  if (theme === 'system') {
    setTheme('system');
  }
});
