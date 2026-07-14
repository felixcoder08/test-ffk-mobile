import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AUTH_ERRORS, BLOCKED_USER, MOCK_USERS } from './constants';

const SESSION_KEY = 'session_user';

interface AuthContextValue {
  username: string | null;
  isRestoring: boolean;
  login: (username: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [username, setUsername] = useState<string | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(SESSION_KEY)
      .then((stored) => setUsername(stored))
      .finally(() => setIsRestoring(false));
  }, []);

  // retourne le message d'erreur, ou null si la connexion passe
  const login = useCallback(async (user: string, password: string) => {
    if (user === BLOCKED_USER.username && password === BLOCKED_USER.password) {
      return AUTH_ERRORS.BLOCKED;
    }
    if (MOCK_USERS[user] !== password) {
      return AUTH_ERRORS.INVALID;
    }
    await AsyncStorage.setItem(SESSION_KEY, user);
    setUsername(user);
    return null;
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUsername(null);
  }, []);

  const value = useMemo(
    () => ({ username, isRestoring, login, logout }),
    [username, isRestoring, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé sous AuthProvider');
  }
  return context;
}
