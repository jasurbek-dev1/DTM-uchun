import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, storage, generateUniqueCode } from '../utils/storage';

interface AuthContextType {
  user: User | null;
  login: (firstName: string, lastName: string) => User;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    storage.initializeSampleData();
  }, []);

  const login = (firstName: string, lastName: string): User => {
    const uniqueCode = generateUniqueCode();
    const newUser: User = {
      id: Date.now().toString(),
      firstName,
      lastName,
      uniqueCode,
      createdAt: new Date().toISOString(),
    };

    storage.saveUser(newUser);
    storage.setCurrentUser(newUser);
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    storage.setCurrentUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
