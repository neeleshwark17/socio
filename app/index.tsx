import { Redirect } from 'expo-router';
import { useAuthStore } from '../store/authStore';

export default function Index() {
  const { token } = useAuthStore();

  // If not authenticated, go to welcome screen
  if (!token) {
    return <Redirect href="/(auth)/welcome" />;
  }

  // If authenticated, go to main app
  return <Redirect href="/(tabs)" />;
}
