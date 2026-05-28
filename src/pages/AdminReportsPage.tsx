import { TopBar } from '../components/TopBar';
import { REPORT_DATA } from '../data/fakeData';

export function AdminReportsPage() {
  const data = REPORT_DATA;
  const dailyData = [40, 60, 75, 50, 85, 90, 70, 65, 80, 95, 72, 88, 76, 82, 91];
  const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
  const timeSlots = ['09-10', '10-11', '11-12', '13-14', '14-15', '15-16', '16-17', '17-18'];

  return (
    <div>
      <TopBar
        title="📈 會議室使用率報表"
        subtitle="最後更新: 2026/06/15 14:23"
        actions={
          <>
            <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg">
              <option>本月 (6月)</option>
              <option>上月</option>
              <option>本季</option>
            </select>
            <button className="px-4 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              📥 匯出 Excel
            </button>
          </>
        }
      />

      <div className="p-6">
        {/* KPI 卡片 */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase">總預訂數</p>
            <p className="text-3xl font-bold text-navy-dark mt-1">{data.kpis.totalBookings}</p>
            <p className="text-xs text-green-600 mt-1">↑ 12% vs 上月</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase">平均使用率</p>
            <p className="text-3xl font-bold text-coral mt-1">{data.kpis.avgUtilization}%</p>
            <p className="text-xs text-green-600 mt-1">↑ 8% vs 上月</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase">鬼會議比例</p>
            <p className="text-3xl font-bold text-yellow-600 mt-1">{data.kpis.ghostMeetings}%</p>
            <p className="text-xs text-green-600 mt-1">↓ 2% vs 上月</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-xs text-gray-500 uppercase">熱門時段</p>
            <p className="text-xl font-bold text-navy-dark mt-1">{data.kpis.peakTime}</p>
            <p className="text-xs text-gray-500 mt-1">使用率 {data.kpis.peakUtilization}%</p>
          </div>
        </div>

        {/* 圖表 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <h3 className="text-sm font-bold mb-4">📈 每日使用率趨勢 (本月)</h3>
            <div className="flex items-end justify-around h-40 px-2 border-b border-l border-gray-200 pb-2">
              {dailyData.map((h, i) => (
                <div
                  key={i}
                  className="bg-navy hover:bg-coral transition rounded-t cursor-pointer relative group"
                  style={{ width: '4%', height: `${h}%` }}
                >
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] bg-gray-800 text-white px-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                    {h}%
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">06/01 ~ 06/15</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200">
            <h3 className="text-sm font-bold mb-4">🕐 時段熱力圖</h3>
            <div className="grid grid-cols-8 gap-1 text-[10px]">
              <div></div>
              {weekDays.map((d) => (
                <div key={d} className="text-center text-gray-500 font-semibold">
                  {d}
                </div>
              ))}
              {timeSlots.map((t) => {
                // 一個 row 一個 fragment（用 React.Fragment 才能加 key）
                return [
                  <div key={`${t}-label`} className="text-gray-500 pr-1 text-right">
                    {t}
                  </div>,
                  ...[0, 1, 2, 3, 4, 5, 6].map((d) => {
                    // 固定 hash 而非隨機,避免每次 render 不一樣
                    const intensity = ((t.charCodeAt(0) + d * 7) % 10) / 10;
                    const isWeekend = d >= 5;
                    return (
                      <div
                        key={`${t}-${d}`}
                        className="aspect-square rounded"
                        style={{
                          background: isWeekend
                            ? '#f3f4f6'
                            : `rgba(249, 97, 103, ${intensity * 0.8 + 0.1})`,
                        }}
                        title={`使用率 ${Math.round(intensity * 100)}%`}
                      />
                    );
                  }),
                ];
              })}
            </div>
            <div className="flex items-center justify-end gap-1 text-[10px] mt-3 text-gray-500">
              <span>低</span>
              {[0.1, 0.3, 0.5, 0.7, 0.9].map((o) => (
                <div
                  key={o}
                  className="w-4 h-3 rounded"
                  style={{ background: `rgba(249, 97, 103, ${o})` }}
                />
              ))}
              <span>高</span>
            </div>
          </div>
        </div>

        {/* 排行表 */}
        <div className="bg-white rounded-xl p-5 border border-gray-200">
          <h3 className="text-sm font-bold mb-4">🏆 會議室使用率排行</h3>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">#</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">會議室</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">預訂次數</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">使用率</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">平均時長</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">鬼會議率</th>
                <th className="px-3 py-2 text-left text-xs font-bold text-gray-600 uppercase">建議</th>
              </tr>
            </thead>
            <tbody>
              {data.ranking.map((row) => (
                <tr key={row.rank} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-3 py-3">{row.rank}</td>
                  <td className="px-3 py-3 font-semibold">{row.name}</td>
                  <td className="px-3 py-3">{row.bookings}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        row.utilization >= 85
                          ? 'bg-red-100 text-red-700'
                          : row.utilization >= 50
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {row.utilization}%
                    </span>
                  </td>
                  <td className="px-3 py-3 text-gray-600">{row.avgDuration}</td>
                  <td className="px-3 py-3 text-gray-600">{row.ghostRate}%</td>
                  <td className="px-3 py-3">
                    {row.suggestion === 'expand' && (
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded font-medium">
                        考慮擴充
                      </span>
                    )}
                    {row.suggestion === 'low' && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded font-medium">
                        利用率低
                      </span>
                    )}
                    {!row.suggestion && <span className="text-gray-400">-</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
