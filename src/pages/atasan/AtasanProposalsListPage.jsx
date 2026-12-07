import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tjslAdminService } from '../../services/tjslAdminService';

const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val || 0);

const STATUS_BADGE = {
  'Diterima':                    'bg-slate-100 text-slate-700 border-slate-200',
  'Perlu Perbaikan':             'bg-amber-100 text-amber-800 border-amber-200',
  'Dalam Pemeriksaan':           'bg-blue-100 text-blue-800 border-blue-200',
  'Menunggu Persetujuan Officer':'bg-blue-100 text-blue-800 border-blue-200',
  'Menunggu Pemeriksaan Manager':'bg-blue-100 text-blue-800 border-blue-200',
  'Disetujui Manager':           'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Survei Dijadwalkan':          'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Survei Berlangsung':          'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Hasil Survei Diterima':       'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Surat Persetujuan':           'bg-purple-100 text-purple-800 border-purple-200',
  'Pemeriksaan Berkas SPB':      'bg-purple-100 text-purple-800 border-purple-200',
  'SPB Terbit':                  'bg-purple-100 text-purple-800 border-purple-200',
  'Menunggu Transfer':           'bg-purple-100 text-purple-800 border-purple-200',
  'Transfer Terkonfirmasi':      'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Ditolak':                     'bg-rose-100 text-rose-800 border-rose-200',
};

const FILTER_OPTIONS = [
  { value: '', label: 'Semua Status' },
  { value: 'Diterima', label: 'Baru Masuk' },
  { value: 'Perlu Perbaikan', label: 'Perlu Dilengkapi' },
  { value: 'Menunggu Persetujuan Officer', label: 'Menunggu Persetujuan Officer' },
  { value: 'Menunggu Pemeriksaan Manager', label: 'Menunggu Persetujuan Manager' },
  { value: 'Disetujui Manager', label: 'Siap Survei' },
  { value: 'Hasil Survei Diterima', label: 'Selesai Survei' },
  { value: 'Surat Persetujuan', label: 'Surat Persetujuan' },
  { value: 'Pemeriksaan Berkas SPB', label: 'Proses SPB' },
  { value: 'Menunggu Transfer', label: 'Menunggu Transfer' },
  { value: 'Transfer Terkonfirmasi', label: 'Selesai Ditransfer' },
  { value: 'Ditolak', label: 'Ditolak' },
];

const CATEGORY_TABS = [
  { key: 'all', label: 'Semua', icon: 'apps', statuses: null },
  { key: 'baru', label: 'Baru Masuk', icon: 'inbox', statuses: ['Diterima', 'Perlu Perbaikan'] },
  { key: 'persetujuan', label: 'Persetujuan', icon: 'how_to_reg', statuses: ['Dalam Pemeriksaan', 'Menunggu Persetujuan Officer', 'Menunggu Pemeriksaan Manager'] },
  { key: 'survei', label: 'Survei', icon: 'location_searching', statuses: ['Disetujui Manager', 'Survei Dijadwalkan', 'Survei Berlangsung', 'Hasil Survei Diterima'] },
  { key: 'pencairan', label: 'Pencairan', icon: 'account_balance_wallet', statuses: ['Surat Persetujuan', 'Pemeriksaan Berkas SPB', 'SPB Terbit', 'Menunggu Transfer'] },
  { key: 'selesai', label: 'Selesai', icon: 'check_circle', statuses: ['Transfer Terkonfirmasi'] },
  { key: 'ditolak', label: 'Ditolak', icon: 'cancel', statuses: ['Ditolak'] },
];

function getStepIndex(status) {
  if (!status) return 1;
  if (['Diterima', 'Perlu Perbaikan'].includes(status)) return 1;
  if (['Disetujui Manager', 'Survei Dijadwalkan', 'Survei Berlangsung', 'Hasil Survei Diterima'].includes(status)) return 2;
  if (['Dalam Pemeriksaan', 'Menunggu Persetujuan Officer', 'Menunggu Pemeriksaan Manager'].includes(status)) return 3;
  if (['Surat Persetujuan', 'Pemeriksaan Berkas SPB'].includes(status)) return 4;
  if (['SPB Terbit', 'Menunggu Transfer'].includes(status)) return 5;
  if (status === 'Transfer Terkonfirmasi') return 6;
  return 1;
}

const STEPS = ['Berkas Awal', 'Survei', 'Persetujuan', 'SPB', 'GDrive', 'Transfer'];

export default function AtasanProposalsListPage() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [monthFilter, setMonthFilter] = useState('');
  const [categoryTab, setCategoryTab] = useState('all');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });

  const fetchProposals = async () => {
    setLoading(true);
    try {
      const res = await tjslAdminService.getProposals({
        search: search.trim() || undefined,
        status: statusFilter || undefined,
        page,
      });
      if (res?.success) {
        setProposals(res.data);
        if (res.pagination) setPagination(res.pagination);
      }
    } catch (err) {
      console.error('Gagal mengambil daftar proposal:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProposals();
  }, [page, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProposals();
  };

  const activeCategory = CATEGORY_TABS.find((t) => t.key === categoryTab);
  const monthFiltered = monthFilter
    ? proposals.filter((p) => (p.created_at || '').slice(0, 7) === monthFilter)
    : proposals;
  const filteredProposals = activeCategory?.statuses
    ? monthFiltered.filter((p) => activeCategory.statuses.includes(p.status))
    : monthFiltered;

  return (
    <div className="flex flex-col gap-6 pb-12 max-w-5xl mx-auto">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pantauan Proposal Bantuan</h1>
          <p className="text-sm text-slate-500 mt-1">
            Lihat perkembangan setiap pengajuan proposal masyarakat secara mudah dan jelas.
          </p>
        </div>
        {pagination.total > 0 && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-[#00529C] border border-blue-200 text-sm font-semibold self-start sm:self-auto">
            <span className="material-symbols-outlined text-[18px]">description</span>
            Total {pagination.total} Proposal
          </div>
        )}
      </div>

      {/* ── FILTER & PENCARIAN ─────────────────────────────────────── */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3">
        <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Cari nama pengaju, judul proposal, atau nomor agenda..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#00529C] focus:ring-2 focus:ring-[#00529C]/20"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003B73] transition-colors"
          >
            Cari
          </button>
        </form>

        <div className="flex items-center gap-2">
          <input
            type="month"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            title="Filter per bulan"
            className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:border-[#00529C]"
          />
          {monthFilter && (
            <button
              type="button"
              onClick={() => setMonthFilter('')}
              title="Reset filter bulan"
              className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCategoryTab('all');
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:border-[#00529C] min-w-[210px]"
        >
          {FILTER_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* ── MENU KATEGORI TAHAPAN ──────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_TABS.map((tab) => {
          const isActive = categoryTab === tab.key;
          const count = tab.statuses
            ? proposals.filter((p) => tab.statuses.includes(p.status)).length
            : proposals.length;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setCategoryTab(tab.key);
                if (statusFilter) setStatusFilter('');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#00529C] text-white border-[#00529C] shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">{tab.icon}</span>
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── DAFTAR PROPOSAL ────────────────────────────────────────── */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200 py-16 flex flex-col items-center gap-3 text-slate-400">
          <span className="material-symbols-outlined text-[36px] animate-spin">sync</span>
          <span className="text-sm">Memuat daftar proposal...</span>
        </div>
      ) : filteredProposals.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 py-16 flex flex-col items-center gap-3 text-slate-400">
          <span className="material-symbols-outlined text-[42px]">inbox</span>
          <span className="text-base font-medium text-slate-600">Tidak ada proposal yang cocok</span>
          <span className="text-sm">Coba ubah kata kunci pencarian atau pilih status lain.</span>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredProposals.map((item) => {
            const pct = item.completeness?.percentage || 0;
            const currentStep = getStepIndex(item.status);
            const isRejected = item.status === 'Ditolak';
            const initials = item.nama_pengaju
              ? item.nama_pengaju.trim().substring(0, 2).toUpperCase()
              : 'PR';

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all p-5 md:p-6"
              >
                {/* Bagian Atas: Info Proposal & Nominal + Aksi */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                  {/* Kiri: Avatar, Identitas, Judul, Perihal */}
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-blue-50 border border-blue-200 text-[#00529C] font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                      {initials}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono text-xs font-bold text-[#00529C] bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                          {item.nomor_agenda}
                        </span>
                        <span
                          className={`px-3 py-0.5 rounded-full text-xs font-semibold border ${
                            STATUS_BADGE[item.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h2 className="text-base md:text-lg font-bold text-slate-900 leading-snug">
                        {item.judul}
                      </h2>

                      <div className="text-sm text-slate-600 mt-1">
                        Diajukan oleh <strong className="text-slate-800">{item.nama_pengaju}</strong>
                      </div>

                      {item.perihal && (
                        <div className="mt-2.5 inline-flex items-start gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/70 text-xs text-slate-600">
                          <span className="material-symbols-outlined text-[15px] text-slate-400 mt-0.5">subject</span>
                          <span>
                            <strong className="text-slate-700">Perihal:</strong> {item.perihal}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Kanan: Nominal & Tombol Detail */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div className="md:text-right">
                      {item.nominal_disetujui > 0 ? (
                        <>
                          <div className="text-xs font-semibold text-emerald-700">Dana Disetujui</div>
                          <div className="text-lg font-bold text-slate-900">{formatRupiah(item.nominal_disetujui)}</div>
                        </>
                      ) : (
                        <>
                          <div className="text-xs font-medium text-slate-400">Usulan Awal</div>
                          <div className="text-base font-semibold text-slate-700">{formatRupiah(item.nominal_usulan)}</div>
                        </>
                      )}
                    </div>

                    <Link
                      to={`/atasan/proposals/${item.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003B73] transition-colors whitespace-nowrap shadow-sm"
                    >
                      Lihat Detail
                      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                    </Link>
                  </div>
                </div>

                {/* Bagian Bawah: Alur Tahapan Rapi & Persentase */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Track 6 Tahap */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 flex-1">
                    {STEPS.map((stepLabel, idx) => {
                      const stepNum = idx + 1;
                      const isDone =
                        !isRejected &&
                        (stepNum < currentStep || (stepNum === 6 && item.status === 'Transfer Terkonfirmasi'));
                      const isCurrent =
                        !isRejected && stepNum === currentStep && item.status !== 'Transfer Terkonfirmasi';

                      return (
                        <div key={stepLabel} className="flex flex-col gap-1.5">
                          <div
                            className={`h-1.5 rounded-full transition-all ${
                              isDone
                                ? 'bg-emerald-500'
                                : isCurrent
                                ? 'bg-[#00529C]'
                                : 'bg-slate-200'
                            }`}
                          />
                          <div className="flex items-center gap-1">
                            <span
                              className={`material-symbols-outlined text-[14px] ${
                                isDone
                                  ? 'text-emerald-600'
                                  : isCurrent
                                  ? 'text-[#00529C]'
                                  : 'text-slate-400'
                              }`}
                            >
                              {isDone
                                ? 'check_circle'
                                : isCurrent
                                ? 'radio_button_checked'
                                : 'radio_button_unchecked'}
                            </span>
                            <span
                              className={`text-[11px] font-semibold truncate ${
                                isDone
                                  ? 'text-emerald-700'
                                  : isCurrent
                                  ? 'text-[#00529C]'
                                  : 'text-slate-400'
                              }`}
                            >
                              {stepLabel}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Persentase Kelengkapan */}
                  <div className="flex items-center justify-between lg:justify-end gap-2.5 shrink-0 lg:pl-4 lg:border-l border-slate-100">
                    <span className="text-xs text-slate-500 font-medium">Kelengkapan</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        pct === 100
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : pct >= 50
                          ? 'bg-blue-50 text-[#00529C] border border-blue-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── PAGINATION ─────────────────────────────────────────────── */}
      {pagination.last_page > 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 px-6 py-4 flex items-center justify-between text-sm text-slate-600">
          <div>
            Total <strong>{pagination.total}</strong> proposal
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 font-medium transition-colors"
            >
              Sebelumnya
            </button>
            <span className="px-3 py-2 font-semibold text-slate-800">
              {pagination.current_page} / {pagination.last_page}
            </span>
            <button
              disabled={page >= pagination.last_page}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 font-medium transition-colors"
            >
              Selanjutnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
