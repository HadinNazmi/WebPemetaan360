import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { tjslAdminService } from '../../services/tjslAdminService';

// ─── Helpers ─────────────────────────────────────────────────────────────────
const formatRupiah = (val) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val || 0);

const formatDate = (str) => {
  if (!str) return '-';
  return new Date(str).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const formatDateTime = (str) => {
  if (!str) return '-';
  return new Date(str).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Status badge helper
const StatusBadge = ({ status }) => {
  const map = {
    lengkap:        { label: 'Lengkap',           cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    perlu_perbaikan:{ label: 'Perlu Perbaikan',   cls: 'bg-amber-100 text-amber-800 border-amber-300' },
    belum_lengkap:  { label: 'Belum Lengkap',     cls: 'bg-slate-100 text-slate-600 border-slate-300' },
    terkonfirmasi:  { label: 'Terkonfirmasi',      cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    gagal:          { label: 'Gagal',              cls: 'bg-rose-100 text-rose-800 border-rose-300' },
    setuju:         { label: '✓ Disetujui',        cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    tolak:          { label: '✕ Ditolak',          cls: 'bg-rose-100 text-rose-800 border-rose-300' },
    menunggu:       { label: '⏳ Menunggu',         cls: 'bg-slate-100 text-slate-600 border-slate-300' },
  };
  const cfg = map[status] || { label: status || 'Menunggu', cls: 'bg-slate-100 text-slate-600 border-slate-300' };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
};

// ─── Tab definitions ──────────────────────────────────────────────────────────
const TABS = [
  { key: 'syarat_awal',  icon: 'task_alt',         label: 'Berkas Awal',       desc: 'Dokumen fisik awal' },
  { key: 'survei',       icon: 'location_searching',label: 'Survei Lokasi',     desc: 'Hasil tinjauan lapangan' },
  { key: 'keputusan',    icon: 'how_to_reg',        label: 'Persetujuan',       desc: 'Officer & Manager' },
  { key: 'persetujuan',  icon: 'assignment_turned_in',label: 'Surat Persetujuan', desc: 'Diberikan CSR ke pengaju' },
  { key: 'spb',          icon: 'receipt_long',      label: 'SPB',               desc: '5 berkas wajib SPB' },
  { key: 'gdrive',       icon: 'folder_special',    label: 'GDrive Koperasi',   desc: 'Penerbitan & arsip' },
  { key: 'transfer',     icon: 'payments',          label: 'Transfer Dana',     desc: 'Realisasi pencairan' },
  { key: 'riwayat',      icon: 'history',           label: 'Riwayat',           desc: 'Kronologi aktivitas' },
];

// ─── Empty state component ────────────────────────────────────────────────────
const EmptyState = ({ icon, text }) => (
  <div className="flex flex-col items-center justify-center py-14 gap-3 text-slate-400">
    <span className="material-symbols-outlined text-[48px] opacity-40">{icon}</span>
    <p className="text-base text-slate-500 text-center max-w-xs">{text}</p>
  </div>
);

// ─── Info row helper ──────────────────────────────────────────────────────────
const InfoRow = ({ label, value, mono = false }) => (
  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 px-4 py-3 border-b border-slate-100 last:border-0">
    <span className="text-xs sm:text-sm text-slate-500 sm:w-44 shrink-0">{label}</span>
    <span className={`text-sm font-semibold text-slate-900 break-all ${mono ? 'font-mono' : ''}`}>{value || '-'}</span>
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────────
export default function AtasanProposalDetailPage() {
  const { id } = useParams();
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('syarat_awal');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await tjslAdminService.getProposalDetail(id);
        if (res?.success && res.data) setData(res.data);
      } catch (err) {
        console.error('Gagal memuat data monitoring proposal:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  // ── Loading ──
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 text-slate-400">
        <span className="material-symbols-outlined text-[48px] animate-spin">sync</span>
        <p className="text-lg">Memuat data proposal...</p>
      </div>
    );
  }

  if (!data?.proposal) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 text-slate-500">
        <span className="material-symbols-outlined text-[48px] text-slate-300">search_off</span>
        <p className="text-lg font-medium">Proposal tidak ditemukan</p>
        <Link
          to="/atasan/proposals"
          className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003B73] transition"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Kembali ke Daftar Proposal
        </Link>
      </div>
    );
  }

  const p            = data.proposal;
  const completeness = data.completeness;

  // ── Progress color ──
  const pct = completeness?.percentage ?? 0;
  const barColor = pct === 100 ? 'bg-emerald-500' : pct >= 50 ? 'bg-[#00529C]' : 'bg-amber-400';

  return (
    <div className="flex flex-col gap-6 pb-20 max-w-5xl mx-auto font-['Montserrat',sans-serif]">

      {/* ══════════════ HEADER CARD ══════════════ */}
      <div className="bg-gradient-to-br from-[#00529C] to-[#003B73] text-white rounded-2xl p-5 sm:p-6 shadow-lg">
        {/* Top bar: Back button & Mode badge */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <Link
            to="/atasan/proposals"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition text-white text-xs font-semibold"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Kembali</span>
          </Link>

          <div className="flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-semibold px-3 py-1.5 rounded-lg">
            <span className="material-symbols-outlined text-[15px]">visibility</span>
            <span>Mode Pengawasan</span>
          </div>
        </div>

        {/* Main info + Nominal */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full font-mono">
                {p.nomor_agenda}
              </span>
              {p.kode_pelacakan && (
                <span className="text-xs bg-white/20 px-3 py-1 rounded-full inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px]">qr_code</span>
                  {p.kode_pelacakan}
                </span>
              )}
              <span className="text-xs bg-white/25 border border-white/30 px-3 py-1 rounded-full font-semibold">
                {p.status}
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold leading-snug">{p.judul}</h1>
            <p className="text-blue-100 text-sm mt-1.5">
              {p.nama_pengaju} &bull; {p.kontak_pengaju}
              {p.referensi_arsip ? ` · Arsip: ${p.referensi_arsip}` : ''}
            </p>
            {p.alamat && (
              <p className="text-blue-100/90 text-xs mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">location_on</span>
                {p.alamat}
              </p>
            )}
          </div>

          {p.nominal_usulan && (
            <div className="pt-3 md:pt-0 border-t md:border-t-0 border-white/15 md:text-right shrink-0">
              <div className="text-blue-200 text-xs">Nominal Diusulkan</div>
              <div className="text-2xl font-bold mt-0.5">{formatRupiah(p.nominal_usulan)}</div>
            </div>
          )}
        </div>
      </div>

      {/* ══════════════ PROGRESS KELENGKAPAN ══════════════ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Kelengkapan Tahapan</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {completeness?.completed_count} dari {completeness?.total_count} tahapan selesai
            </p>
          </div>
          <div className={`text-3xl font-bold ${pct === 100 ? 'text-emerald-600' : pct >= 50 ? 'text-[#00529C]' : 'text-amber-500'}`}>
            {pct}%
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden mb-5">
          <div
            className={`${barColor} h-3 rounded-full transition-all duration-700`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Category chips */}
        {completeness?.categories && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {Object.entries(completeness.categories).map(([key, cat]) => (
              <div
                key={key}
                className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition ${
                  cat.completed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {cat.completed ? 'check_circle' : 'radio_button_unchecked'}
                </span>
                <span className="text-xs leading-tight">{cat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ══════════════ TAB NAVIGASI ══════════════ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Tab bar */}
        <div className="flex overflow-x-auto border-b border-slate-200">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex flex-col items-center gap-1 px-5 py-4 text-xs font-semibold whitespace-nowrap transition border-b-2 min-w-[90px] ${
                  active
                    ? 'border-[#00529C] text-[#00529C] bg-blue-50/60'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] ${active ? 'text-[#00529C]' : 'text-slate-400'}`}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="p-6 md:p-8">

          {/* ── TAB 1: BERKAS AWAL ── */}
          {activeTab === 'syarat_awal' && (
            <div>
              <SectionHeader
                icon="task_alt"
                title="Pemeriksaan Berkas Fisik Awal"
                desc="Kelengkapan dokumen awal yang diserahkan pemohon ke loket sekretariat CSR"
              />
              {p.initial_requirements && p.initial_requirements.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {p.initial_requirements.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border ${
                        item.status === 'lengkap'
                          ? 'bg-emerald-50/60 border-emerald-200'
                          : item.status === 'perlu_perbaikan'
                          ? 'bg-amber-50/60 border-amber-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                          item.status === 'lengkap' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {item.status === 'lengkap'
                            ? <span className="material-symbols-outlined text-[18px]">check</span>
                            : idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{item.nama_syarat}</p>
                          {item.catatan && (
                            <p className="text-xs text-slate-500 mt-0.5 italic">Catatan: {item.catatan}</p>
                          )}
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon="folder_open" text="Belum ada rincian berkas awal yang tercatat" />
              )}
            </div>
          )}

          {/* ── TAB 2: PERSETUJUAN PEJABAT ── */}
          {activeTab === 'keputusan' && (
            <div>
              <SectionHeader
                icon="how_to_reg"
                title="Persetujuan Berjenjang"
                desc="Evaluasi kelayakan proposal oleh Officer dan Manager sebelum survei lapangan"
              />
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Officer', 'Manager'].map((tahap, index) => {
                  const dec = p.pre_survey_decisions?.find((d) =>
                    tahap === 'Officer'
                      ? (d.tahap === 'Officer' || d.tahap === 'Officer 1' || d.tahap === 'Officer 2')
                      : d.tahap === tahap
                  );
                  const keputusan = dec?.keputusan || 'menunggu';
                  const iconMap = { setuju: 'check_circle', tolak: 'cancel', perlu_perbaikan: 'pending', menunggu: 'schedule' };
                  const colorMap = {
                    setuju: 'bg-emerald-50 border-emerald-200',
                    tolak: 'bg-rose-50 border-rose-200',
                    perlu_perbaikan: 'bg-amber-50 border-amber-200',
                    menunggu: 'bg-slate-50 border-slate-200',
                  };
                  const iconColorMap = {
                    setuju: 'text-emerald-500',
                    tolak: 'text-rose-500',
                    perlu_perbaikan: 'text-amber-500',
                    menunggu: 'text-slate-400',
                  };
                  return (
                    <div
                      key={tahap}
                      className={`p-5 rounded-xl border-2 flex flex-col gap-3 ${colorMap[keputusan] || colorMap.menunggu}`}
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-8 h-8 rounded-full bg-[#00529C] text-white text-sm font-bold flex items-center justify-center">
                            {index + 1}
                          </span>
                          <span className="text-base font-bold text-slate-800">{tahap}</span>
                        </div>
                        <span className={`material-symbols-outlined text-[28px] ${iconColorMap[keputusan] || iconColorMap.menunggu}`}>
                          {iconMap[keputusan] || 'schedule'}
                        </span>
                      </div>

                      {/* Status */}
                      <StatusBadge status={keputusan} />

                      {/* Detail */}
                      {dec ? (
                        <div className="space-y-1.5 pt-1 border-t border-black/5 text-sm text-slate-700">
                          <p><span className="text-slate-500">Pejabat: </span><strong>{dec.nama_pejabat || '-'}</strong></p>
                          {dec.catatan && (
                            <p className="italic text-slate-600 text-xs">"{dec.catatan}"</p>
                          )}
                          {dec.decided_at && (
                            <p className="text-xs text-slate-400">
                              Diputuskan: {formatDateTime(dec.decided_at)}
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-slate-500 italic">Belum ada keputusan</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── TAB 3: SURVEI LOKASI ── */}
          {activeTab === 'survei' && (
            <div>
              <SectionHeader
                icon="location_searching"
                title="Hasil Survei Lapangan"
                desc="Dokumentasi temuan kondisi di lapangan dan rekomendasi nilai bantuan dari petugas"
              />
              {p.surveys && p.surveys.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {p.surveys.map((sv) => (
                    <div key={sv.id} className="bg-blue-50/50 border border-blue-200 rounded-xl p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-[#00529C] text-white flex items-center justify-center font-bold text-sm">
                            {sv.putaran}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-slate-900">Putaran ke-{sv.putaran}</p>
                            <p className="text-xs text-slate-500">Petugas: {sv.nama_petugas}</p>
                          </div>
                        </div>
                        <div className="text-xs text-slate-500 text-right">
                          <p>Jadwal: {formatDate(sv.jadwal)}</p>
                          {sv.tanggal_pelaksanaan && (
                            <p className="text-emerald-600 font-medium">Selesai: {formatDate(sv.tanggal_pelaksanaan)}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Hasil Temuan</p>
                          <p className="text-slate-800">{sv.hasil || 'Belum ada laporan hasil'}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Rekomendasi Petugas</p>
                          <p className="text-slate-800">{sv.rekomendasi || '-'}</p>
                        </div>
                        {sv.nominal_rekomendasi && (
                          <div className="bg-[#00529C]/5 border border-[#00529C]/20 rounded-lg p-3.5 flex items-center justify-between">
                            <span className="text-sm text-slate-600">Rekomendasi Nilai Bantuan</span>
                            <span className="text-lg font-bold text-[#00529C]">{formatRupiah(sv.nominal_rekomendasi)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon="location_searching" text="Survei lokasi belum dijadwalkan atau dilaksanakan" />
              )}
            </div>
          )}

          {/* ── TAB 4: SURAT PERSETUJUAN ── */}
          {activeTab === 'persetujuan' && (
            <div>
              <SectionHeader
                icon="assignment_turned_in"
                title="Surat Persetujuan"
                desc="Surat persetujuan yang diberikan oleh pihak CSR kepada pengaju sebagai dasar pencairan dana"
              />
              {p.approval ? (
                <div className="mt-5">
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="material-symbols-outlined text-[36px] text-emerald-600">task_alt</span>
                      <div>
                        <p className="text-lg font-bold text-emerald-900">Surat Persetujuan Diterbitkan</p>
                        <p className="text-sm text-emerald-700">Proposal telah mendapat persetujuan resmi</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl border border-emerald-200 divide-y divide-emerald-100">
                      <InfoRow label="Nomor Surat"      value={p.approval.nomor_surat}    mono />
                      <InfoRow label="Tanggal Surat"    value={formatDate(p.approval.tanggal_surat)} />
                      <InfoRow label="Pejabat Penetap"  value={p.approval.pejabat_penetap} />
                    </div>
                    <div className="mt-4 p-4 bg-emerald-100/70 rounded-xl flex items-center justify-between">
                      <span className="text-emerald-800 font-semibold text-sm">Nominal Final Disetujui</span>
                      <span className="text-2xl font-bold text-emerald-900">{formatRupiah(p.approval.nominal_final)}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState icon="assignment_turned_in" text="Surat persetujuan belum diterbitkan. Menunggu hasil survei dan penetapan manajemen." />
              )}
            </div>
          )}

          {/* ── TAB 5: BERKAS SPB (KHUSUS 5 SYARAT) ── */}
          {activeTab === 'spb' && (() => {
            const existing = p.spb_requirements || [];
            const hasSurat = existing.some((r) => r.nama_syarat === 'Surat Persetujuan Bantuan');
            const spbList = hasSurat
              ? existing
              : [{ id: 'surat-persetujuan', nama_syarat: 'Surat Persetujuan Bantuan', status: 'belum_lengkap', catatan: '' }, ...existing];

            return (
              <div>
                <SectionHeader
                  icon="receipt_long"
                  title="Checklist Berkas Wajib SPB"
                  desc="Verifikasi 5 berkas wajib Surat Perintah Bayar sebelum penerbitan"
                />

                {spbList.length > 0 ? (
                  <div className="mt-5 space-y-3">
                    {spbList.map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border ${
                          item.status === 'lengkap'
                            ? 'bg-emerald-50/60 border-emerald-200'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                            item.status === 'lengkap' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {item.status === 'lengkap'
                              ? <span className="material-symbols-outlined text-[18px]">check</span>
                              : idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{item.nama_syarat}</p>
                            {item.catatan && (
                              <p className="text-xs text-slate-500 mt-0.5 italic">{item.catatan}</p>
                            )}
                          </div>
                        </div>
                        <StatusBadge status={item.status || 'belum_lengkap'} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState icon="receipt_long" text="Belum ada verifikasi berkas SPB" />
                )}

                {(p.nama_bank || p.nomor_rekening || p.nama_rekening) && (
                  <div className="mt-5 bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                    <InfoRow label="Nama Bank" value={p.nama_bank} />
                    <InfoRow label="Nomor Rekening" value={p.nomor_rekening} mono />
                    <InfoRow label="Nama Rekening" value={p.nama_rekening || p.nama_pengaju} />
                  </div>
                )}
              </div>
            );
          })()}

          {/* ── TAB 6: GDRIVE KOPERASI ── */}
          {activeTab === 'gdrive' && (
            <div>
              <SectionHeader
                icon="folder_special"
                title="Penerbitan SPB & Pengarsipan GDrive Koperasi"
                desc="Status penerbitan Surat Perintah Bayar dan tautan arsip Google Drive Koperasi"
              />

              {p.transfer_order ? (
                <div className="mt-5 bg-purple-50 border border-purple-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-[22px] text-purple-600">receipt_long</span>
                    <span className="font-bold text-purple-900 text-base">Surat Perintah Bayar (SPB) Terbit</span>
                  </div>
                  <div className="bg-white rounded-xl border border-purple-200 divide-y divide-purple-100">
                    <InfoRow label="Nomor SPB"    value={p.transfer_order.nomor_spb} mono />
                    <InfoRow label="Tanggal SPB"  value={formatDate(p.transfer_order.tanggal_spb)} />
                    <InfoRow label="Nilai SPB"    value={formatRupiah(p.transfer_order.nominal)} />
                  </div>

                  {/* GDrive */}
                  <div className="mt-4">
                    {p.transfer_order.gdrive_archived ? (
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                        <span className="material-symbols-outlined text-[22px] text-emerald-600">folder</span>
                        <span className="text-sm font-semibold text-emerald-800 flex-1">Tercatat di Pengarsipan GDrive Koperasi</span>
                        {p.transfer_order.gdrive_reference?.startsWith('http') && (
                          <a
                            href={p.transfer_order.gdrive_reference}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003B73] transition"
                          >
                            Buka GDrive
                            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm font-medium">
                        <span className="material-symbols-outlined text-[20px] text-amber-500">pending</span>
                        Menunggu konfirmasi pengarsipan GDrive
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <EmptyState icon="folder_special" text="SPB belum diterbitkan dan belum diarsipkan ke GDrive Koperasi." />
              )}
            </div>
          )}

          {/* ── TAB 6: REALISASI TRANSFER ── */}
          {activeTab === 'transfer' && (
            <div>
              <SectionHeader
                icon="payments"
                title="Realisasi Transfer Dana"
                desc="Konfirmasi dan bukti transfer dana bantuan ke rekening resmi pemohon"
              />
              {p.transfer_order?.transfer_records && p.transfer_order.transfer_records.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {p.transfer_order.transfer_records.map((tr, idx) => (
                    <div
                      key={tr.id}
                      className={`p-5 rounded-xl border-2 ${
                        tr.status === 'terkonfirmasi'
                          ? 'bg-emerald-50/60 border-emerald-300'
                          : 'bg-rose-50/60 border-rose-300'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <span className={`material-symbols-outlined text-[28px] ${
                            tr.status === 'terkonfirmasi' ? 'text-emerald-500' : 'text-rose-500'
                          }`}>
                            {tr.status === 'terkonfirmasi' ? 'check_circle' : 'cancel'}
                          </span>
                          <div>
                            <p className="text-xl font-bold text-slate-900">{formatRupiah(tr.nominal_aktual)}</p>
                            <p className="text-xs text-slate-500">Transfer #{idx + 1}</p>
                          </div>
                        </div>
                        <StatusBadge status={tr.status} />
                      </div>
                      <div className="bg-white/70 rounded-lg p-3 text-sm space-y-1 border border-black/5">
                        <p><span className="text-slate-500">Referensi Bank: </span>
                           <strong className="font-mono">{tr.referensi || '-'}</strong></p>
                        <p><span className="text-slate-500">Tanggal Transfer: </span>
                           <strong>{formatDate(tr.tanggal)}</strong></p>
                        {tr.catatan_kendala && (
                          <p className="text-amber-700 italic text-xs mt-1">Catatan: {tr.catatan_kendala}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon="payments" text="Belum ada catatan transfer untuk proposal ini" />
              )}
            </div>
          )}

          {/* ── TAB 7: RIWAYAT & AUDIT TRAIL ── */}
          {activeTab === 'riwayat' && (
            <div>
              <SectionHeader
                icon="history"
                title="Riwayat & Kronologi"
                desc="Rekaman setiap perubahan status proposal dan petugas yang menanganinya"
              />
              {p.status_histories && p.status_histories.length > 0 ? (
                <div className="mt-5 relative">
                  {/* Timeline line */}
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-200" />
                  <div className="space-y-5">
                    {p.status_histories.map((hist, idx) => (
                      <div key={hist.id} className="relative pl-14">
                        {/* Dot */}
                        <span className={`absolute left-3 top-3 w-5 h-5 rounded-full ring-4 ring-white ${
                          idx === 0 ? 'bg-[#00529C]' : 'bg-slate-300'
                        }`} />
                        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <span className="font-bold text-slate-900 text-sm">{hist.status_sesudah}</span>
                            <span className="text-xs text-slate-400">{formatDateTime(hist.created_at)}</span>
                          </div>
                          <p className="text-xs text-slate-500 mb-1.5">
                            Oleh: <strong className="text-slate-700">{hist.changed_by_name || 'Admin'}</strong>
                          </p>
                          {hist.catatan_internal && (
                            <div className="text-sm text-slate-700 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100 mt-2">
                              {hist.catatan_internal}
                            </div>
                          )}
                          {hist.catatan_publik && (
                            <p className="text-xs text-slate-500 italic mt-1.5">
                              Pesan publik: "{hist.catatan_publik}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <EmptyState icon="history" text="Belum ada riwayat aktivitas untuk proposal ini" />
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// ─── SectionHeader sub-component ──────────────────────────────────────────────
function SectionHeader({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
      <div className="w-11 h-11 rounded-xl bg-[#00529C]/10 flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-[24px] text-[#00529C]">{icon}</span>
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}
