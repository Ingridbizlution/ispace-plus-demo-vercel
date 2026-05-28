import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import type { Room } from '../types';

export function AdminRoomsPage() {
  const { rooms, setRooms, showToast } = useApp();
  const [editingId, setEditingId] = useState<string | null>(rooms[1]?.id || null);
  const [editForm, setEditForm] = useState<Room>({ ...rooms[1] });

  const startEdit = (room: Room) => {
    setEditingId(room.id);
    setEditForm({ ...room });
  };

  const handleSave = () => {
    setRooms(rooms.map((r) => (r.id === editingId ? { ...editForm } : r)));
    showToast('會議室設定已儲存');
  };

  const handleDelete = () => {
    if (confirm(`確定刪除 ${editForm.name}?`)) {
      setRooms(rooms.filter((r) => r.id !== editingId));
      setEditingId(null);
      showToast('已刪除會議室');
    }
  };

  return (
    <div>
      <TopBar
        title="⚙️ 會議室設定"
        actions={
          <button className="px-4 py-1.5 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold">
            + 新增會議室
          </button>
        }
      />

      <div className="p-6">
        <div className="grid grid-cols-[1fr_400px] gap-4">
          {/* 左側列表 */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">
                    會議室名稱
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">樓層</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">容量</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase">狀態</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr
                    key={room.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 ${
                      editingId === room.id ? 'bg-yellow-50' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-semibold">
                      {room.name}
                      {editingId === room.id && (
                        <span className="ml-2 px-1.5 py-0.5 bg-yellow-200 text-yellow-800 text-[10px] rounded">
                          編輯中
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{room.floor}</td>
                    <td className="px-4 py-3 text-gray-600">{room.capacity}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                        啟用
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => startEdit(room)}
                        className="px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50"
                      >
                        ✏️ 編輯
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 右側編輯抽屜 */}
          {editingId && (
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24 h-fit">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">編輯: {editForm.name}</h3>
                <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-gray-600">
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">照片</label>
                  <div className="h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs cursor-pointer hover:from-gray-200 hover:to-gray-300">
                    [ 點擊上傳照片 ]
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">名稱</label>
                  <input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">樓層</label>
                    <input
                      value={editForm.floor}
                      onChange={(e) => setEditForm({ ...editForm, floor: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">容量</label>
                    <input
                      type="number"
                      value={editForm.capacity}
                      onChange={(e) => setEditForm({ ...editForm, capacity: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">設備</label>
                  <div className="bg-gray-50 rounded p-2 grid grid-cols-2 gap-1 text-xs">
                    {['投影機', '視訊', '麥克風', '白板', '電視', '空調'].map((a) => (
                      <label key={a} className="flex items-center gap-1">
                        <input type="checkbox" defaultChecked={editForm.amenities?.includes(a)} />
                        <span>{a}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">
                    可預訂時段
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      defaultValue="08:00"
                      className="px-2 py-1.5 border border-gray-300 rounded text-sm"
                    />
                    <span>~</span>
                    <input
                      type="time"
                      defaultValue="20:00"
                      className="px-2 py-1.5 border border-gray-300 rounded text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase">狀態</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm">
                    <option>啟用</option>
                    <option>停用</option>
                    <option>維護中</option>
                  </select>
                </div>

                <div className="flex justify-between pt-3 border-t border-gray-100">
                  <button
                    onClick={handleDelete}
                    className="px-3 py-1.5 text-xs bg-red-600 hover:bg-red-700 text-white rounded"
                  >
                    🗑️ 刪除
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-1.5 text-xs bg-coral hover:bg-coral-dark text-white rounded font-semibold"
                    >
                      儲存
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
