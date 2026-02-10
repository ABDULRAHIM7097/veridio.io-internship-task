import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AppContextType {
  currentPage: string;
  navigateTo: (page: string) => void;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState<User | null>(null);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
  };

  const login = (userData: User) => {
    setUser(userData);
    if (userData.role === 'admin') {
      navigateTo('admin-dashboard');
    } else {
      navigateTo('candidate-dashboard');
    }
  };

  const logout = () => {
    setUser(null);
    navigateTo('landing');
  };

  return (
    <AppContext.Provider value={{ currentPage, navigateTo, user, login, logout }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
