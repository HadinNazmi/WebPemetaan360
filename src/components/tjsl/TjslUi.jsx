import React from 'react';

export const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val || 0);

export const formatDate = (str) => {
  if (!str) return '-';
  return new Date(str).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const formatDateTime = (str) => {
  if (!str) return '-';
  return new Date(str).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const STATUS_STYLES = {
  'Diterima': 'bg-slate-100 text-slate-700 border-slate-200',
  'Perlu Perbaikan': 'bg-amber-50 text-amber-700 border-amber-200',
  'Dalam Pemeriksaan': 'bg-sky-50 text-sky-700 border-sky-200',
  'Menunggu Persetujuan Officer': 'bg-blue-50 text-[#00529C] border-blue-200',
  'Menunggu Pemeriksaan Manager': 'bg-blue-50 text-[#00529C] border-blue-200',
  'Disetujui Manager': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Survei Dijadwalkan': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Survei Berlangsung': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Hasil Survei Diterima': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Surat Persetujuan': 'bg-violet-50 text-violet-700 border-violet-200',
  'Pemeriksaan Berkas SPB': 'bg-amber-50 text-amber-700 border-amber-200',
  'SPB Terbit': 'bg-violet-50 text-violet-700 border-violet-200',
  'Menunggu Transfer': 'bg-amber-50 text-amber-700 border-amber-200',
  'Transfer Terkonfirmasi': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Ditolak': 'bg-rose-50 text-rose-700 border-rose-200',
  'lengkap': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'perlu_perbaikan': 'bg-amber-50 text-amber-700 border-amber-200',
  'belum_lengkap': 'bg-slate-100 text-slate-600 border-slate-200',
  'terkonfirmasi': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'gagal': 'bg-rose-50 text-rose-700 border-rose-200',
  'setuju': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'tolak': 'bg-rose-50 text-rose-700 border-rose-200',
  'menunggu': 'bg-slate-100 text-slate-600 border-slate-200',
};

const STATUS_LABELS = {
  lengkap: 'Lengkap',
  perlu_perbaikan: 'Perlu Perbaikan',
  belum_lengkap: 'Belum Lengkap',
  terkonfirmasi: 'Terkonfirmasi',
  gagal: 'Gagal',
  setuju: 'Disetujui',
  tolak: 'Ditolak',
  menunggu: 'Menunggu',
};

export function StatusBadge({ status, className = '' }) {
  const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  const label = STATUS_LABELS[status] || status || 'Menunggu';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${style} ${className}`}>
      {label}
    </span>
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200/80 p-5 animate-pulse ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="h-3.5 w-28 bg-slate-200 rounded" />
        <div className="h-8 w-8 bg-slate-100 rounded-lg" />
      </div>
      <div className="h-7 w-36 bg-slate-200 rounded mb-2" />
      <div className="h-3 w-24 bg-slate-100 rounded" />
    </div>
  );
}

export function EmptyState({ icon = 'inbox', title = 'Tidak ada data', description = '', action = null }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
        <span className="material-symbols-outlined text-[26px]">{icon}</span>
      </div>
      <p className="text-sm font-semibold text-slate-800">{title}</p>
      {description && <p className="text-xs text-slate-500 mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

