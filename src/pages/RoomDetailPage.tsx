import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import { TIMELINE_SLOTS } from '../data/fakeData';

export function RoomDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { rooms } = useApp();
  const room = rooms.find((r) => r.id === id) || rooms[1];

  return (
    <div>
      <TopBar
        title={room.name}
        subtitle={`👥 容量 ${room.capacity} 人 · ${room.amenities.join(' / ')}`}
        actions={
          <>
            <button
              onClick={() => navigate('/rooms')}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              ← 返回
            </button>
            <button
              onClick={() => navigate(`/booking/new?roomId=${room.id}`)}
              className="px-4 py-1.5 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
            >
              + 預訂此會議室
            </button>
          </>
        }
      />

      <div className="p-6">
        {/* 日期切換 */}
        <div className="bg-white rounded-xl p-4 mb-4 border border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              ← 昨天
            </button>
            <strong className="text-base">2026/06/15 (星期一)</strong>
            <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              明天 →
            </button>
          </div>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 text-xs bg-navy-dark text-white rounded-lg">日</button>
            <button className="px-3 py-1.5 text-xs border border-gray-300 rounded-lg hover:bg-gray-50">週</button>
            <button className="px-3 py-1.5 text-xs border border-gray-300 rounded-lg hover:bg-gray-50">月</button>
          </div>
        </div>

        {/* 時間軸 */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {TIMELINE_SLOTS.map((slot, i) => {
            const handleClick = () => {
              if (slot.status === 'available' || slot.status === 'recommended') {
                navigate(`/booking/new?roomId=${room.id}&time=${slot.time}`);
              }
            };

            return (
              <div
                key={i}
                className="grid grid-cols-[80px_1fr] border-b border-gray-100 last:border-0"
              >
                <div className="px-3 py-3 text-xs text-gray-500 border-r border-gray-100 flex items-center">
                  {slot.time}
                </div>
                <div
                  onClick={handleClick}
                  className={`px-4 py-3 flex items-center text-sm transition ${
                    slot.status === 'available'
                      ? 'hover:bg-gray-50 cursor-pointer text-gray-500'
                      : slot.status === 'booked'
                      ? 'bg-red-50 text-red-700 font-medium'
                      : slot.status === 'booked_cont'
                      ? 'bg-red-50/50 text-red-600 text-xs'
                      : slot.status === 'recommended'
                      ? 'bg-yellow-50 hover:bg-yellow-100 cursor-pointer text-yellow-800 font-semibold'
                      : 'bg-gray-50 text-gray-400'
                  }`}
                >
                  {slot.status === 'available' && '空閒 (點擊預訂)'}
                  {slot.status === 'booked' && `⏰ ${slot.title} - ${slot.duration}`}
                  {slot.status === 'booked_cont' && '↑ 接續中'}
                  {slot.status === 'recommended' && '💡 空閒 - 推薦時段 (與會者都有空閒)'}
                  {slot.status === 'lunch' && '— 午休時段 —'}
                  {slot.status === 'off' && '— 下班時段 —'}
                </div>
              </div>
            );
          })}
        </div>

        {/* 智慧推薦 */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-blue-900">智慧推薦時段</p>
            <p className="text-xs text-blue-700 mt-1">
              根據你的行事曆與 3 位常合作同事的空閒,推薦 <strong>16:00 - 17:00</strong> 最適合
            </p>
          </div>
          <button
            onClick={() => navigate(`/booking/new?roomId=${room.id}&time=16:00`)}
            className="px-4 py-2 text-xs bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold whitespace-nowrap"
          >
            使用此時段
          </button>
        </div>
      </div>
    </div>
  );
}
