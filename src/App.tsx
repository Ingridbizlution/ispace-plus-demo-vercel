import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Toast } from './components/Toast';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { RoomsPage } from './pages/RoomsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { BookingFormPage } from './pages/BookingFormPage';
import { BookingSuccessPage } from './pages/BookingSuccessPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { BookingEditPage } from './pages/BookingEditPage';
import { AdminReportsPage } from './pages/AdminReportsPage';
import { AdminRoomsPage } from './pages/AdminRoomsPage';

/**
 * Layout: 有 sidebar 的頁面(已登入)
 */
function AppLayout({ children }: { children: React.ReactNode }) {
  const { user } = useApp();
  const location = useLocation();

  // 未登入 → 跳轉登入頁
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 預訂成功頁不顯示 sidebar(全螢幕展示)
  if (location.pathname === '/booking/success') {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-gray-50">{children}</main>
    </div>
  );
}

function AppRoutes() {
  const { user } = useApp();

  return (
    <Routes>
      {/* 登入頁 */}
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />

      {/* 已登入的頁面 */}
      <Route path="/dashboard" element={<AppLayout><DashboardPage /></AppLayout>} />
      <Route path="/rooms" element={<AppLayout><RoomsPage /></AppLayout>} />
      <Route path="/rooms/:id" element={<AppLayout><RoomDetailPage /></AppLayout>} />
      <Route path="/booking/new" element={<AppLayout><BookingFormPage /></AppLayout>} />
      <Route path="/booking/success" element={<AppLayout><BookingSuccessPage /></AppLayout>} />
      <Route path="/my-bookings" element={<AppLayout><MyBookingsPage /></AppLayout>} />
      <Route path="/bookings/:id/edit" element={<AppLayout><BookingEditPage /></AppLayout>} />
      <Route path="/admin/reports" element={<AppLayout><AdminReportsPage /></AppLayout>} />
      <Route path="/admin/rooms" element={<AppLayout><AdminRoomsPage /></AppLayout>} />

      {/* 預設 redirect */}
      <Route path="/" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
      <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
        <Toast />
      </AppProvider>
    </BrowserRouter>
  );
}
