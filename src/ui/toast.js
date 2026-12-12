const COLORS = {
  success: 'bg-slate-900 text-white border-emerald-500',
  error: 'bg-rose-600 text-white border-rose-700',
  info: 'bg-slate-800 text-white border-slate-700',
};

export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-lg border-l-4 text-xs font-medium flex items-center gap-2 transition-all duration-300 ${COLORS[type] || COLORS.info}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
