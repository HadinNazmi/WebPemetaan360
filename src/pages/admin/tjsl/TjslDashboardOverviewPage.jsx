import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { tjslAdminService } from '../../../services/tjslAdminService';
import { internalProgramService } from '../../../services/internalProgramService';
import ProposalCreateModal from '../../../components/admin/tjsl/ProposalCreateModal';

const KELOMPOK_ROUTE_MAP = {
  'TJSL Terprogram': '/admin/tjsl/program/terprogram',
  'TJSL Tidak Terprogram': '/admin/tjsl/program/tidak-terprogram',
  Support: '/admin/tjsl/program/support',
};

const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function TjslDashboardOverviewPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_proposal: 0,
    diterima: 0,
    perlu_perbaikan: 0,
    dalam_pemeriksaan: 0,
    siap_survei: 0,
    tahap_spb: 0,
    menunggu_transfer: 0,
    selesai_transfer: 0,
    nominal_usulan: 0,
    nominal_disetujui: 0,
    realisasi_transfer: 0,
    antrean_tertahan: [],
  });
  const [recentProposals, setRecentProposals] = useState([]);
  const [programSummary, setProgramSummary] = useState(null);
  const [activePrograms, setActivePrograms] = useState([]);
  const [activeTab, setActiveTab] = useState('non_program'); // 'non_program' | 'program_tjsl'
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    try {
      const [statsRes, listRes, progRes] = await Promise.all([
        tjslAdminService.getDashboardStats(),
        tjslAdminService.getProposals({ page: 1 }),
        internalProgramService.getAll(),
      ]);
      if (statsRes?.success && statsRes.data) setStats(statsRes.data);
      if (listRes?.success && Array.isArray(listRes.data)) {
        setRecentProposals(listRes.data.slice(0, 5));
      }
      if (progRes?.success && progRes.data) {
        setProgramSummary(progRes.data.summary || null);
        const allProg = progRes.data.items || [];
        const onProg = allProg
          .filter((p) => p.status_label === 'On Progress' || p.has_kendala)
          .slice(0, 5);
        setActivePrograms(onProg);
      }
    } catch (err) {
      console.error('Gagal memuat statistik dashboard TJSL:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateSuccess = (newProposal) => {
    loadData();
    navigate(`/admin/tjsl/proposals/${newProposal.id}`, {
      state: {
        savedPopup: {
          title: 'Proposal Disimpan',
          message: `Proposal baru "${newProposal.judul || newProposal.nomor_agenda || 'TJSL'}" berhasil dicatat dan disimpan.`,
        },
      },
    });
  };

  const totalProposal = stats.total_proposal || 0;
  const selesaiCount = stats.selesai_transfer || 0;
  const completionPct = totalProposal > 0 ? Math.round((selesaiCount / totalProposal) * 100) : 0;

  const nominalDisetujui = stats.nominal_disetujui || 0;
  const realisasiTransfer = stats.realisasi_transfer || 0;
  const disbursementPct =
    nominalDisetujui > 0 ? Math.min(100, Math.round((realisasiTransfer / nominalDisetujui) * 100)) : 0;

  const stages = [
    {
      label: 'Baru Masuk',
      sub: 'Berkas diterima di loket',
      count: stats.diterima || 0,
      icon: 'inbox',
      barColor: 'bg-slate-400',
      badgeBg: 'bg-slate-100 text-slate-700',
    },
    {
      label: 'Perlu Dilengkapi',
      sub: 'Menunggu perbaikan pengaju',
      count: stats.perlu_perbaikan || 0,
      icon: 'edit_document',
      barColor: 'bg-amber-400',
      badgeBg: 'bg-amber-100 text-amber-800',
    },
    {
      label: 'Persetujuan',
      sub: 'Review Officer & Manager',
      count: stats.dalam_pemeriksaan || 0,
      icon: 'how_to_reg',
      barColor: 'bg-blue-500',
      badgeBg: 'bg-blue-100 text-blue-800',
    },
    {
      label: 'Survei Lapangan',
      sub: 'Peninjauan lokasi',
      count: stats.siap_survei || 0,
      icon: 'location_on',
      barColor: 'bg-indigo-500',
      badgeBg: 'bg-indigo-100 text-indigo-800',
    },
    {
      label: 'Proses Pencairan',
      sub: 'SPB & antrean transfer',
      count: (stats.tahap_spb || 0) + (stats.menunggu_transfer || 0),
      icon: 'account_balance_wallet',
      barColor: 'bg-purple-500',
      badgeBg: 'bg-purple-100 text-purple-800',
    },
    {
      label: 'Selesai Disalurkan',
      sub: 'Dana sudah ditransfer',
      count: stats.selesai_transfer || 0,
      icon: 'check_circle',
      barColor: 'bg-emerald-500',
      badgeBg: 'bg-emerald-100 text-emerald-800',
    },
  ];

  return (
    <div className="flex flex-col gap-4 sm:gap-6 pb-10 max-w-6xl mx-auto">
      {/* ── 1. HEADER & AKSI UTAMA ─────────────────────────────────── */}
      <div className="bg-gradient-to-br from-[#00529C] to-[#003B73] rounded-2xl p-4 sm:p-6 md:p-7 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-5">
          <div>
            <h1 className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight">
              Dashboard Admin TJSL
            </h1>
            <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-2xl">
              Kelola pengajuan proposal bantuan masyarakat, pantau progres tiap tahapan, dan catat realisasi penyaluran dana.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-3 rounded-xl bg-white text-[#00529C] text-xs sm:text-sm font-bold shadow-sm hover:bg-blue-50 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[20px]">add_circle</span>
              Catat Proposal
            </button>
          </div>
        </div>

        {/* Ringkasan Angka Utama (menyesuaikan tab aktif) */}
        {activeTab === 'non_program' ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-white/15">
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Total Proposal</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5">{totalProposal}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Sedang Diproses</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5">{Math.max(0, totalProposal - selesaiCount)}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Selesai Ditransfer</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5 text-white">{selesaiCount}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Tingkat Penyelesaian</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5 text-white">{completionPct}%</div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-white/15">
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Total Program</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5">{programSummary?.total_program ?? 0}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">On Progress</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5 text-white">{programSummary?.on_progress ?? 0}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Selesai (100%)</div>
              <div className="text-lg sm:text-2xl font-bold mt-0.5 text-white">{programSummary?.selesai ?? 0}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5 sm:p-3.5">
              <div className="text-[11px] sm:text-xs text-blue-100">Total Anggaran</div>
              <div className="text-sm sm:text-lg font-bold mt-0.5 sm:mt-1 truncate">
                {formatRupiah(programSummary?.total_anggaran)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── KARTU TERPADU: TAB SWITCHER + RINGKASAN UTAMA ──────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-3.5 sm:px-6 pt-2.5 sm:pt-3 border-b border-slate-200 bg-slate-50/60 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1 -mb-px">
            <button
              type="button"
              onClick={() => setActiveTab('non_program')}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer ${activeTab === 'non_program'
                ? 'border-[#00529C] text-[#00529C] bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[18px]">assignment</span>
              <span>Non Program</span>
              <span
                className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold ${activeTab === 'non_program' ? 'bg-blue-50 text-[#00529C]' : 'bg-slate-200/70 text-slate-600'
                  }`}
              >
                {totalProposal}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('program_tjsl')}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer ${activeTab === 'program_tjsl'
                ? 'border-[#00529C] text-[#00529C] bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[18px]">workspaces</span>
              <span>Program TJSL</span>
              <span
                className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold ${activeTab === 'program_tjsl' ? 'bg-blue-50 text-[#00529C]' : 'bg-slate-200/70 text-slate-600'
                  }`}
              >
                {programSummary?.total_program ?? 0}
              </span>
            </button>
          </div>

          <div className="pb-2.5 sm:pb-0 flex items-center gap-2">
            {activeTab === 'non_program' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                {disbursementPct}% Dana Disetujui Sudah Cair
              </span>
            ) : (
              <>
                {(programSummary?.dengan_kendala ?? 0) > 0 && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    {programSummary.dengan_kendala} Program Berkendala
                  </span>
                )}
                <Link
                  to="/admin/tjsl/program/terprogram"
                  className="text-xs font-semibold text-[#00529C] hover:text-[#003B73] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  Kelola Program TJSL
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {activeTab === 'program_tjsl' ? (
          <div className="p-4 sm:p-6 space-y-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Ringkasan Kelompok Program TJSL 2026
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Klik salah satu kelompok untuk membuka papan monitoring 8 tahapan dokumen.
              </p>
            </div>

            {/* 3 Kartu Kelompok Program (3 kolom sejajar di HP & desktop) */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
              {(programSummary?.by_kelompok || []).map((g) => {
                const pct = g.total > 0 ? Math.round((g.selesai / g.total) * 100) : 0;
                return (
                  <Link
                    key={g.kelompok}
                    to={KELOMPOK_ROUTE_MAP[g.kelompok] || '/admin/tjsl/program/terprogram'}
                    className="min-w-0 p-2 sm:p-4 rounded-xl border border-slate-200 hover:border-[#00529C] hover:bg-blue-50/20 transition-all space-y-1.5 sm:space-y-2 block"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-[10px] sm:text-sm font-bold text-slate-900 leading-tight truncate">
                        {g.kelompok}
                      </span>
                      <span
                        className={`text-[10px] sm:text-xs font-bold shrink-0 ${pct === 100 ? 'text-emerald-600' : 'text-amber-600'
                          }`}
                      >
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 sm:h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${pct === 100 ? 'bg-emerald-500' : 'bg-amber-400'
                          }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 text-[9px] sm:text-xs text-slate-500 leading-tight">
                      <span className="truncate">
                        {g.selesai}/{g.total} selesai • {g.on_progress} proses
                      </span>
                      <span className="font-semibold text-slate-700 truncate" title={formatRupiah(g.total_anggaran)}>
                        {formatRupiah(g.total_anggaran)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Daftar Program On Progress / Kendala */}
            {activePrograms.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Program Sedang Berjalan / Butuh Perhatian
                </div>
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                  {activePrograms.map((prog) => (
                    <div
                      key={prog.id}
                      className="px-3 py-2.5 sm:px-4 sm:py-3 flex flex-row items-center justify-between gap-2.5 sm:gap-3 bg-white hover:bg-slate-50/70"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                          <span className="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-blue-50 text-[#00529C] border border-blue-200">
                            {prog.kelompok}
                          </span>
                          {prog.has_kendala && (
                            <span className="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                              Kendala
                            </span>
                          )}
                          <span className="text-[10px] sm:text-xs text-slate-500 truncate">
                            PIC: {prog.pic || '—'}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate mt-0.5">
                          {prog.nama_program}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-5 shrink-0">
                        <div className="w-12 sm:w-36 md:w-44">
                          <div className="flex justify-between text-[10px] sm:text-xs font-bold mb-0.5 sm:mb-1">
                            <span className="hidden sm:inline text-slate-500">Progres</span>
                            <span
                              className={`ml-auto sm:ml-0 ${prog.progress_percentage === 100
                                ? 'text-emerald-600'
                                : 'text-amber-600'
                                }`}
                            >
                              {prog.progress_percentage}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 sm:h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-1.5 sm:h-2.5 rounded-full ${prog.progress_percentage === 100
                                ? 'bg-emerald-500'
                                : 'bg-amber-400'
                                }`}
                              style={{ width: `${prog.progress_percentage}%` }}
                            />
                          </div>
                        </div>
                        <Link
                          to={KELOMPOK_ROUTE_MAP[prog.kelompok] || '/admin/tjsl/program/terprogram'}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-[#00529C] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#003B73] transition-colors"
                        >
                          <span>Buka</span>
                          <span className="material-symbols-outlined text-[14px] sm:text-[16px]">open_in_new</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 sm:p-6">
            <div className="mb-3.5 sm:mb-5">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">Realisasi Penyaluran Dana</h2>
              <p className="text-xs sm:text-sm text-slate-500">Perbandingan dana yang diusulkan, disetujui, dan sudah ditransfer.</p>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-4 mb-4 sm:mb-5">
              <div className="p-2 sm:p-4 rounded-xl bg-slate-50 border border-slate-200/80 min-w-0">
                <div className="flex items-center gap-1 text-[9px] sm:text-xs font-semibold text-slate-500 leading-tight">
                  <span className="material-symbols-outlined text-[13px] sm:text-[18px] text-slate-400 shrink-0">request_quote</span>
                  <span className="truncate">Usulan Masuk</span>
                </div>
                <div className="text-[11px] sm:text-xl font-bold text-slate-900 mt-1 sm:mt-1.5 truncate" title={formatRupiah(stats.nominal_usulan)}>
                  {formatRupiah(stats.nominal_usulan)}
                </div>
              </div>

              <div className="p-2 sm:p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 min-w-0">
                <div className="flex items-center gap-1 text-[9px] sm:text-xs font-semibold text-[#00529C] leading-tight">
                  <span className="material-symbols-outlined text-[13px] sm:text-[18px] shrink-0">assignment_turned_in</span>
                  <span className="truncate">Disetujui</span>
                </div>
                <div className="text-[11px] sm:text-xl font-bold text-[#00529C] mt-1 sm:mt-1.5 truncate" title={formatRupiah(nominalDisetujui)}>
                  {formatRupiah(nominalDisetujui)}
                </div>
              </div>

              <div className="p-2 sm:p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 min-w-0">
                <div className="flex items-center gap-1 text-[9px] sm:text-xs font-semibold text-emerald-700 leading-tight">
                  <span className="material-symbols-outlined text-[13px] sm:text-[18px] shrink-0">payments</span>
                  <span className="truncate">Ditransfer</span>
                </div>
                <div className="text-[11px] sm:text-xl font-bold text-emerald-700 mt-1 sm:mt-1.5 truncate" title={formatRupiah(realisasiTransfer)}>
                  {formatRupiah(realisasiTransfer)}
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                <span>Progres Pencairan dari Dana Disetujui</span>
                <span>{disbursementPct}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                className={`h-3 rounded-full transition-all duration-700 ${disbursementPct === 100 ? 'bg-emerald-500' : 'bg-amber-400'
                  }`}
                style={{ width: `${disbursementPct}%` }}
                        />
              </div>
            </div>
          </div>
        )}
      </div>

      {
        activeTab === 'non_program' && (
          <>
            {/* ── 3. POSISI PROPOSAL PER TAHAPAN ─────────────────────────── */}
            {/* ── 3. POSISI PROPOSAL PER TAHAPAN ─────────────────────────── */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
              <div className="mb-3.5 sm:mb-5">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">Posisi Proposal Saat Ini</h2>
                <p className="text-xs sm:text-sm text-slate-500">Jumlah proposal yang sedang berada di masing-masing tahapan.</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {stages.map((st, idx) => {
                  const pct = totalProposal > 0 ? Math.round((st.count / totalProposal) * 100) : 0;
                  return (
                    <div
                      key={st.label}
                      className="p-3 sm:p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors bg-slate-50/40"
                    >
                      <div className="flex items-start justify-between gap-2 sm:gap-3">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${st.badgeBg}`}>
                            <span className="material-symbols-outlined text-[16px] sm:text-[20px]">{st.icon}</span>
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {idx + 1}. {st.label}
                            </div>
                            <div className="text-[10px] sm:text-xs text-slate-500 truncate">{st.sub}</div>
                          </div>
                        </div>
                        <div className="text-lg sm:text-2xl font-bold text-slate-900 shrink-0">{st.count}</div>
                      </div>

                      <div className="mt-2.5 sm:mt-3">
                        <div className="w-full h-1.5 sm:h-2 bg-slate-200/70 rounded-full overflow-hidden">
                          <div
                            className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${st.barColor}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── 4. PROGRES PROPOSAL TERBARU ────────────────────────────── */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-row items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">Progres Proposal Terbaru</h2>
                  <p className="text-xs sm:text-sm text-slate-500 truncate">Klik Buka untuk memproses atau memperbarui tahapan.</p>
                </div>
                <Link
                  to="/admin/tjsl/proposals"
                  className="text-xs sm:text-sm font-semibold text-[#00529C] hover:text-[#003B73] inline-flex items-center gap-1 shrink-0"
                >
                  <span>Semua</span>
                  <span className="material-symbols-outlined text-[16px] sm:text-[18px]">arrow_forward</span>
                </Link>
              </div>

              {loading ? (
                <div className="py-10 text-center text-slate-400 text-xs sm:text-sm">Memuat daftar proposal...</div>
              ) : recentProposals.length === 0 ? (
                <div className="py-10 text-center text-slate-400 text-xs sm:text-sm">Belum ada proposal yang masuk.</div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {recentProposals.map((item) => {
                    const pct = item.completeness?.percentage || 0;
                    return (
                      <div
                        key={item.id}
                        className="px-3 py-2.5 sm:p-5 hover:bg-slate-50/70 transition-colors flex flex-row items-center justify-between gap-2.5 sm:gap-4"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                            <span className="font-mono text-[9px] sm:text-xs font-bold text-[#00529C] bg-blue-50 px-1.5 sm:px-2.5 py-0.5 rounded-md border border-blue-200">
                              {item.nomor_agenda}
                            </span>
                            <span className="text-[9px] sm:text-xs font-semibold px-1.5 sm:px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 truncate max-w-[140px] sm:max-w-none">
                              {item.status}
                            </span>
                          </div>
                          <div className="text-xs sm:text-base font-bold text-slate-900 truncate">{item.judul}</div>
                          <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5 truncate">
                            Pengaju: <strong className="text-slate-700">{item.nama_pengaju}</strong>
                            {item.perihal ? ` • Perihal: ${item.perihal}` : ''}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
                          <div className="w-12 sm:w-36 md:w-44">
                            <div className="flex justify-between text-[10px] sm:text-xs font-bold mb-0.5 sm:mb-1">
                              <span className="hidden sm:inline text-slate-500">Progres</span>
                              <span className={`ml-auto sm:ml-0 ${pct === 100 ? 'text-emerald-600' : 'text-amber-600'}`}>{pct}%</span>
                            </div>
                            <div className="w-full h-1.5 sm:h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-1.5 sm:h-2.5 rounded-full ${pct === 100 ? 'bg-emerald-500' : 'bg-amber-400'}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          <Link
                            to={`/admin/tjsl/proposals/${item.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-[#00529C] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#003B73] transition-colors"
                          >
                            <span>Buka</span>
                            <span className="material-symbols-outlined text-[14px] sm:text-[16px]">open_in_new</span>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* ── 5. PROPOSAL YANG PERLU TINDAK LANJUT ───────────────────── */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">Perlu Tindak Lanjut</h2>
                    <p className="text-[11px] sm:text-xs text-slate-500 truncate">Proposal yang sedang menunggu berkas atau proses lanjutan.</p>
                  </div>
                </div>
                {stats.antrean_tertahan?.length > 0 && (
                  <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] sm:text-xs font-bold shrink-0">
                    {stats.antrean_tertahan.length} Proposal
                  </span>
                )}
              </div>

              {!stats.antrean_tertahan || stats.antrean_tertahan.length === 0 ? (
                <div className="py-6 sm:py-8 text-center bg-emerald-50/50 rounded-xl border border-emerald-200/70">
                  <span className="material-symbols-outlined text-[28px] sm:text-[32px] text-emerald-600 mb-1">check_circle</span>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-900">Semua berjalan lancar</p>
                  <p className="text-[11px] sm:text-xs text-emerald-700 mt-0.5">Tidak ada proposal yang tertahan saat ini.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {stats.antrean_tertahan.map((item) => (
                    <Link
                      key={item.id}
                      to={`/admin/tjsl/proposals/${item.id}`}
                      className="p-2.5 sm:p-4 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-400 transition-colors flex items-center justify-between gap-1.5 sm:gap-3 min-w-0"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-xs font-mono font-bold text-[#00529C] truncate">{item.nomor_agenda}</div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 truncate mt-0.5">{item.judul}</div>
                        <div className="text-[10px] sm:text-xs text-amber-800 truncate mt-0.5">{item.status}</div>
                      </div>
                      <span className="material-symbols-outlined text-[18px] sm:text-[24px] text-slate-400 shrink-0">chevron_right</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </>
        )
      }

      <ProposalCreateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div >
  );
}
