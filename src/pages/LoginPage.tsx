import { useState, FormEvent } from 'react';
import { useApp } from '../context/AppContext';

export function LoginPage() {
  const { login, showToast } = useApp();
  const [form, setForm] = useState({
    tenantCode: 'mitac',
    email: 'ming@mitac.com.tw',
    password: '••••••••',
  });
  const [loading, setLoading] = useState(false);

  const handleLogin = (e?: FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast('登入成功！歡迎回來,小明 👋');
      login();
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-dark via-navy to-navy-dark flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-navy-dark text-white rounded-xl px-6 py-3 text-2xl font-bold">
            iSpace+
          </div>
          <p className="text-gray-500 text-sm mt-3">智慧空間管理平台</p>
        </div>

        {/* Demo 提示 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-5 text-xs text-yellow-800">
          💡 <strong>Demo 模式</strong>：已預填測試帳號,直接點「登入」即可體驗
        </div>

        <form onSubmit={handleLogin}>
          {/* 公司代碼 */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">
              公司代碼
            </label>
            <input
              type="text"
              value={form.tenantCode}
              onChange={(e) => setForm({ ...form, tenantCode: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent"
              placeholder="例如:mitac"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">
              公司 Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent"
            />
          </div>

          {/* 密碼 */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-700 mb-1 uppercase tracking-wide">
              密碼
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent"
            />
          </div>

          {/* 記住我 / 忘記密碼 */}
          <div className="flex items-center justify-between text-xs mb-5">
            <label className="flex items-center gap-1.5 text-gray-600">
              <input type="checkbox" className="rounded" />
              <span>記住我</span>
            </label>
            <a href="#" className="text-navy hover:underline">忘記密碼?</a>
          </div>

          {/* 登入按鈕 */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-coral hover:bg-coral-dark text-white py-3 rounded-lg font-semibold text-sm transition disabled:opacity-50"
          >
            {loading ? '登入中...' : '登入'}
          </button>

          {/* SSO */}
          <div className="text-center my-4 text-xs text-gray-400">— 或使用 SSO —</div>

          <button
            type="button"
            onClick={() => handleLogin()}
            className="w-full border border-gray-300 hover:bg-gray-50 py-2.5 rounded-lg text-sm mb-2 flex items-center justify-center gap-2"
          >
            <span className="text-blue-500">⊞</span>
            <span>使用 Microsoft 365 登入</span>
          </button>

          <button
            type="button"
            onClick={() => handleLogin()}
            className="w-full border border-gray-300 hover:bg-gray-50 py-2.5 rounded-lg text-sm flex items-center justify-center gap-2"
          >
            <span className="text-red-500">G</span>
            <span>使用 Google Workspace 登入</span>
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          晁碁科技 × 神通資訊 · Demo Prototype v1.0
        </p>
      </div>
    </div>
  );
}
