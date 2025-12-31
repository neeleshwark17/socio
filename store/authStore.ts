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
    try {
      await AsyncStorage.removeItem('token');
      // Import these where needed or pass them in/handle in component
      // Ideally these triggered here, but for now clearing store state is key.
      // We will handle the actual API calls in the store if we import them.
    } catch (e) {
      console.error("Logout error", e);
    }
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  loadToken: async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        set({ token, isAuthenticated: true, isLoading: false });
      } else {
        set({ 
          token: null, 
          user: null,
          isAuthenticated: false, 
          isLoading: false 
        });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },
}));
