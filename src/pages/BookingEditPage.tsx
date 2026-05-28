import { useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TopBar } from '../components/TopBar';
import type { Booking } from '../types';

interface LocationState {
  booking?: Booking;
}

export function BookingEditPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const { bookings, setBookings, showToast } = useApp();

  const state = (location.state as LocationState) || {};
  const original = state.booking || bookings.find((b) => b.id === id);
  const [form, setForm] = useState<Booking | null>(original ? { ...original } : null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  if (!form) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">會議不存在</p>
        <button onClick={() => navigate('/my-bookings')} className="mt-4 text-coral">
          回到我的會議
        </button>
      </div>
    );
  }

  const handleSave = () => {
    setBookings(bookings.map((b) => (b.id === form.id ? form : b)));
    showToast('變更已儲存,與會者已收到通知');
    navigate('/my-bookings');
  };

  const handleCancel = () => {
    setBookings(bookings.filter((b) => b.id !== form.id));
    setShowCancelModal(false);
    showToast(`已取消「${form.title}」,通知已發送`);
    navigate('/my-bookings');
  };

  return (
    <div>
      <TopBar
        title={`編輯會議 - ${form.title}`}
        actions={
          <button
            onClick={() => navigate('/my-bookings')}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            ← 返回
          </button>
        }
      />

      <div className="p-6 max-w-3xl">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-4 text-sm text-yellow-800">
          ⚠️ 您正在編輯一個已通知與會者的會議。變更後,所有與會者將收到變更通知
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">會議標題</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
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
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">結束</label>
              <input
                type="time"
                value={form.end}
                onChange={(e) => setForm({ ...form, end: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">變更通知</label>
            <div className="bg-gray-50 rounded-lg p-3 space-y-2 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked /> 透過 Line 通知變更
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked /> 透過 Email 通知變更
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked /> 同步更新 Calendar
              </label>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <button
              onClick={() => setShowCancelModal(true)}
              className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold"
            >
              🗑️ 取消這場會議
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => navigate('/my-bookings')}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                放棄變更
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 text-sm bg-coral hover:bg-coral-dark text-white rounded-lg font-semibold"
              >
                儲存變更
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 取消確認彈窗 */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-slide-in">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold text-red-600 mb-2">⚠️ 確定要取消這場會議?</h3>
            <p className="text-sm text-gray-600 mb-4">
              會議室將釋出,{form.attendees} 位與會者將收到取消通知
            </p>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="取消原因(選填,將發送給與會者)"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none"
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                不取消
              </button>
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold"
              >
                確定取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
