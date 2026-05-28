import { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { User, Booking, Room, ToastMessage } from '../types';
import { FAKE_USER, INITIAL_BOOKINGS, FAKE_ROOMS } from '../data/fakeData';

// ============================================
// 全域狀態 Context
// ============================================

interface AppContextValue {
  user: User | null;
  login: () => void;
  logout: () => void;
  bookings: Booking[];
  setBookings: (bookings: Booking[]) => void;
  rooms: Room[];
  setRooms: (rooms: Room[]) => void;
  toast: ToastMessage | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [rooms, setRooms] = useState<Room[]>(FAKE_ROOMS);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const login = () => {
    setUser(FAKE_USER);
    navigate('/dashboard');
  };

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        bookings,
        setBookings,
        rooms,
        setRooms,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
