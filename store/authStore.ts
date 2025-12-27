import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  plan: string;
  tone_preference: string;
  language: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  logout: () => Promise<void>;
  loadToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: true,
  isAuthenticated: false,
  
  setUser: (user) => set({ user, isAuthenticated: true }),
  
  setToken: async (token) => {
    await AsyncStorage.setItem('token', token);
    set({ token, isAuthenticated: true });
  },
  
  logout: async () => {
    await AsyncStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  loadToken: async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        set({ token, isAuthenticated: true, isLoading: false });
      } else {
        // Initialize with demo account for testing
        const demoToken = 'demo-token-12345';
        const demoUser = {
          id: 'demo-user-1',
          email: 'demo@socialflow.app',
          plan: 'premium',
          tone_preference: 'professional',
          language: 'en',
        };
        await AsyncStorage.setItem('token', demoToken);
        set({ 
          token: demoToken, 
          user: demoUser,
          isAuthenticated: true, 
          isLoading: false 
        });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },
}));
