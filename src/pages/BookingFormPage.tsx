import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import { FAKE_TEAM } from '../data/fakeData';
import type { TeamMember, NotificationSettings, Booking } from '../types';

interface FormAttendee {
  id: string;
  name: string;
  avatar: string;
}

export function BookingFormPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { rooms, bookings, setBookings, showToast } = useApp();

  const preRoomId = searchParams.get('roomId');
  const preTime = searchParams.get('time');
  const preRoom = rooms.find((r) => r.id === preRoomId) || rooms[1];

  const endTime = preTime
    ? `${(parseInt(preTime.split(':')[0]) + 1).toString().padStart(2, '0')}:00`
    : '17:00';

  const [form, setForm] = useState({
    roomId: preRoom.id,
    title: '',
    date: '2026-06-15',
    startTime: preTime || '16:00',
    endTime: preTime ? endTime : '17:00',
    attendees: [{ id: 'u1', name: '王小明 (主辦)', avatar: '王' }] as FormAttendee[],
    description: '',
    notifications: {
      line: true,
      email: true,
      calendar: true,
      reminder: false,
    } as NotificationSettings,
  });

  const [searchAttendee, setSearchAttendee] = useState('');
  const room = rooms.find((r) => r.id === form.roomId)!;

  const addAttendee = (member: TeamMember) => {
    if (!form.attendees.find((a) => a.id === member.id)) {
      setForm({
        ...form,
        attendees: [
          ...form.attendees,
          { id: member.id, name: member.name, avatar: member.avatar },
        ],
      });
      setSearchAttendee('');
    }
  };

  const removeAttendee = (id: string) => {
    if (id === 'u1') return;
    setForm({ ...form, attendees: form.attendees.filter((a) => a.id !== id) });
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      showToast('請填寫會議標題', 'error');
      return;
    }

    const newBooking: Booking = {
      id: `b_${Date.now()}`,
      title: form.title,
      roomId: form.roomId,
      roomName: room.name,
      date: form.date,
      start: form.startTime,
      end: form.endTime,
      attendees: form.attendees.length,
      organizer: '我',
      status: 'upcoming',
    };

    setBookings([newBooking, ...bookings]);
    navigate('/booking/success', {
      state: { booking: newBooking, notifications: form.notifications },
    });
  };

  const filteredTeam = FAKE_TEAM.filter(
    (m) =>
      m.name.toLowerCase().includes(searchAttendee.toLowerCase()) &&
      !form.attendees.find((a) => a.id === m.id)
  );

  const recommendedTime = '16:00';

  return (
    <div>
      <TopBar
        title="新增會議預訂"
        actions={
          <button
            onClick={() => navigate('/rooms')}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            ← 返回
          </button>
        }
      />

      <div className="p-6 max-w-3xl">
        <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-5">
          {/* 會議室 */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
              會議室 *
            </label>
            <div className="bg-gray-50 border border-gray-300 rounded-lg p-3 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <strong className="text-sm">{room.name}</strong>
                <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">{room.capacity} 人</span>
                {room.amenities.map((a) => (
                  <span key={a} className="text-xs bg-gray-200 px-2 py-0.5 rounded">
                    {a}
                  </span>
                ))}
              </div>
              <button className="text-xs text-navy hover:underline">變更</button>
            </div>
          </div>

          {/* 會議標題 */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
              會議標題 *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="例如:Q3 產品策略討論"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent"
            />
          </div>

          {/* 時間 */}
          <div className="grid grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">日期</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">開始</label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">結束</label>
              <input
                type="time"
                value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setForm({ ...form, startTime: recommendedTime, endTime: '17:00' });
                showToast('✨ 已套用推薦時段', 'info');
              }}
              className="px-3 py-2.5 text-xs bg-yellow-50 border border-yellow-300 hover:bg-yellow-100 rounded-lg font-semibold text-yellow-800"
            >
              ⏰ 智慧推薦
            </button>
          </div>

          {/* 與會者 */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
              與會者
            </label>
            <div className="border border-gray-300 rounded-lg p-3 bg-white relative">
              <div className="flex flex-wrap gap-2 mb-2">
                {form.attendees.map((a) => (
                  <span
                    key={a.id}
                    className="inline-flex items-center gap-1 bg-blue-50 text-navy px-2 py-1 rounded text-xs"
                  >
                    <span className="w-5 h-5 rounded-full bg-navy text-white flex items-center justify-center text-[10px]">
                      {a.avatar}
                    </span>
                    {a.name}
                    {a.id !== 'u1' && (
                      <button onClick={() => removeAttendee(a.id)} className="ml-1 hover:text-red-600">
                        ✕
                      </button>
                    )}
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={searchAttendee}
                onChange={(e) => setSearchAttendee(e.target.value)}
                placeholder="輸入姓名或 Email 加入..."
                className="w-full text-sm focus:outline-none"
              />

              {searchAttendee && filteredTeam.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                  {filteredTeam.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => addAttendee(m)}
                      className="w-full px-3 py-2 hover:bg-gray-50 flex items-center gap-2 text-left text-sm"
                    >
                      <span className="w-7 h-7 rounded-full bg-coral text-white flex items-center justify-center text-xs">
                        {m.avatar}
                      </span>
                      <div>
                        <p className="font-medium">{m.name}</p>
                        <p className="text-[10px] text-gray-500">{m.dept}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {form.attendees.length > 1 && (
              <p className="text-xs text-green-600 mt-1.5">
                💡 提示:已加入 {form.attendees.length} 人,在 {form.startTime} 都有空閒
              </p>
            )}
          </div>

          {/* 說明 */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
              會議說明
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              placeholder="議程、預期討論事項..."
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent resize-none"
            />
          </div>

          {/* 通知方式 */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">
              通知方式
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">
              {[
                { key: 'line' as const, label: 'Line 通知(主辦人 + 與會者)', icon: '💬' },
                { key: 'email' as const, label: 'Email 通知', icon: '📧' },
                { key: 'calendar' as const, label: '同步到 Outlook / Google Calendar', icon: '📅' },
                { key: 'reminder' as const, label: '開始前 15 分鐘提醒', icon: '⏰' },
              ].map((n) => (
                <label key={n.key} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.notifications[n.key]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        notifications: { ...form.notifications, [n.key]: e.target.checked },
                      })
                    }
                    className="rounded"
                  />
                  <span>{n.icon}</span>
                  <span>{n.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 按鈕 */}
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
            <button
              onClick={() => navigate('/rooms')}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              儲存草稿
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
            >
              確認預訂
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
