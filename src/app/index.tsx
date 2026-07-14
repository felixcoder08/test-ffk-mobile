import { Redirect } from 'expo-router';
import { useAuth } from '../features/auth/auth-context';

export default function Index() {
  const { username, isRestoring } = useAuth();

  if (isRestoring) return null;
  return <Redirect href={username ? '/feed' : '/login'} />;
}
