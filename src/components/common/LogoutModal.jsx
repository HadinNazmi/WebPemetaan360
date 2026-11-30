import React from 'react';

export default function LogoutModal({ isOpen, onClose, onConfirm, loading = false }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in font-['Montserrat',sans-serif]">
      <div 
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden transform transition-all animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 text-center">
          {/* Icon Logout Circle */}
          <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-100 shadow-inner">
            <span className="material-symbols-outlined text-[28px]">logout</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-1">
            Konfirmasi Keluar Sesi
          </h3>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Apakah Anda yakin ingin keluar dari akun ini? Anda harus memasukkan email dan kata sandi kembali untuk masuk ke dashboard.
          </p>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white text-xs font-semibold shadow-md shadow-rose-600/20 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              {loading ? (
                <span>Memproses...</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">logout</span>
                  <span>Ya, Keluar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
