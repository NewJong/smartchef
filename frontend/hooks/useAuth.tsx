import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/interfaces/User';
import { fetchData, onUnauthorized } from '@/utils/fetchData';

interface SignUpData {
  user_name: string;
  email: string;
  password: string;
  image: string | null;
}

interface AuthContextProps {
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: SignUpData) => Promise<void>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function AuthProvider({ children }: React.PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);

  const signOut = useCallback(async () => {
    await AsyncStorage.multiRemove(['token', 'user']);
    setUser(null);
  }, []);

  useEffect(() => {
    onUnauthorized(signOut);
    AsyncStorage.getItem('user')
      .then(stored => stored && setUser(JSON.parse(stored)))
      .catch(error => console.error('Failed to restore user:', error));
  }, [signOut]);

  const signIn = async (email: string, password: string) => {
    const { token, user } = await fetchData<{ token: string; user: User }>(
      'users/login',
      'POST',
      { email, password },
    );
    await AsyncStorage.multiSet([
      ['token', token],
      ['user', JSON.stringify(user)],
    ]);
    setUser(user);
  };

  const signUp = async (data: SignUpData) => {
    await fetchData('users/register', 'POST', data);
    await signIn(data.email, data.password);
  };

  const deleteAccount = async () => {
    if (!user) return;
    await fetchData(`users/delete/${user.id}`, 'DELETE');
    await signOut();
  };

  return (
    <AuthContext.Provider
      value={{ user, signIn, signUp, signOut, deleteAccount }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
