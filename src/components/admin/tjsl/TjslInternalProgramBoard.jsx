import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Filter,
  FolderKanban,
  Layers,
  Pencil,
  Plus,
  Search,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import { internalProgramService } from '../../../services/internalProgramService';

const KELOMPOK_OPTIONS = ['TJSL Terprogram', 'TJSL Tidak Terprogram', 'Support'];

const STATUS_BADGE_MAP = {
  Selesai: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'On Progress': 'bg-amber-50 text-amber-700 border-amber-200',
  'Belum Mulai': 'bg-slate-100 text-slate-600 border-slate-200',
};

const KELOMPOK_BADGE_MAP = {
  'TJSL Terprogram': 'bg-blue-50 text-[#165DFF] border-blue-200',
  'TJSL Tidak Terprogram': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Support: 'bg-teal-50 text-teal-700 border-teal-200',
};

function formatRupiah(value) {
  const num = Number(value || 0);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

function formatCompactRupiah(value) {
  const num = Number(value || 0);
  if (num >= 1_000_000_000) {
    return `Rp ${(num / 1_000_000_000).toFixed(2)}M`;
  }
  if (num >= 1_000_000) {
    return `Rp ${(num / 1_000_000).toFixed(1)}Jt`;
  }
  return formatRupiah(num);
}

function isUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim());
}

function MonitoringDonutChart({ selesai = 0, onProgress = 0, belumMulai = 0 }) {
  const total = selesai + onProgress + belumMulai;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  const segments = useMemo(() => {
    if (total === 0) return [];
    const items = [
      { key: 'Selesai', count: selesai, color: '#30B22D' },
      { key: 'On Progress', count: onProgress, color: '#FED71F' },
      { key: 'Belum Mulai', count: belumMulai, color: '#CBD5E1' },
    ];
    let offset = 0;
    return items.map((item) => {
      const length = (item.count / total) * circumference;
      const seg = { ...item, length, offset };
      offset += length;
      return seg;
    });
  }, [selesai, onProgress, belumMulai, total, circumference]);

  const pct = (val) => (total > 0 ? Math.round((val / total) * 100) : 0);

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex items-center justify-center py-2">
        <div className="relative size-44 flex items-center justify-center">
          <svg className="size-44 -rotate-90" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r={radius} fill="none" stroke="#F1F5F9" strokeWidth="22" />
            {segments.map((seg) =>
              seg.count > 0 ? (
                <circle
                  key={seg.key}
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="22"
                  strokeDasharray={`${seg.length} ${circumference - seg.length}`}
                  strokeDashoffset={-seg.offset}
                  className="transition-all duration-500"
                />
              ) : null
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-bold text-slate-900">{total}</span>
            <span className="text-xs font-medium text-slate-500">Total Program</span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[#30B22D]" />
            <span className="text-slate-600">Selesai (100%)</span>
          </div>
          <span className="font-semibold text-slate-900">
            {selesai} ({pct(selesai)}%)
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[#FED71F]" />
            <span className="text-slate-600">On Progress</span>
          </div>
          <span className="font-semibold text-slate-900">
            {onProgress} ({pct(onProgress)}%)
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-slate-300" />
            <span className="text-slate-600">Belum Mulai</span>
          </div>
          <span className="font-semibold text-slate-900">
            {belumMulai} ({pct(belumMulai)}%)
          </span>
        </div>
      </div>
    </div>
  );
}

const EMPTY_FORM = {
  jenis: 'TJSL',
  kelompok: 'TJSL Terprogram',
  tahun: 2026,
  nama_program: '',
  pic: '',
  nilai_anggaran: '',
  vendor: '',
  kegiatan: '',
  tanggal_pencairan: '',
  link_dokumen: '',
};

export default function TjslInternalProgramBoard({ readOnly = false, lockedKelompok = '' }) {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [successPopup, setSuccessPopup] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [kelompokFilter, setKelompokFilter] = useState(lockedKelompok || '');
  const [statusFilter, setStatusFilter] = useState('');
  const [picFilter, setPicFilter] = useState('');
  const [onlyKendala, setOnlyKendala] = useState(false);

  useEffect(() => {
    setKelompokFilter(lockedKelompok || '');
    setSearch('');
    setStatusFilter('');
    setPicFilter('');
    setOnlyKendala(false);
  }, [lockedKelompok]);

  // Program Form Modal (Admin)
  const [programModalOpen, setProgramModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [masterPics, setMasterPics] = useState([]);
  const [picDropdownOpen, setPicDropdownOpen] = useState(false);

  useEffect(() => {
    if (readOnly) return;
    internalProgramService
      .getPics({ aktif: 1 })
      .then((res) => {
        if (res?.success) setMasterPics(res.data || []);
      })
      .catch(() => { });
  }, [readOnly]);

  const selectedPics = useMemo(
    () =>
      (formData.pic || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    [formData.pic]
  );

  const togglePicSelection = (name) => {
    const exists = selectedPics.includes(name);
    const next = exists ? selectedPics.filter((n) => n !== name) : [...selectedPics, name];
    setFormData((f) => ({ ...f, pic: next.join(', ') }));
  };

  // View Switcher ('stepper' | 'matriks' | 'kanban') & Side Drawer Timeline
  const [viewMode, setViewMode] = useState('stepper');
  const [drawerProgramId, setDrawerProgramId] = useState(null);
  const drawerProgram = useMemo(
    () => items.find((p) => p.id === drawerProgramId) || null,
    [items, drawerProgramId]
  );

  // Step Detail / Edit Modal (Admin edits, Atasan views)
  const [stepModal, setStepModal] = useState(null); // { program, step }
  const [stepForm, setStepForm] = useState({
    status: 'belum',
    nomor_referensi: '',
    link_dokumen: '',
    catatan: '',
  });

  const fetchPrograms = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (kelompokFilter) params.kelompok = kelompokFilter;
      if (statusFilter) params.status = statusFilter;
      if (picFilter) params.pic = picFilter;
      if (onlyKendala) params.kendala = 1;

      const res = await internalProgramService.getAll(params);
      if (res?.success) {
        setItems(res.data?.items || []);
        setSummary(res.data?.summary || null);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Gagal memuat data Program TJSL.');
    } finally {
      setLoading(false);
    }
  }, [search, kelompokFilter, statusFilter, picFilter, onlyKendala]);

  useEffect(() => {
    const t = setTimeout(fetchPrograms, 200);
    return () => clearTimeout(t);
  }, [fetchPrograms]);

  const openCreateModal = () => {
    setEditingProgram(null);
    setPicDropdownOpen(false);
    setFormData({
      ...EMPTY_FORM,
      kelompok: lockedKelompok || 'TJSL Terprogram',
    });
    setProgramModalOpen(true);
  };

  const openEditModal = (program) => {
    setEditingProgram(program);
    setPicDropdownOpen(false);
    setFormData({
      jenis: program.jenis || 'TJSL',
      kelompok: program.kelompok || 'TJSL Terprogram',
      tahun: program.tahun || 2026,
      nama_program: program.nama_program || '',
      pic: program.pic || '',
      nilai_anggaran: program.nilai_anggaran || '',
      vendor: program.vendor || '',
      kegiatan: program.kegiatan || '',
      tanggal_pencairan: program.tanggal_pencairan || '',
      link_dokumen: program.link_dokumen || '',
    });
    setProgramModalOpen(true);
  };

  const handleSaveProgram = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const payload = {
        ...formData,
        nilai_anggaran: formData.nilai_anggaran === '' ? 0 : Number(formData.nilai_anggaran),
        tanggal_pencairan: formData.tanggal_pencairan || null,
      };
      const isEditing = Boolean(editingProgram);
      const savedName = formData.nama_program;
      if (isEditing) {
        await internalProgramService.update(editingProgram.id, payload);
      } else {
        await internalProgramService.create(payload);
      }
      setProgramModalOpen(false);
      await fetchPrograms();
      setSuccessPopup({
        title: isEditing ? 'Data Program Diperbarui' : 'Data Program Disimpan',
        message: isEditing
          ? `Perubahan pada program "${savedName}" berhasil disimpan.`
          : `Program baru "${savedName}" berhasil disimpan.`,
      });
    } catch (err) {
      alert(err?.response?.data?.message || 'Gagal menyimpan data program.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProgram = (program) => {
    setDeleteTarget(program);
  };

  const confirmDeleteProgram = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await internalProgramService.remove(deleteTarget.id);
      if (drawerProgramId === deleteTarget.id) {
        setDrawerProgramId(null);
      }
      setDeleteTarget(null);
      await fetchPrograms();
    } catch (err) {
      alert(err?.response?.data?.message || 'Gagal menghapus program.');
    } finally {
      setDeleting(false);
    }
  };

  const openStepModal = (program, step) => {
    setStepModal({ program, step });
    setStepForm({
      status: step.status || 'belum',
      nomor_referensi: step.nomor_referensi || '',
      link_dokumen: step.link_dokumen || '',
      catatan: step.catatan || '',
    });
  };

  const handleSaveStep = async (overrideStatus = null) => {
    if (!stepModal || readOnly) return;
    const { program, step } = stepModal;
    try {
      setSaving(true);
      await internalProgramService.updateStep(program.id, step.workflow_step_id, {
        ...stepForm,
        status: overrideStatus || stepForm.status,
      });
      setStepModal(null);
      await fetchPrograms();
      setSuccessPopup({
        title: 'Tahapan Diperbarui',
        message: `Status tahap "${step.nama_step || step.kode_step || 'Dokumen'}" pada program "${program.nama_program}" berhasil disimpan.`,
      });
    } catch (err) {
      alert(err?.response?.data?.message || 'Gagal memperbarui status tahap.');
    } finally {
      setSaving(false);
    }
  };

  const topBottleneck = useMemo(() => {
    if (!summary?.bottlenecks?.length) return null;
    const total = summary.total_program || 0;
    if (total === 0) return null;
    const sorted = [...summary.bottlenecks].sort(
      (a, b) => b.kendala_count * 2 + b.belum_count - (a.kendala_count * 2 + a.belum_count)
    );
    return sorted[0];
  }, [summary]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-blue-50 text-[#165DFF]">
              <FolderKanban className="size-3 sm:size-3.5 shrink-0" />
              <span>Jalur Internal Program TJSL &amp; PROPER</span>
            </span>
          </div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mt-1.5 sm:mt-2 leading-snug">
            {lockedKelompok ? `Program TJSL — ${lockedKelompok}` : 'Dashboard Monitoring Program TJSL 2026'}
          </h1>
        </div>

        {!readOnly && (
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#165DFF] hover:bg-[#0E4BD9] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer self-start md:self-auto shrink-0"
          >
            <Plus className="size-3.5 sm:size-4" />
            Tambah Program
          </button>
        )}
      </div>

      {/* 4 KPI Cards (HP: 2x2 di atas + Pie Chart di bawah; Desktop: 2x2 di kiri + Pie Chart di kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        <div className="lg:col-span-2 grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 p-3.5 sm:p-5 gap-1.5 sm:gap-2.5 bg-white shadow-sm">
            <div className="flex items-center gap-2">
              <div className="size-8 sm:size-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                <Layers className="size-4 sm:size-5 text-[#165DFF]" />
              </div>
              <p className="font-medium text-xs sm:text-sm text-slate-500 truncate">Total Program</p>
            </div>
            <p className="font-bold text-xl sm:text-3xl text-slate-900">{summary?.total_program ?? 0}</p>
            <p className="text-[10px] sm:text-xs text-slate-500 truncate">
              {lockedKelompok ? `Kelompok ${lockedKelompok}` : 'Terprogram, Tidak Terprogram & Support'}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 p-3.5 sm:p-5 gap-1.5 sm:gap-2.5 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-2 min-w-0">
                <div className="size-8 sm:size-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="size-4 sm:size-5 text-[#30B22D]" />
                </div>
                <p className="font-medium text-xs sm:text-sm text-slate-500 truncate">Selesai (100%)</p>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-[#30B22D] bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                {summary?.total_program
                  ? `${Math.round(((summary?.selesai ?? 0) / summary.total_program) * 100)}%`
                  : '0%'}
              </span>
            </div>
            <p className="font-bold text-xl sm:text-3xl text-slate-900">{summary?.selesai ?? 0}</p>
            <p className="text-[10px] sm:text-xs text-slate-500 truncate">Seluruh 8 tahap lengkap</p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 p-3.5 sm:p-5 gap-1.5 sm:gap-2.5 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-2 min-w-0">
                <div className="size-8 sm:size-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="size-4 sm:size-5 text-amber-600" />
                </div>
                <p className="font-medium text-xs sm:text-sm text-slate-500 truncate">On Progress</p>
              </div>
              {(summary?.dengan_kendala ?? 0) > 0 && (
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-rose-600 bg-rose-50 px-1.5 sm:px-2 py-0.5 rounded-full shrink-0">
                  <AlertTriangle className="size-3" />
                  {summary.dengan_kendala}
                </span>
              )}
            </div>
            <p className="font-bold text-xl sm:text-3xl text-slate-900">{summary?.on_progress ?? 0}</p>
            <p className="text-[10px] sm:text-xs text-slate-500 truncate">
              Belum mulai: <span className="font-semibold text-slate-700">{summary?.belum_mulai ?? 0}</span> program
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 p-3.5 sm:p-5 gap-1.5 sm:gap-2.5 bg-white shadow-sm">
            <div className="flex items-center gap-2">
              <div className="size-8 sm:size-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                <Wallet className="size-4 sm:size-5 text-indigo-600" />
              </div>
              <p className="font-medium text-xs sm:text-sm text-slate-500 truncate">Total Anggaran</p>
            </div>
            <p className="font-bold text-lg sm:text-2xl text-slate-900 truncate" title={formatRupiah(summary?.total_anggaran)}>
              {formatCompactRupiah(summary?.total_anggaran)}
            </p>
            <p className="text-[10px] sm:text-xs text-slate-500 truncate">
              Selesai: <span className="font-semibold text-slate-700">{formatCompactRupiah(summary?.total_anggaran_selesai)}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-200 p-4 sm:p-6 bg-white shadow-sm">
          <h3 className="font-bold text-base sm:text-lg text-slate-900">Status Monitoring</h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-2 sm:mb-3">Distribusi progres program TJSL</p>
          <MonitoringDonutChart
            selesai={summary?.selesai ?? 0}
            onProgress={summary?.on_progress ?? 0}
            belumMulai={summary?.belum_mulai ?? 0}
          />
        </div>
      </div>

      {/* Progres 8 Tahapan Dokumen / Ringkasan per Kelompok (disembunyikan sementara)
      <div className="flex flex-col rounded-2xl border border-slate-200 p-6 bg-white shadow-sm gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              <BarChart3 className="size-5 text-[#165DFF]" />
              {lockedKelompok ? 'Progres 8 Tahapan Dokumen' : 'Ringkasan per Kelompok & Titik Tertahan'}
            </h3>
            <p className="text-sm text-slate-500">
              {lockedKelompok
                ? `Jumlah program yang sudah menyelesaikan tiap tahap pada ${lockedKelompok}`
                : 'Perbandingan penyelesaian dokumen tiap kelompok program'}
            </p>
          </div>
          {topBottleneck && topBottleneck.belum_count + topBottleneck.kendala_count > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800">
              <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
              Paling banyak tertahan di:{' '}
              <strong className="font-bold">{topBottleneck.nama}</strong> (
              {topBottleneck.belum_count + topBottleneck.kendala_count} program)
            </div>
          )}
        </div>

        {lockedKelompok ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(summary?.bottlenecks || []).map((b) => {
              const total = summary?.total_program || 0;
              const pct = total > 0 ? Math.round((b.selesai_count / total) * 100) : 0;
              return (
                <div key={b.workflow_step_id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{b.nama}</span>
                    <span className="text-slate-500">
                      <strong className="text-slate-900">{b.selesai_count}</strong>/{total} selesai
                      {b.kendala_count > 0 ? ` • ${b.kendala_count} kendala` : ''}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-200/70">
                    <div
                      className="h-full bg-[#165DFF] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {(summary?.by_kelompok || []).map((g) => {
              const pct = g.total > 0 ? Math.round((g.selesai / g.total) * 100) : 0;
              return (
                <div key={g.kelompok} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          KELOMPOK_BADGE_MAP[g.kelompok] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {g.kelompok}
                      </span>
                      <span className="text-xs text-slate-500">
                        {g.selesai}/{g.total} selesai • {g.on_progress} on progress • {g.belum_mulai} belum mulai
                      </span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {formatCompactRupiah(g.total_anggaran)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-slate-200/70">
                    <div
                      className="h-full bg-[#30B22D] rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      */}

      {/* Main Interactive Program Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="p-5 md:p-6 border-b border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-lg text-slate-900">
                Daftar Program &amp; Checklist 8 Tahap
              </h3>
              <p className="text-xs text-slate-500">
                Klik <strong>nama program</strong> untuk membuka Timeline lengkap, atau klik <strong>tahap</strong> untuk{' '}
                {readOnly ? 'melihat detailnya.' : 'memperbarui status & catatan.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
              {/* View Switcher dinonaktifkan, menggunakan mode Stepper
              <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
                {[
                  { id: 'stepper', label: 'Stepper' },
                  { id: 'matriks', label: 'Matriks' },
                  { id: 'kanban', label: 'Kanban' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setViewMode(m.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === m.id
                        ? 'bg-white text-[#165DFF] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              */}
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                {items.length} program
              </span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${lockedKelompok ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-3`}>
            <div className="relative lg:col-span-2">
              <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari program, PIC, atau vendor..."
                className="w-full pl-10 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20 focus:border-[#165DFF]"
              />
            </div>

            {!lockedKelompok && (
              <select
                value={kelompokFilter}
                onChange={(e) => setKelompokFilter(e.target.value)}
                className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
              >
                <option value="">Semua Kelompok</option>
                {KELOMPOK_OPTIONS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            )}

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
            >
              <option value="">Semua Status</option>
              <option value="Selesai">Selesai (100%)</option>
              <option value="On Progress">On Progress</option>
              <option value="Belum Mulai">Belum Mulai</option>
            </select>

            <select
              value={picFilter}
              onChange={(e) => setPicFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
            >
              <option value="">Semua PIC</option>
              {(summary?.pics || []).map((pic) => (
                <option key={pic} value={pic}>
                  {pic}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyKendala}
                onChange={(e) => setOnlyKendala(e.target.checked)}
                className="rounded border-slate-300 text-[#165DFF] focus:ring-[#165DFF]"
              />
              <Filter className="size-3.5 text-rose-500" />
              Tampilkan hanya program dengan catatan kendala
            </label>

            {(search || (!lockedKelompok && kelompokFilter) || statusFilter || picFilter || onlyKendala) && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  if (!lockedKelompok) setKelompokFilter('');
                  setStatusFilter('');
                  setPicFilter('');
                  setOnlyKendala(false);
                }}
                className="text-xs font-semibold text-[#165DFF] hover:underline cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="p-4 m-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            {error}
          </div>
        )}

        {viewMode === 'kanban' ? (
          <div className="p-5 overflow-x-auto">
            {loading ? (
              <div className="py-12 text-center text-sm text-slate-500">Memuat data Program TJSL...</div>
            ) : items.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                Tidak ada program yang sesuai dengan filter saat ini.
              </div>
            ) : (
              <div className="flex gap-4 min-w-max pb-2">
                {[
                  ...(summary?.workflow_steps || []).map((wf) => ({
                    key: String(wf.id),
                    title: `Menunggu ${wf.nama}`,
                    programs: items.filter((p) => {
                      if (p.status_label === 'Selesai') return false;
                      const firstPending = p.steps.find((s) => s.status !== 'selesai');
                      return firstPending && firstPending.workflow_step_id === wf.id;
                    }),
                  })),
                  {
                    key: 'done',
                    title: 'Selesai (8/8)',
                    isDoneCol: true,
                    programs: items.filter((p) => p.status_label === 'Selesai'),
                  },
                ].map((col) => (
                  <div
                    key={col.key}
                    className={`w-[270px] shrink-0 rounded-2xl border p-3 flex flex-col gap-2.5 ${col.isDoneCol
                      ? 'bg-emerald-50/40 border-emerald-200'
                      : 'bg-slate-50/80 border-slate-200'
                      }`}
                  >
                    <div className="flex items-center justify-between px-1">
                      <span className="text-xs font-bold text-slate-800">{col.title}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                        {col.programs.length}
                      </span>
                    </div>
                    <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-0.5">
                      {col.programs.length === 0 ? (
                        <div className="text-[11px] text-slate-400 text-center py-6 border border-dashed border-slate-200 rounded-xl">
                          Kosong
                        </div>
                      ) : (
                        col.programs.map((prog) => (
                          <div
                            key={prog.id}
                            onClick={() => setDrawerProgramId(prog.id)}
                            className="bg-white rounded-xl border border-slate-200 p-3 shadow-xs hover:border-[#165DFF] transition-colors cursor-pointer space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                {prog.pic || 'Tanpa PIC'}
                              </span>
                              <span className="text-[11px] font-bold text-[#165DFF]">
                                {prog.progress_percentage}%
                              </span>
                            </div>
                            <div className="font-semibold text-xs text-slate-900 leading-snug">
                              {prog.nama_program}
                            </div>
                            {prog.nilai_anggaran > 0 && (
                              <div className="text-[11px] font-medium text-slate-500">
                                {formatCompactRupiah(prog.nilai_anggaran)}
                              </div>
                            )}
                            {prog.has_kendala && (
                              <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                                <AlertTriangle className="size-3" />
                                Ada kendala
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : viewMode === 'matriks' ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 pl-6 pr-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    Program
                  </th>
                  <th className="py-3.5 px-2 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    PIC
                  </th>
                  {(summary?.workflow_steps || []).map((wf) => (
                    <th
                      key={wf.id}
                      className="py-3.5 px-2 text-center font-semibold text-[11px] text-slate-500 uppercase tracking-wider"
                    >
                      {wf.nama}
                    </th>
                  ))}
                  <th className="py-3.5 px-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    Progres
                  </th>
                  {!readOnly && (
                    <th className="py-3.5 pl-2 pr-6 text-right font-semibold text-xs text-slate-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={12} className="py-12 text-center text-sm text-slate-500">
                      Memuat data Program TJSL...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={12} className="py-12 text-center text-sm text-slate-500">
                      Tidak ada program yang sesuai dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  items.map((prog) => (
                    <tr key={prog.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 pl-6 pr-3 max-w-[240px]">
                        <button
                          type="button"
                          onClick={() => setDrawerProgramId(prog.id)}
                          className="text-left font-semibold text-xs text-slate-900 hover:text-[#165DFF] cursor-pointer leading-snug"
                        >
                          {prog.nama_program}
                        </button>
                        <div className="text-[11px] text-slate-400">
                          {prog.nilai_anggaran > 0 ? formatCompactRupiah(prog.nilai_anggaran) : '—'}
                        </div>
                      </td>
                      <td className="py-3 px-2 text-xs text-slate-600">{prog.pic || '—'}</td>
                      {prog.steps.map((st) => {
                        const isDone = st.status === 'selesai';
                        const isKendala = st.status === 'kendala';
                        return (
                          <td key={st.workflow_step_id} className="py-3 px-1.5 text-center">
                            <button
                              type="button"
                              onClick={() => openStepModal(prog, st)}
                              title={`${st.nama}: ${isDone ? 'Selesai' : isKendala ? 'Kendala' : 'Belum'}`}
                              className={`size-7 rounded-lg inline-flex items-center justify-center border text-xs font-bold cursor-pointer transition-colors ${isDone
                                ? 'bg-emerald-50 text-[#30B22D] border-emerald-200 hover:bg-emerald-100'
                                : isKendala
                                  ? 'bg-rose-50 text-rose-600 border-rose-300 hover:bg-rose-100'
                                  : 'bg-slate-50 text-slate-300 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                              {isDone ? <Check className="size-3.5" /> : isKendala ? '!' : '—'}
                            </button>
                          </td>
                        );
                      })}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE_MAP[prog.status_label] || STATUS_BADGE_MAP['Belum Mulai']
                            }`}
                        >
                          {prog.progress_percentage}%
                        </span>
                      </td>
                      {!readOnly && (
                        <td className="py-3 pl-2 pr-6 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditModal(prog)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-[#165DFF] hover:bg-blue-50 cursor-pointer"
                            >
                              <Pencil className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProgram(prog)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <>
            {/* Tampilan Card Mobile & Tablet (tanpa scroll samping) */}
            <div className="xl:hidden divide-y divide-slate-100 md:divide-y-0 md:grid md:grid-cols-2 md:gap-3 md:p-4">
              {loading ? (
                <div className="md:col-span-2 py-10 text-center text-xs text-slate-500">Memuat data Program TJSL...</div>
              ) : items.length === 0 ? (
                <div className="md:col-span-2 py-10 text-center text-xs text-slate-500">
                  Tidak ada program yang sesuai dengan filter saat ini.
                </div>
              ) : (
                items.map((prog) => (
                  <div key={prog.id} className="p-3.5 md:rounded-xl md:border md:border-slate-200 space-y-2.5 bg-white">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          {!lockedKelompok && (
                            <span
                              className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-semibold border ${
                                KELOMPOK_BADGE_MAP[prog.kelompok] || 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {prog.kelompok}
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold border ${
                              STATUS_BADGE_MAP[prog.status_label] || STATUS_BADGE_MAP['Belum Mulai']
                            }`}
                          >
                            {prog.status_label} • {prog.progress_percentage}%
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDrawerProgramId(prog.id)}
                          className="block text-left font-bold text-xs text-slate-900 hover:text-[#165DFF] leading-snug cursor-pointer"
                        >
                          {prog.nama_program}
                        </button>
                        {prog.kegiatan && (
                          <div className="text-[11px] text-slate-500 mt-0.5">{prog.kegiatan}</div>
                        )}
                        <div className="text-[10px] text-slate-500 mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                          <span>PIC: <strong className="text-slate-700">{prog.pic || '—'}</strong></span>
                          {prog.vendor && (
                            <span>Vendor: <strong className="text-slate-700">{prog.vendor}</strong></span>
                          )}
                          {prog.nilai_anggaran > 0 && (
                            <span>Anggaran: <strong className="text-slate-700">{formatCompactRupiah(prog.nilai_anggaran)}</strong></span>
                          )}
                          {prog.tanggal_pencairan_label && (
                            <span>Cair: <strong className="text-slate-700">{prog.tanggal_pencairan_label}</strong></span>
                          )}
                        </div>
                      </div>

                      {!readOnly && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditModal(prog)}
                            title="Edit Program"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#165DFF] hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProgram(prog)}
                            title="Hapus Program"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* 8 Tahapan (2 baris x 4 kolom agar muat tanpa scroll samping) */}
                    <div className="grid grid-cols-4 gap-1.5">
                      {prog.steps.map((st) => {
                        const isDone = st.status === 'selesai';
                        const isKendala = st.status === 'kendala';
                        return (
                          <button
                            key={st.workflow_step_id}
                            type="button"
                            onClick={() => openStepModal(prog, st)}
                            className={`flex items-center justify-center gap-1 px-1.5 py-1.5 rounded-lg border text-[10px] font-semibold cursor-pointer transition-colors ${
                              isDone
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : isKendala
                                ? 'bg-rose-50 text-rose-700 border-rose-300'
                                : 'bg-slate-50 text-slate-500 border-slate-200'
                            }`}
                          >
                            {isDone && <Check className="size-2.5 shrink-0" />}
                            {isKendala && <AlertTriangle className="size-2.5 shrink-0" />}
                            <span className="truncate">{st.nama}</span>
                          </button>
                        );
                      })}
                    </div>

                    {prog.link_dokumen && (
                      <div className="text-[11px]">
                        {isUrl(prog.link_dokumen) ? (
                          <a
                            href={prog.link_dokumen}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#165DFF] hover:underline font-medium"
                          >
                            <ExternalLink className="size-3" />
                            Buka Dokumen
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-500 truncate max-w-full">
                            <FileText className="size-3 shrink-0" />
                            {prog.link_dokumen}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Tampilan Tabel Desktop */}
            <div className="hidden xl:block overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 pl-6 pr-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    {lockedKelompok ? 'Program' : 'Program & Kelompok'}
                  </th>
                  <th className="py-3.5 px-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    PIC &amp; Vendor
                  </th>
                  <th className="py-3.5 px-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    Anggaran
                  </th>
                  <th className="py-3.5 px-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    Alur 8 Tahapan (Stepper)
                  </th>
                  <th className="py-3.5 px-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    Progres &amp; Status
                  </th>
                  <th className="py-3.5 px-3 font-semibold text-xs text-slate-500 uppercase tracking-wider">
                    Pencairan &amp; Dokumen
                  </th>
                  {!readOnly && (
                    <th className="py-3.5 pl-3 pr-6 text-right font-semibold text-xs text-slate-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={readOnly ? 6 : 7} className="py-12 text-center text-sm text-slate-500">
                      Memuat data Program TJSL...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={readOnly ? 6 : 7} className="py-12 text-center text-sm text-slate-500">
                      Tidak ada program yang sesuai dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  items.map((prog) => (
                    <tr key={prog.id} className="hover:bg-slate-50/70 transition-colors align-top">
                      <td className="py-4 pl-6 pr-3 max-w-[220px]">
                        {!lockedKelompok && (
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-semibold border mb-1 ${KELOMPOK_BADGE_MAP[prog.kelompok] || 'bg-slate-100 text-slate-700'
                              }`}
                          >
                            {prog.kelompok}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setDrawerProgramId(prog.id)}
                          className="block text-left font-semibold text-xs text-slate-900 hover:text-[#165DFF] leading-snug cursor-pointer"
                        >
                          {prog.nama_program}
                        </button>
                        {prog.kegiatan && (
                          <div className="text-[11px] text-slate-500 mt-0.5">{prog.kegiatan}</div>
                        )}
                      </td>

                      <td className="py-4 px-3 text-xs">
                        <div className="font-semibold text-slate-800">{prog.pic || '—'}</div>
                        {prog.vendor && (
                          <div className="text-slate-500 mt-0.5">Vendor: {prog.vendor}</div>
                        )}
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <div className="font-semibold text-sm text-slate-900">
                          {prog.nilai_anggaran > 0 ? formatRupiah(prog.nilai_anggaran) : '—'}
                        </div>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex items-start min-w-[360px]">
                          {prog.steps.map((st, idx) => {
                            const isDone = st.status === 'selesai';
                            const isKendala = st.status === 'kendala';
                            const dotClass = isDone
                              ? 'bg-[#30B22D] text-white border-[#30B22D]'
                              : isKendala
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white text-slate-400 border-slate-300 hover:border-slate-400';

                            const titleParts = [
                              `${st.nama}: ${isDone ? 'Selesai' : isKendala ? 'Kendala/Proses' : 'Belum'}`,
                            ];
                            if (st.completed_at_label) titleParts.push(`Tgl: ${st.completed_at_label}`);
                            if (st.nomor_referensi) titleParts.push(`Ref: ${st.nomor_referensi}`);
                            if (st.catatan) titleParts.push(`Catatan: ${st.catatan}`);

                            return (
                              <div key={st.workflow_step_id} className="flex items-start flex-1 min-w-0">
                                <button
                                  type="button"
                                  onClick={() => openStepModal(prog, st)}
                                  title={titleParts.join(' | ')}
                                  className="flex flex-col items-center group cursor-pointer w-full"
                                >
                                  <div className="flex items-center w-full">
                                    <div
                                      className={`h-0.5 flex-1 ${idx === 0
                                        ? 'bg-transparent'
                                        : isDone
                                          ? 'bg-[#30B22D]'
                                          : 'bg-slate-200'
                                        }`}
                                    />
                                    <span
                                      className={`size-6 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 transition-transform group-hover:scale-110 ${dotClass}`}
                                    >
                                      {isDone ? (
                                        <Check className="size-3.5" />
                                      ) : isKendala ? (
                                        <AlertTriangle className="size-3" />
                                      ) : (
                                        st.urutan
                                      )}
                                    </span>
                                    <div
                                      className={`h-0.5 flex-1 ${idx === prog.steps.length - 1
                                        ? 'bg-transparent'
                                        : isDone
                                          ? 'bg-[#30B22D]'
                                          : 'bg-slate-200'
                                        }`}
                                    />
                                  </div>
                                  <span
                                    className={`mt-1 text-[10px] leading-tight text-center truncate max-w-[44px] ${isDone
                                      ? 'font-semibold text-emerald-700'
                                      : isKendala
                                        ? 'font-semibold text-rose-600'
                                        : 'text-slate-500'
                                      }`}
                                  >
                                    {st.nama}
                                  </span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </td>

                      <td className="py-4 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${STATUS_BADGE_MAP[prog.status_label] || STATUS_BADGE_MAP['Belum Mulai']
                              }`}
                          >
                            {prog.status_label}
                          </span>
                          <span className="text-xs font-bold text-slate-700">
                            {prog.progress_percentage}%
                          </span>
                        </div>
                        <div className="w-28 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${prog.progress_percentage === 100
                              ? 'bg-[#30B22D]'
                              : prog.progress_percentage > 0
                                ? 'bg-[#165DFF]'
                                : 'bg-slate-300'
                              }`}
                            style={{ width: `${prog.progress_percentage}%` }}
                          />
                        </div>
                      </td>

                      <td className="py-4 px-3 text-xs space-y-1">
                        {prog.tanggal_pencairan_label ? (
                          <div className="inline-flex items-center gap-1 text-slate-700 font-medium">
                            <Calendar className="size-3.5 text-slate-400" />
                            {prog.tanggal_pencairan_label}
                          </div>
                        ) : (
                          <span className="text-slate-400">Belum cair</span>
                        )}

                        {prog.link_dokumen && (
                          <div>
                            {isUrl(prog.link_dokumen) ? (
                              <a
                                href={prog.link_dokumen}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#165DFF] hover:underline font-medium"
                              >
                                <ExternalLink className="size-3" />
                                Buka Dokumen
                              </a>
                            ) : (
                              <span
                                className="inline-flex items-center gap-1 text-slate-600 max-w-[170px] truncate"
                                title={prog.link_dokumen}
                              >
                                <FileText className="size-3 shrink-0 text-slate-400" />
                                {prog.link_dokumen}
                              </span>
                            )}
                          </div>
                        )}
                      </td>

                      {!readOnly && (
                        <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditModal(prog)}
                              title="Edit Program"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-[#165DFF] hover:bg-blue-50 transition-colors cursor-pointer"
                            >
                              <Pencil className="size-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProgram(prog)}
                              title="Hapus Program"
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          </>
        )}
      </div>

      {/* Side Drawer Timeline (Detail 8 Tahap 1 Program) */}
      {drawerProgram && (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/40" onClick={() => setDrawerProgramId(null)}>
          <div
            className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-2 ${KELOMPOK_BADGE_MAP[drawerProgram.kelompok] || 'bg-slate-100 text-slate-700'
                    }`}
                >
                  {drawerProgram.kelompok}
                </span>
                <h3 className="font-bold text-lg text-slate-900 leading-snug">
                  {drawerProgram.nama_program}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerProgramId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block">PIC</span>
                  <span className="font-semibold text-slate-800">{drawerProgram.pic || '—'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Anggaran</span>
                  <span className="font-semibold text-slate-800">
                    {drawerProgram.nilai_anggaran > 0 ? formatRupiah(drawerProgram.nilai_anggaran) : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Vendor</span>
                  <span className="font-semibold text-slate-800">{drawerProgram.vendor || '—'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Pencairan Dana</span>
                  <span className="font-semibold text-slate-800">
                    {drawerProgram.tanggal_pencairan_label || 'Belum cair'}
                  </span>
                </div>
                {drawerProgram.kegiatan && (
                  <div className="col-span-2">
                    <span className="text-slate-400 block">Kegiatan</span>
                    <span className="font-medium text-slate-700">{drawerProgram.kegiatan}</span>
                  </div>
                )}
                {drawerProgram.link_dokumen && (
                  <div className="col-span-2">
                    <span className="text-slate-400 block">Dokumen Utama</span>
                    {isUrl(drawerProgram.link_dokumen) ? (
                      <a
                        href={drawerProgram.link_dokumen}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#165DFF] hover:underline font-semibold"
                      >
                        <ExternalLink className="size-3.5" />
                        Buka Link Dokumen
                      </a>
                    ) : (
                      <span className="font-medium text-slate-700">{drawerProgram.link_dokumen}</span>
                    )}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-sm text-slate-900">Timeline 8 Tahapan Dokumen</h4>
                  <span className="text-xs font-bold text-[#165DFF]">
                    {drawerProgram.completed_steps}/{drawerProgram.total_steps} ({drawerProgram.progress_percentage}%)
                  </span>
                </div>

                <div className="relative pl-4 space-y-4 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {drawerProgram.steps.map((st) => {
                    const isDone = st.status === 'selesai';
                    const isKendala = st.status === 'kendala';
                    return (
                      <div key={st.workflow_step_id} className="relative pl-6">
                        <span
                          className={`absolute -left-[9px] top-1 size-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${isDone
                            ? 'bg-[#30B22D] border-[#30B22D] text-white'
                            : isKendala
                              ? 'bg-rose-600 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-400'
                            }`}
                        >
                          {isDone ? <Check className="size-3" /> : isKendala ? '!' : st.urutan}
                        </span>

                        <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-sm text-slate-900">{st.nama}</span>
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${isDone
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : isKendala
                                    ? 'bg-rose-50 text-rose-700'
                                    : 'bg-slate-100 text-slate-500'
                                  }`}
                              >
                                {isDone ? 'Selesai' : isKendala ? 'Kendala' : 'Belum'}
                              </span>
                              {!readOnly && (
                                <button
                                  type="button"
                                  onClick={() => openStepModal(drawerProgram, st)}
                                  className="text-xs font-semibold text-[#165DFF] hover:underline cursor-pointer"
                                >
                                  Ubah
                                </button>
                              )}
                            </div>
                          </div>

                          {st.completed_at_label && (
                            <div className="text-[11px] text-emerald-700">
                              Selesai: {st.completed_at_label}
                            </div>
                          )}
                          {st.nomor_referensi && (
                            <div className="text-xs text-slate-600">
                              No. Referensi: <strong>{st.nomor_referensi}</strong>
                            </div>
                          )}
                          {st.catatan && (
                            <div className="text-xs text-rose-700 bg-rose-50/70 px-2.5 py-1.5 rounded-lg">
                              {st.catatan}
                            </div>
                          )}
                          {st.link_dokumen && (
                            <div className="text-xs">
                              {isUrl(st.link_dokumen) ? (
                                <a
                                  href={st.link_dokumen}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-[#165DFF] hover:underline font-medium"
                                >
                                  <ExternalLink className="size-3" />
                                  Dokumen Tahap
                                </a>
                              ) : (
                                <span className="text-slate-600">{st.link_dokumen}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detail / Update Tahap */}
      {stepModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#165DFF] uppercase">
                  Tahap {stepModal.step.urutan} dari 8
                </span>
                <h4 className="font-bold text-lg text-slate-900">{stepModal.step.nama}</h4>
                <p className="text-xs text-slate-500 truncate max-w-[300px]">
                  {stepModal.program.nama_program}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStepModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {stepModal.step.completed_at_label && (
                <div className="text-xs px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Diselesaikan pada: <strong>{stepModal.step.completed_at_label}</strong>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Status Tahap
                </label>
                {readOnly ? (
                  <div className="text-sm font-semibold text-slate-800 capitalize">
                    {stepForm.status === 'selesai'
                      ? 'Selesai'
                      : stepForm.status === 'kendala'
                        ? 'Kendala / Dalam Proses'
                        : 'Belum Selesai'}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: 'belum', label: 'Belum' },
                      { val: 'kendala', label: 'Kendala' },
                      { val: 'selesai', label: 'Selesai' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setStepForm((f) => ({ ...f, status: opt.val }))}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${stepForm.status === opt.val
                          ? opt.val === 'selesai'
                            ? 'bg-[#30B22D] text-white border-[#30B22D]'
                            : opt.val === 'kendala'
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-slate-800 text-white border-slate-800'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nomor Dokumen / Referensi (Opsional)
                </label>
                {readOnly ? (
                  <p className="text-sm text-slate-800">{stepForm.nomor_referensi || '—'}</p>
                ) : (
                  <input
                    type="text"
                    value={stepForm.nomor_referensi}
                    onChange={(e) => setStepForm((f) => ({ ...f, nomor_referensi: e.target.value }))}
                    placeholder="Contoh: PO-2026/001 atau SP3-012"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Link Dokumen Tahap Ini (Opsional)
                </label>
                {readOnly ? (
                  stepForm.link_dokumen ? (
                    isUrl(stepForm.link_dokumen) ? (
                      <a
                        href={stepForm.link_dokumen}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-[#165DFF] hover:underline"
                      >
                        <ExternalLink className="size-3.5" />
                        {stepForm.link_dokumen}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-800">{stepForm.link_dokumen}</p>
                    )
                  ) : (
                    <p className="text-sm text-slate-400">—</p>
                  )
                ) : (
                  <input
                    type="text"
                    value={stepForm.link_dokumen}
                    onChange={(e) => setStepForm((f) => ({ ...f, link_dokumen: e.target.value }))}
                    placeholder="https://docs.google.com/..."
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Catatan / Kendala (Opsional)
                </label>
                {readOnly ? (
                  <p className="text-sm text-slate-800 whitespace-pre-line">
                    {stepForm.catatan || '—'}
                  </p>
                ) : (
                  <textarea
                    rows={3}
                    value={stepForm.catatan}
                    onChange={(e) => setStepForm((f) => ({ ...f, catatan: e.target.value }))}
                    placeholder="Contoh: Menunggu revisi RAB dari vendor..."
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                  />
                )}
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setStepModal(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/70 cursor-pointer"
              >
                Tutup
              </button>
              {!readOnly && (
                <>
                  {stepForm.status !== 'selesai' && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => handleSaveStep('selesai')}
                      className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#30B22D] hover:bg-emerald-700 text-white cursor-pointer disabled:opacity-60"
                    >
                      Tandai Selesai
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSaveStep()}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#165DFF] hover:bg-[#0E4BD9] text-white cursor-pointer disabled:opacity-60"
                  >
                    {saving ? 'Menyimpan...' : 'Simpan'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Tambah / Edit Program (Admin) */}
      {programModalOpen && !readOnly && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProgram}
            className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h4 className="font-bold text-lg text-slate-900">
                {editingProgram ? 'Edit Program TJSL' : 'Tambah Program TJSL Baru'}
              </h4>
              <button
                type="button"
                onClick={() => setProgramModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nama Program *
                </label>
                <input
                  required
                  type="text"
                  value={formData.nama_program}
                  onChange={(e) => setFormData((f) => ({ ...f, nama_program: e.target.value }))}
                  placeholder="Contoh: Program SEPAKAT"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Kelompok *
                </label>
                <select
                  value={formData.kelompok}
                  onChange={(e) => setFormData((f) => ({ ...f, kelompok: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                >
                  {KELOMPOK_OPTIONS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Tahun
                </label>
                <input
                  type="number"
                  value={formData.tahun}
                  onChange={(e) => setFormData((f) => ({ ...f, tahun: Number(e.target.value) }))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div className="relative">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  PIC (Pilih 1 atau lebih)
                </label>
                {masterPics.length > 0 ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setPicDropdownOpen((v) => !v)}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white flex items-center justify-between gap-2 text-left hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20 cursor-pointer"
                    >
                      <span className={`truncate ${selectedPics.length > 0 ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>
                        {selectedPics.length > 0 ? selectedPics.join(', ') : 'Pilih PIC...'}
                      </span>
                      <ChevronDown className={`size-4 text-slate-400 shrink-0 transition-transform ${picDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {picDropdownOpen && (
                      <div className="absolute z-20 mt-1.5 w-full rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                        <div className="max-h-48 overflow-y-auto divide-y divide-slate-100">
                          {masterPics.map((p) => {
                            const active = selectedPics.includes(p.nama);
                            return (
                              <label
                                key={p.id}
                                className="flex items-center justify-between px-3 py-2 text-xs hover:bg-slate-50 cursor-pointer"
                              >
                                <span className="flex items-center gap-2 text-slate-700 font-medium">
                                  <input
                                    type="checkbox"
                                    checked={active}
                                    onChange={() => togglePicSelection(p.nama)}
                                    className="rounded border-slate-300 text-[#165DFF] focus:ring-[#165DFF]"
                                  />
                                  <span>{p.nama}</span>
                                </span>
                                {p.jabatan && (
                                  <span className="text-[10px] text-slate-400">{p.jabatan}</span>
                                )}
                              </label>
                            );
                          })}
                        </div>
                        <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setFormData((f) => ({ ...f, pic: '' }))}
                            className="text-[11px] font-medium text-slate-500 hover:text-slate-700 cursor-pointer"
                          >
                            Kosongkan
                          </button>
                          <button
                            type="button"
                            onClick={() => setPicDropdownOpen(false)}
                            className="text-[11px] font-semibold text-[#165DFF] hover:underline cursor-pointer"
                          >
                            Selesai
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <input
                    type="text"
                    value={formData.pic}
                    onChange={(e) => setFormData((f) => ({ ...f, pic: e.target.value }))}
                    placeholder="Contoh: Gatra, Imran"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nilai Anggaran (Rp)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.nilai_anggaran}
                  onChange={(e) => setFormData((f) => ({ ...f, nilai_anggaran: e.target.value }))}
                  placeholder="100000000"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Vendor
                </label>
                <input
                  type="text"
                  value={formData.vendor}
                  onChange={(e) => setFormData((f) => ({ ...f, vendor: e.target.value }))}
                  placeholder="Contoh: Koperasi / YOSAE"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Tanggal Pencairan Dana
                </label>
                <input
                  type="date"
                  value={formData.tanggal_pencairan}
                  onChange={(e) => setFormData((f) => ({ ...f, tanggal_pencairan: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Kegiatan
                </label>
                <input
                  type="text"
                  value={formData.kegiatan}
                  onChange={(e) => setFormData((f) => ({ ...f, kegiatan: e.target.value }))}
                  placeholder="Contoh: Bantuan Prasarana / Pengadaan Paket Belajar"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Link Dokumen (Google Docs / Drive / Nama File)
                </label>
                <input
                  type="text"
                  value={formData.link_dokumen}
                  onChange={(e) => setFormData((f) => ({ ...f, link_dokumen: e.target.value }))}
                  placeholder="https://docs.google.com/..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setProgramModalOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/70 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#165DFF] hover:bg-[#0E4BD9] text-white cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan Program'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Program */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 text-center">
              <div className="mx-auto size-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mb-3.5">
                <Trash2 className="size-5" />
              </div>
              <h4 className="font-bold text-base sm:text-lg text-slate-900">
                Hapus Program?
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                Apakah Anda yakin ingin menghapus program{' '}
                <strong className="text-slate-800">&ldquo;{deleteTarget.nama_program}&rdquo;</strong>?
                Data tahapan dan progresnya akan dihapus permanen.
              </p>
            </div>

            <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-200/70 cursor-pointer disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDeleteProgram}
                className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer disabled:opacity-60"
              >
                {deleting ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Konfirmasi Data Berhasil Disimpan */}
      {successPopup && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setSuccessPopup(null)}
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
                {successPopup.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                {successPopup.message}
              </p>
            </div>

            <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-center">
              <button
                type="button"
                onClick={() => setSuccessPopup(null)}
                className="w-full sm:w-auto px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#165DFF] hover:bg-[#0E4BD9] text-white cursor-pointer"
              >
                Oke
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
