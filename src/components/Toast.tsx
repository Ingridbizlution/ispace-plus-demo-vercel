import { useApp } from '../context/AppContext';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ',
  };

  return (
    <div
      className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 ${colors[toast.type]} text-white px-6 py-3 rounded-lg shadow-lg animate-toast-in z-50 flex items-center gap-2`}
    >
      <span className="text-lg">{icons[toast.type]}</span>
      <span className="text-sm font-medium">{toast.message}</span>
    </div>
  );
}
