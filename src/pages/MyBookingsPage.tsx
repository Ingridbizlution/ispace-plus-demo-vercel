import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import type { BookingStatus, Booking } from '../types';

export function MyBookingsPage() {
  const navigate = useNavigate();
  const { bookings, setBookings, showToast } = useApp();
  const [tab, setTab] = useState<'upcoming' | 'finished' | 'organizer' | 'invited'>('upcoming');
  const [search, setSearch] = useState('');

  const tabs = [
    { id: 'upcoming' as const, label: '即將到來', count: bookings.filter((b) => b.status !== 'finished').length },
    { id: 'finished' as const, label: '已結束', count: 23 },
    { id: 'organizer' as const, label: '我主辦', count: bookings.filter((b) => b.organizer === '我').length },
    { id: 'invited' as const, label: '受邀參加', count: 15 },
  ];

  let filtered = bookings;
  if (tab === 'organizer') filtered = filtered.filter((b) => b.organizer === '我');
  if (search) filtered = filtered.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()));

  const statusBadge = (status: BookingStatus) => {
    const map: Record<BookingStatus, { bg: string; text: string; label: string }> = {
      in_progress: { bg: 'bg-red-100', text: 'text-red-700', label: '進行中' },
      soon: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: '即將開始' },
      upcoming: { bg: 'bg-green-100', text: 'text-green-700', label: '待開始' },
      finished: { bg: 'bg-gray-100', text: 'text-gray-700', label: '已結束' },
    };
    const s = map[status];
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
        {s.label}
      </span>
    );
  };

  const handleCancel = (booking: Booking) => {
    if (confirm(`確定取消「${booking.title}」嗎?`)) {
      setBookings(bookings.filter((b) => b.id !== booking.id));
      showToast('已取消會議,並通知與會者');
    }
  };

  return (
    <div>
      <TopBar
        title="📊 我的會議"
        actions={
          <button
            onClick={() => navigate('/booking/new')}
            className="px-4 py-1.5 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
          >
            + 新預訂
          </button>
        }
      />

      <div className="p-6">
        {/* Tab + 搜尋 */}
        <div className="bg-white rounded-xl border border-gray-200 mb-4 p-2 flex items-center gap-1 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-sm rounded-lg font-medium transition ${
                tab === t.id ? 'bg-coral text-white' : 'hover:bg-gray-50 text-gray-600'
              }`}
            >
              {t.label} ({t.count})
            </button>
          ))}
          <div className="ml-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 搜尋會議..."
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-64"
            />
          </div>
        </div>

        {/* 表格 */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">狀態</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">會議名稱</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">時間</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">會議室</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">人數</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">主辦</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">{statusBadge(booking.status)}</td>
                  <td className="px-4 py-3 font-semibold">{booking.title}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">
                    {booking.date} {booking.start}-{booking.end}
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{booking.roomName}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{booking.attendees} 人</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{booking.organizer}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        onClick={() => navigate(`/rooms/${booking.roomId}`)}
                        className="px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50"
                      >
                        查看
                      </button>
                      {booking.organizer === '我' && (
                        <>
                          <button
                            onClick={() => navigate(`/bookings/${booking.id}/edit`, { state: { booking } })}
                            className="px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50"
                          >
                            編輯
                          </button>
                          <button
                            onClick={() => handleCancel(booking)}
                            className="px-2 py-1 text-xs border border-red-300 text-red-600 rounded hover:bg-red-50"
                          >
                            取消
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-400 text-sm">
                    {search ? '沒有符合搜尋的會議' : '您目前沒有會議,點此預訂'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
