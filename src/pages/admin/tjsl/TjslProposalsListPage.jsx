import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { tjslAdminService } from '../../../services/tjslAdminService';
import ProposalCreateModal from '../../../components/admin/tjsl/ProposalCreateModal';

const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);

const STATUS_COLOR = {
  'Diterima': 'bg-slate-100 text-slate-700 border-slate-200',
  'Perlu Perbaikan': 'bg-amber-100 text-amber-800 border-amber-200',
  'Dalam Pemeriksaan': 'bg-blue-100 text-blue-800 border-blue-200',
  'Menunggu Persetujuan Officer': 'bg-blue-100 text-blue-800 border-blue-200',
  'Menunggu Pemeriksaan Manager': 'bg-blue-100 text-blue-800 border-blue-200',
  'Disetujui Manager': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Survei Dijadwalkan': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Survei Berlangsung': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Hasil Survei Diterima': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Surat Persetujuan': 'bg-purple-100 text-purple-800 border-purple-200',
  'Pemeriksaan Berkas SPB': 'bg-purple-100 text-purple-800 border-purple-200',
  'SPB Terbit': 'bg-purple-100 text-purple-800 border-purple-200',
  'Menunggu Transfer': 'bg-purple-100 text-purple-800 border-purple-200',
  'Transfer Terkonfirmasi': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Ditolak': 'bg-rose-100 text-rose-800 border-rose-200',
};

const statusGroups = [
  { value: '', label: 'Semua Status' },
  { value: 'Diterima', label: 'Baru Diterima' },
  { value: 'Perlu Perbaikan', label: 'Perlu Dilengkapi' },
  { value: 'Menunggu Persetujuan Officer', label: 'Menunggu Persetujuan' },
  { value: 'Disetujui Manager', label: 'Siap Survei' },
  { value: 'Hasil Survei Diterima', label: 'Proses Pencairan' },
  { value: 'Transfer Terkonfirmasi', label: 'Selesai' },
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

export default function TjslProposalsListPage() {
  const navigate = useNavigate();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [monthFilter, setMonthFilter] = useState('');
  const [categoryTab, setCategoryTab] = useState('all');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  useEffect(() => { fetchProposals(); }, [page, statusFilter]);

  const handleSearchSubmit = (e) => { e.preventDefault(); setPage(1); fetchProposals(); };
  const handleCreateSuccess = (p) => {
    fetchProposals();
    navigate(`/admin/tjsl/proposals/${p.id}`, {
      state: {
        savedPopup: {
          title: 'Proposal Disimpan',
          message: `Proposal baru "${p.judul || p.nomor_agenda || 'TJSL'}" berhasil dicatat dan disimpan.`,
        },
      },
    });
  };

  const activeCategory = CATEGORY_TABS.find((t) => t.key === categoryTab);
  const monthFiltered = monthFilter
    ? proposals.filter((p) => (p.created_at || '').slice(0, 7) === monthFilter)
    : proposals;
  const filteredProposals = activeCategory?.statuses
    ? monthFiltered.filter((p) => activeCategory.statuses.includes(p.status))
    : monthFiltered;

  return (
    <div className="flex flex-col gap-4 sm:gap-6 pb-12">

      {/* ── HEADER ──────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-lg sm:text-2xl font-bold text-slate-900">Daftar Proposal Bantuan</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 sm:mt-1">
            Kelola semua pengajuan proposal masyarakat yang masuk ke loket TJSL.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#00529C] text-white text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#003B73] transition-all self-start sm:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px] sm:text-[20px]">add_circle</span>
          Catat Proposal Baru
        </button>
      </div>

      {/* ── FILTER & PENCARIAN ──────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:flex gap-2.5 sm:gap-3">
        <form onSubmit={handleSearchSubmit} className="sm:col-span-2 lg:flex-1 flex gap-2">
          <div className="relative flex-1 min-w-0">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px] sm:text-[20px]">search</span>
            <input
              type="text"
              placeholder="Cari nama pengaju, judul, atau nomor agenda..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#00529C] focus:ring-2 focus:ring-[#00529C]/20"
            />
          </div>
          <button type="submit" className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-slate-800 text-white text-xs sm:text-sm font-semibold hover:bg-slate-900 transition-all shrink-0">
            Cari
          </button>
        </form>

        <div className="flex items-center gap-2">
          <input
            type="month"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            title="Filter per bulan"
            className="w-full sm:w-auto px-3 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 bg-white focus:outline-none focus:border-[#00529C]"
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
          onChange={(e) => { setStatusFilter(e.target.value); setCategoryTab('all'); setPage(1); }}
          className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 bg-white focus:outline-none focus:border-[#00529C] min-w-[150px]"
        >
          {statusGroups.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* ── MENU KATEGORI TAHAPAN ───────────────────── */}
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

      {/* ── DAFTAR PROPOSAL (CARD LAYOUT) ───────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 flex flex-col items-center gap-3 text-slate-400">
            <span className="material-symbols-outlined text-[36px] animate-spin">sync</span>
            <span className="text-sm">Memuat daftar proposal...</span>
          </div>
        ) : filteredProposals.length === 0 ? (
          <div className="py-16 flex flex-col items-center gap-3 text-slate-400">
            <span className="material-symbols-outlined text-[40px]">inbox</span>
            <span className="text-sm font-medium">Belum ada proposal yang cocok</span>
            <span className="text-xs">Coba ubah kata pencarian atau filter status</span>
          </div>
        ) : (
          <>
            {/* Header tabel — hanya tampil di desktop xl+ agar tablet tidak sempit/scroll */}
            <div className="hidden xl:grid xl:grid-cols-[155px_minmax(180px,2fr)_minmax(130px,1.5fr)_130px_170px_90px_92px] gap-4 px-6 py-3 bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider items-center">
              <div>No. Agenda</div>
              <div>Proposal &amp; Pengaju</div>
              <div>Perihal</div>
              <div>Nominal</div>
              <div>Status</div>
              <div className="text-center">Kelengkapan</div>
              <div className="text-right">Aksi</div>
            </div>

            <div className="divide-y divide-slate-100 md:grid md:grid-cols-2 md:divide-y-0 md:gap-3 md:p-4 xl:p-0 xl:gap-0 xl:block xl:divide-y">
              {filteredProposals.map((item) => {
                const pct = item.completeness?.percentage || 0;
                return (
                  <div key={item.id} className="px-4 py-3.5 sm:px-5 sm:py-4 md:rounded-xl md:border md:border-slate-200 xl:rounded-none xl:border-0 xl:px-6 hover:bg-slate-50/70 transition-colors flex flex-col xl:grid xl:grid-cols-[155px_minmax(180px,2fr)_minmax(130px,1.5fr)_130px_170px_90px_92px] xl:items-center gap-3 xl:gap-4">
                    {/* No. Agenda */}
                    <div>
                      <div className="font-mono font-bold text-[#00529C] text-sm">{item.nomor_agenda}</div>
                      {item.kode_pelacakan ? (
                        <div className="inline-flex items-center gap-1 mt-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="material-symbols-outlined text-[11px]">qr_code</span>
                          {item.kode_pelacakan}
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-400 mt-0.5 italic">Belum ada kode</div>
                      )}
                    </div>

                    {/* Judul & Pengaju */}
                    <div>
                      <div className="font-semibold text-slate-900 text-sm leading-snug line-clamp-2">{item.judul}</div>
                      <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">person</span>
                        {item.nama_pengaju}
                        {item.kontak_pengaju && <>&bull; {item.kontak_pengaju}</>}
                      </div>
                    </div>

                    {/* Perihal */}
                    <div>
                      <div className="text-xs font-medium text-slate-700 leading-snug line-clamp-2">
                        {item.perihal || <span className="text-slate-400 italic">-</span>}
                      </div>
                    </div>

                    {/* Nominal */}
                    <div>
                      {item.nominal_disetujui > 0 ? (
                        <>
                          <div className="text-sm font-bold text-slate-900">{formatRupiah(item.nominal_disetujui)}</div>
                          <div className="text-[10px] text-emerald-600 font-medium mt-0.5">Sudah disetujui</div>
                        </>
                      ) : (
                        <>
                          <div className="text-sm text-slate-500">{formatRupiah(item.nominal_usulan)}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">Nilai usulan awal</div>
                        </>
                      )}
                    </div>

                    {/* Status */}
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold border ${STATUS_COLOR[item.status] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                        {item.status}
                      </span>
                    </div>

                    {/* Kelengkapan */}
                    <div className="flex flex-row xl:flex-col items-center justify-between xl:justify-center gap-2 pt-2 xl:pt-0 border-t xl:border-t-0 border-slate-100">
                      <span className="text-xs text-slate-500 font-medium xl:hidden">Kelengkapan</span>
                      <div className="flex items-center xl:flex-col gap-2 xl:gap-1">
                        <span className="text-xs sm:text-sm font-bold text-slate-800">{pct}%</span>
                        <div className="w-20 xl:w-16 bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-2 rounded-full transition-all ${pct === 100 ? 'bg-emerald-500' : pct >= 50 ? 'bg-blue-500' : 'bg-amber-400'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Aksi */}
                    <div>
                      <Link
                        to={`/admin/tjsl/proposals/${item.id}`}
                        className="w-full xl:w-auto justify-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00529C] text-white text-xs sm:text-sm font-semibold hover:bg-[#003B73] transition-all whitespace-nowrap"
                      >
                        Buka
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {pagination.last_page > 1 && (
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
                <div>Total <strong>{pagination.total}</strong> proposal</div>
                <div className="flex items-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-4 py-2 rounded-xl border border-slate-200 disabled:opacity-40 hover:bg-slate-50 font-medium transition-colors"
                  >
                    Sebelumnya
                  </button>
                  <span className="px-3 py-2 font-semibold text-slate-700">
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
          </>
        )}
      </div>

      <ProposalCreateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}
