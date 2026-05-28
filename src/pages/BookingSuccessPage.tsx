import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { INITIAL_BOOKINGS } from '../data/fakeData';
import type { Booking, NotificationSettings } from '../types';

interface LocationState {
  booking?: Booking;
  notifications?: NotificationSettings;
}

export function BookingSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState) || {};
  const booking = state.booking || INITIAL_BOOKINGS[0];
  const notifications: NotificationSettings = state.notifications || {
    line: true,
    email: true,
    calendar: true,
    reminder: false,
  };
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      navigate('/dashboard');
    }
  }, [countdown, navigate]);

  const enabledChannels = [
    notifications.line && 'Line',
    notifications.email && 'Email',
    notifications.calendar && 'Calendar',
  ]
    .filter(Boolean)
    .join(' + ');

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="max-w-lg w-full text-center">
        {/* 大勾勾 */}
        <div className="inline-block mb-4 animate-scale-in">
          <div className="w-24 h-24 rounded-full bg-green-500 text-white flex items-center justify-center text-5xl mx-auto shadow-lg">
            ✓
          </div>
        </div>

        <h1 className="text-3xl font-bold text-navy-dark mb-2">預訂成功!</h1>
        <p className="text-gray-600 mb-6">您的會議已建立,並已通知所有與會者</p>

        {/* 會議卡片 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 text-left shadow-sm mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">{booking.title}</h2>
            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
              已確認
            </span>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <p>⏰ {booking.date} {booking.start} - {booking.end}</p>
            <p>📍 {booking.roomName}</p>
            <p>👥 {booking.attendees} 位與會者</p>
            <p>🔔 已啟用:{enabledChannels}</p>
          </div>
        </div>

        {/* 已採取行動 */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-left mb-6">
          <p className="text-sm font-bold text-navy mb-2">📨 我們已為您完成:</p>
          <div className="space-y-1 text-sm text-gray-700">
            {notifications.line && <p>✓ 透過 Line 通知 {booking.attendees - 1} 位與會者</p>}
            {notifications.email && <p>✓ 寄送邀請函到 {booking.attendees} 個 Email</p>}
            {notifications.calendar && <p>✓ 加入 Outlook / Google Calendar</p>}
            {notifications.reminder && <p>✓ 預訂前 15 分鐘將傳送提醒</p>}
          </div>
        </div>

        {/* 按鈕 */}
        <div className="flex justify-center gap-3 mb-3">
          <button
            onClick={() => navigate('/my-bookings')}
            className="px-5 py-2.5 text-sm border border-gray-300 hover:bg-gray-50 rounded-lg font-medium"
          >
            查看我的會議
          </button>
          <button
            onClick={() => navigate('/booking/new')}
            className="px-5 py-2.5 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
          >
            + 再預訂另一場
          </button>
        </div>

        <p className="text-xs text-gray-400">{countdown} 秒後自動跳回首頁...</p>
      </div>
    </div>
  );
}
