import React from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';

export function ConfirmDeleteModal({
  open,
  title = 'Hapus Data?',
  message,
  deleting = false,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={() => !deleting && onCancel?.()}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 text-center">
          <div className="mx-auto size-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mb-3.5">
            <Trash2 className="size-5" />
          </div>
          <h4 className="font-bold text-base sm:text-lg text-slate-900">{title}</h4>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">{message}</p>
        </div>

        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-200/70 cursor-pointer disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer disabled:opacity-60"
          >
            {deleting ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SuccessPopupModal({ popup, onClose }) {
  if (!popup) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 text-center">
          <div className="mx-auto size-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-3.5">
            <CheckCircle2 className="size-6" />
          </div>
          <h4 className="font-bold text-base sm:text-lg text-slate-900">
            {popup.title || 'Data Berhasil Disimpan'}
          </h4>
          {popup.message && (
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              {popup.message}
            </p>
          )}
        </div>

        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#165DFF] hover:bg-[#0E4BD9] text-white cursor-pointer"
          >
            Oke
          </button>
        </div>
      </div>
    </div>
  );
}
