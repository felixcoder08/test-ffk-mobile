import { Redirect } from 'expo-router';
import { useAuth } from '../features/auth/auth-context';
import { FeedScreen } from '../features/feed/components/feed-screen';

export default function FeedPage() {
  const { username, isRestoring } = useAuth();

  if (isRestoring) return null;
  if (!username) return <Redirect href="/login" />;
  return <FeedScreen />;
}
