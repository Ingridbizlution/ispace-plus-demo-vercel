import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import type { RoomStatus } from '../types';

export function RoomsPage() {
  const navigate = useNavigate();
  const { rooms } = useApp();
  const [filters, setFilters] = useState({ floor: 'all', capacity: 0, status: 'all' });

  const filteredRooms = rooms.filter((r) => {
    if (filters.floor !== 'all' && r.floor !== filters.floor) return false;
    if (filters.capacity > 0 && r.capacity < filters.capacity) return false;
    if (filters.status !== 'all' && r.status !== filters.status) return false;
    return true;
  });

  const statusBadge = (status: RoomStatus, releaseIn?: number) => {
    const map = {
      available: { bg: 'bg-green-100', text: 'text-green-700', label: '空閒' },
      busy: { bg: 'bg-red-100', text: 'text-red-700', label: '使用中' },
      soon: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: `${releaseIn} 分後空閒` },
    };
    const s = map[status];
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.bg} ${s.text}`}>
        {s.label}
      </span>
    );
  };

  const amenityIcon = (a: string) => {
    if (a === '投影機') return '📺';
    if (a === '視訊') return '📞';
    if (a === '麥克風') return '🎤';
    if (a === '白板') return '✏️';
    return '🎵';
  };

  return (
    <div>
      <TopBar
        title="📅 會議室預訂"
        actions={
          <button
            onClick={() => navigate('/booking/new')}
            className="px-4 py-1.5 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
          >
            + 新增預訂
          </button>
        }
      />

      <div className="p-6">
        {/* 篩選列 */}
        <div className="bg-white rounded-xl p-4 mb-6 border border-gray-200 flex gap-4 items-end flex-wrap">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">日期</label>
            <input
              type="date"
              defaultValue="2026-06-15"
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">樓層</label>
            <select
              value={filters.floor}
              onChange={(e) => setFilters({ ...filters, floor: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="all">全部樓層</option>
              <option value="2F">2F</option>
              <option value="3F">3F</option>
              <option value="4F">4F</option>
              <option value="5F">5F</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">容量</label>
            <select
              value={filters.capacity}
              onChange={(e) => setFilters({ ...filters, capacity: parseInt(e.target.value) })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="0">不限</option>
              <option value="4">4 人以上</option>
              <option value="8">8 人以上</option>
              <option value="12">12 人以上</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">狀態</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="all">全部</option>
              <option value="available">空閒中</option>
              <option value="soon">即將釋出</option>
            </select>
          </div>
          <div className="ml-auto text-xs text-gray-500">共 {filteredRooms.length} 間</div>
        </div>

        {/* 會議室網格 */}
        <div className="grid grid-cols-3 gap-4">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              onClick={() => navigate(`/rooms/${room.id}`)}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition cursor-pointer"
            >
              {/* 照片佔位 */}
              <div className="h-24 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400 text-xs">
                [ {room.name} 照片 ]
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm">{room.name}</h3>
                  {statusBadge(room.status, room.releaseIn)}
                </div>

                <div className="text-xs text-gray-600 mb-3">
                  👥 {room.capacity} 人 · {room.amenities.map((a) => `${amenityIcon(a)} ${a}`).join(' · ')}
                </div>

                {room.status === 'busy' && (
                  <div className="text-[10px] text-red-600 mb-2">⏰ {room.current}</div>
                )}

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/booking/new?roomId=${room.id}`);
                  }}
                  className={`w-full text-xs py-2 rounded-lg font-semibold transition ${
                    room.status === 'available'
                      ? 'bg-coral hover:bg-coral-dark text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {room.status === 'available'
                    ? '立即預訂'
                    : room.status === 'busy'
                    ? '查看時段'
                    : '預訂下個時段'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
