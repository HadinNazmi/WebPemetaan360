import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { tjslAdminService } from '../../../services/tjslAdminService';
import ProposalCreateModal from '../../../components/admin/tjsl/ProposalCreateModal';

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
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadData = async () => {
    try {
      const [statsRes, listRes] = await Promise.all([
        tjslAdminService.getDashboardStats(),
        tjslAdminService.getProposals({ page: 1 }),
      ]);
      if (statsRes?.success && statsRes.data) setStats(statsRes.data);
      if (listRes?.success && Array.isArray(listRes.data)) {
        setRecentProposals(listRes.data.slice(0, 5));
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
    navigate(`/admin/tjsl/proposals/${newProposal.id}`);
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
    <div className="flex flex-col gap-6 pb-12 max-w-6xl mx-auto">
      {/* ── 1. HEADER & AKSI UTAMA ─────────────────────────────────── */}
      <div className="bg-gradient-to-br from-[#00529C] to-[#003B73] rounded-2xl p-6 md:p-7 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              Dashboard Admin TJSL
            </h1>
            <p className="text-blue-100 text-sm mt-1.5 max-w-2xl">
              Kelola pengajuan proposal bantuan masyarakat, pantau progres tiap tahapan, dan catat realisasi penyaluran dana.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#00529C] text-sm font-bold shadow-sm hover:bg-blue-50 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              Catat Proposal Baru
            </button>
            <Link
              to="/admin/tjsl/proposals"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold border border-white/25 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">folder_open</span>
              Daftar Proposal
            </Link>
          </div>
        </div>

        {/* Ringkasan Angka Utama */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/15">
          <div className="bg-white/10 rounded-xl p-3.5">
            <div className="text-xs text-blue-100">Total Proposal</div>
            <div className="text-2xl font-bold mt-0.5">{totalProposal}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3.5">
            <div className="text-xs text-blue-100">Sedang Diproses</div>
            <div className="text-2xl font-bold mt-0.5">{Math.max(0, totalProposal - selesaiCount)}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3.5">
            <div className="text-xs text-blue-100">Selesai Ditransfer</div>
            <div className="text-2xl font-bold mt-0.5 text-emerald-300">{selesaiCount}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3.5">
            <div className="text-xs text-blue-100">Tingkat Penyelesaian</div>
            <div className="text-2xl font-bold mt-0.5 text-amber-300">{completionPct}%</div>
          </div>
        </div>
      </div>

      {/* ── 2. REALISASI PENYALURAN DANA ───────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Realisasi Penyaluran Dana</h2>
            <p className="text-sm text-slate-500">Perbandingan dana yang diusulkan, disetujui, dan sudah ditransfer.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold self-start sm:self-auto">
            {disbursementPct}% Dana Disetujui Sudah Cair
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="material-symbols-outlined text-[18px] text-slate-400">request_quote</span>
              Total Usulan Masuk
            </div>
            <div className="text-xl font-bold text-slate-900 mt-1.5">{formatRupiah(stats.nominal_usulan)}</div>
          </div>

          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#00529C]">
              <span className="material-symbols-outlined text-[18px]">assignment_turned_in</span>
              Total Disetujui
            </div>
            <div className="text-xl font-bold text-[#00529C] mt-1.5">{formatRupiah(nominalDisetujui)}</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span className="material-symbols-outlined text-[18px]">payments</span>
              Sudah Ditransfer
            </div>
            <div className="text-xl font-bold text-emerald-700 mt-1.5">{formatRupiah(realisasiTransfer)}</div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
            <span>Progres Pencairan dari Dana Disetujui</span>
            <span>{disbursementPct}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-3 bg-emerald-500 rounded-full transition-all duration-700"
              style={{ width: `${disbursementPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── 3. POSISI PROPOSAL PER TAHAPAN ─────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">Posisi Proposal Saat Ini</h2>
          <p className="text-sm text-slate-500">Jumlah proposal yang sedang berada di masing-masing tahapan.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stages.map((st, idx) => {
            const pct = totalProposal > 0 ? Math.round((st.count / totalProposal) * 100) : 0;
            return (
              <div
                key={st.label}
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors bg-slate-50/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${st.badgeBg}`}>
                      <span className="material-symbols-outlined text-[20px]">{st.icon}</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {idx + 1}. {st.label}
                      </div>
                      <div className="text-xs text-slate-500">{st.sub}</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{st.count}</div>
                </div>

                <div className="mt-3">
                  <div className="w-full h-2 bg-slate-200/70 rounded-full overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${st.barColor}`}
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
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Progres Proposal Terbaru</h2>
            <p className="text-sm text-slate-500">Klik tombol Buka untuk memproses atau memperbarui tahapan proposal.</p>
          </div>
          <Link
            to="/admin/tjsl/proposals"
            className="text-sm font-semibold text-[#00529C] hover:text-[#003B73] inline-flex items-center gap-1"
          >
            Semua Proposal
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-400 text-sm">Memuat daftar proposal...</div>
        ) : recentProposals.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">Belum ada proposal yang masuk.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentProposals.map((item) => {
              const pct = item.completeness?.percentage || 0;
              return (
                <div
                  key={item.id}
                  className="p-5 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-[#00529C] bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                        {item.nomor_agenda}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-base font-bold text-slate-900 truncate">{item.judul}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Pengaju: <strong className="text-slate-700">{item.nama_pengaju}</strong>
                      {item.perihal ? ` • Perihal: ${item.perihal}` : ''}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <div className="w-36">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-500">Progres</span>
                        <span className={pct === 100 ? 'text-emerald-600' : 'text-[#00529C]'}>{pct}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-2.5 rounded-full ${
                            pct === 100 ? 'bg-emerald-500' : pct >= 50 ? 'bg-[#00529C]' : 'bg-amber-400'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <Link
                      to={`/admin/tjsl/proposals/${item.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] transition-colors"
                    >
                      Buka
                      <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 5. PROPOSAL YANG PERLU TINDAK LANJUT ───────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <div>
              <h2 className="text-base font-bold text-slate-900">Perlu Tindak Lanjut</h2>
              <p className="text-xs text-slate-500">Proposal yang sedang menunggu kelengkapan berkas atau proses lanjutan.</p>
            </div>
          </div>
          {stats.antrean_tertahan?.length > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
              {stats.antrean_tertahan.length} Proposal
            </span>
          )}
        </div>

        {!stats.antrean_tertahan || stats.antrean_tertahan.length === 0 ? (
          <div className="py-8 text-center bg-emerald-50/50 rounded-xl border border-emerald-200/70">
            <span className="material-symbols-outlined text-[32px] text-emerald-600 mb-1">check_circle</span>
            <p className="text-sm font-semibold text-emerald-900">Semua berjalan lancar</p>
            <p className="text-xs text-emerald-700 mt-0.5">Tidak ada proposal yang tertahan saat ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {stats.antrean_tertahan.map((item) => (
              <Link
                key={item.id}
                to={`/admin/tjsl/proposals/${item.id}`}
                className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 hover:border-amber-400 transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold text-[#00529C]">{item.nomor_agenda}</div>
                  <div className="text-sm font-bold text-slate-900 truncate mt-0.5">{item.judul}</div>
                  <div className="text-xs text-amber-800 mt-0.5">{item.status}</div>
                </div>
                <span className="material-symbols-outlined text-slate-400 shrink-0">chevron_right</span>
              </Link>
            ))}
          </div>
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
