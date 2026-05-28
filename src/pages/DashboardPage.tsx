import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import type { BookingStatus } from '../types';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, bookings } = useApp();
  const todayBookings = bookings.filter((b) => b.date === '2026-06-15');

  const statusColors: Record<BookingStatus, { bg: string; text: string; label: string }> = {
    in_progress: { bg: 'bg-red-100', text: 'text-red-700', label: '進行中' },
    soon: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: '即將開始' },
    upcoming: { bg: 'bg-green-100', text: 'text-green-700', label: '待開始' },
    finished: { bg: 'bg-gray-100', text: 'text-gray-700', label: '已結束' },
  };

  if (!user) return null;

  return (
    <div>
      <TopBar
        title={`👋 早安,${user.name.replace('王', '')}`}
        subtitle="今天是 2026/06/15 (週一) · 你今天有 3 場會議"
        actions={
          <>
            <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 relative">
              🔔 通知
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <button
              onClick={() => navigate('/booking/new')}
              className="px-4 py-1.5 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
            >
              + 新預訂
            </button>
          </>
        }
      />

      <div className="p-6">
        {/* KPI 卡片 */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div
            onClick={() => navigate('/my-bookings')}
            className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer"
          >
            <p className="text-xs text-gray-500 uppercase tracking-wide">今日會議</p>
            <p className="text-3xl font-bold text-navy-dark mt-1">3</p>
            <p className="text-xs text-gray-500 mt-1">下場: 14:00 大會議室</p>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer">
            <p className="text-xs text-gray-500 uppercase tracking-wide">待接待訪客</p>
            <p className="text-3xl font-bold text-coral mt-1">2</p>
            <p className="text-xs text-gray-500 mt-1">15:30 ABC 公司</p>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer">
            <p className="text-xs text-gray-500 uppercase tracking-wide">我的座位</p>
            <p className="text-xl font-bold text-green-600 mt-1">A-12 ✓</p>
            <p className="text-xs text-gray-500 mt-1">已簽到 / 2F 研發部</p>
          </div>

          <div
            onClick={() => navigate('/rooms')}
            className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer"
          >
            <p className="text-xs text-gray-500 uppercase tracking-wide">會議室空閒率</p>
            <p className="text-3xl font-bold text-yellow-600 mt-1">42%</p>
            <p className="text-xs text-gray-500 mt-1">本層樓 / 即時</p>
          </div>
        </div>

        {/* 今日會議 */}
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-700 mb-3">📅 今日我的會議</h2>
          <div className="space-y-2">
            {todayBookings.map((booking) => {
              const s = statusColors[booking.status];
              return (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl p-4 border border-gray-200 flex items-center justify-between hover:shadow-sm transition"
                >
                  <div>
                    <p className="font-semibold text-sm">{booking.title}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      ⏰ {booking.start} - {booking.end} · 📍 {booking.roomName} · 👥 {booking.attendees} 人
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${s.bg} ${s.text}`}>
                      {s.label}
                    </span>
                    <button
                      onClick={() => navigate(`/rooms/${booking.roomId}`)}
                      className="px-3 py-1 text-xs border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      查看
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 快速操作 */}
        <div>
          <h2 className="text-sm font-bold text-gray-700 mb-3">⚡ 快速操作</h2>
          <div className="grid grid-cols-4 gap-3">
            <button
              onClick={() => navigate('/booking/new')}
              className="bg-white rounded-xl p-4 border border-gray-200 hover:border-coral hover:shadow-md transition text-left"
            >
              <p className="text-2xl mb-1">📅</p>
              <p className="text-sm font-semibold">預訂會議室</p>
            </button>
            <button className="bg-white rounded-xl p-4 border border-gray-200 hover:border-coral hover:shadow-md transition text-left opacity-50 cursor-not-allowed">
              <p className="text-2xl mb-1">💺</p>
              <p className="text-sm font-semibold">預訂座位</p>
              <p className="text-[10px] text-gray-400 mt-0.5">即將推出</p>
            </button>
            <button className="bg-white rounded-xl p-4 border border-gray-200 hover:border-coral hover:shadow-md transition text-left opacity-50 cursor-not-allowed">
              <p className="text-2xl mb-1">🚪</p>
              <p className="text-sm font-semibold">邀請訪客</p>
              <p className="text-[10px] text-gray-400 mt-0.5">即將推出</p>
            </button>
            <button className="bg-white rounded-xl p-4 border border-gray-200 hover:border-coral hover:shadow-md transition text-left opacity-50 cursor-not-allowed">
              <p className="text-2xl mb-1">🔍</p>
              <p className="text-sm font-semibold">找同事</p>
              <p className="text-[10px] text-gray-400 mt-0.5">即將推出</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
