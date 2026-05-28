import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface NavItem {
  id: string;
  path: string;
  icon: string;
  label: string;
  disabled?: boolean;
}

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useApp();

  const items: NavItem[] = [
    { id: 'dashboard', path: '/dashboard', icon: '🏠', label: '首頁' },
    { id: 'rooms', path: '/rooms', icon: '📅', label: '會議室' },
    { id: 'desks', path: '/desks', icon: '💺', label: '座位預訂', disabled: true },
    { id: 'visitors', path: '/visitors', icon: '🚪', label: '訪客管理', disabled: true },
    { id: 'my-bookings', path: '/my-bookings', icon: '📊', label: '我的會議' },
  ];

  const adminItems: NavItem[] = [
    { id: 'admin-reports', path: '/admin/reports', icon: '📈', label: '使用率報表' },
    { id: 'admin-rooms', path: '/admin/rooms', icon: '⚙️', label: '會議室設定' },
  ];

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <aside className="w-52 bg-navy-dark text-white flex flex-col h-screen sticky top-0">
      <div className="p-4">
        <div className="bg-white text-navy-dark rounded-lg px-3 py-2 font-bold text-center text-lg">
          iSpace+
        </div>
        <p className="text-xs text-gray-300 text-center mt-1">智慧空間管理</p>
      </div>

      <nav className="flex-1 px-3 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            disabled={item.disabled}
            onClick={() => !item.disabled && navigate(item.path)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 my-0.5 rounded-lg text-sm transition ${
              isActive(item.path)
                ? 'bg-white/15 font-bold'
                : item.disabled
                ? 'text-gray-500 cursor-not-allowed'
                : 'hover:bg-white/10'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
            {item.disabled && (
              <span className="ml-auto text-[10px] bg-gray-700 px-1.5 rounded">即將推出</span>
            )}
          </button>
        ))}

        {user?.role === 'admin' && (
          <>
            <div className="border-t border-white/20 my-3"></div>
            <p className="text-xs text-gray-400 px-3 mb-1">管理員選單</p>
            {adminItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 my-0.5 rounded-lg text-sm transition ${
                  isActive(item.path) ? 'bg-white/15 font-bold' : 'hover:bg-white/10'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </>
        )}
      </nav>

      <div className="p-3 border-t border-white/20">
        <div className="flex items-center gap-2 px-2 py-1">
          <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center text-white text-sm font-bold">
            {user?.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate">{user?.name}</p>
            <p className="text-[10px] text-gray-400 truncate">{user?.department}</p>
          </div>
          <button
            onClick={logout}
            className="text-gray-400 hover:text-white text-xs"
            title="登出"
          >
            ⏻
          </button>
        </div>
      </div>
    </aside>
  );
}
