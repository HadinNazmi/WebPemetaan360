import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { tjslAdminService } from '../../../services/tjslAdminService';
import { downloadSpbDocument } from '../../../utils/spbDocument';
import { SuccessPopupModal } from '../../../components/admin/tjsl/TjslActionModals';

export default function TjslProposalDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('syarat_awal'); // syarat_awal, keputusan, survei, persetujuan, spb, transfer, riwayat
  const [message, setMessage] = useState({ type: '', text: '' });
  const [successPopup, setSuccessPopup] = useState(() => location.state?.savedPopup || null);

  // State Formulir Tambahan
  const [initialItems, setInitialItems] = useState([]);
  const [decisionForm, setDecisionForm] = useState({
    tahap: 'Officer',
    nama_pejabat: '',
    keputusan: 'setuju',
    catatan: '',
  });
  const [surveyForm, setSurveyForm] = useState({
    nama_petugas: '',
    jadwal: new Date().toISOString().split('T')[0],
    tanggal_pelaksanaan: '',
    hasil: '',
    rekomendasi: '',
    nominal_rekomendasi: '',
    putaran_baru: false,
  });
  const [approvalForm, setApprovalForm] = useState({
    nominal_final: '',
    nomor_surat: `SP/CSR-DUMAI/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}`,
    tanggal_surat: new Date().toISOString().split('T')[0],
    pejabat_penetap: 'Area Manager Comm, Rel & CSR',
  });
  const [spbItems, setSpbItems] = useState([]);
  const [spbForm, setSpbForm] = useState({
    nomor_spb: `SPB-000/000/PPNKF1500/${new Date().getFullYear()}-S9`,
    tanggal_spb: new Date().toISOString().split('T')[0],
    gdrive_archived: false,
    gdrive_reference: '',
  });
  const [bankForm, setBankForm] = useState({
    nama_bank: '',
    nomor_rekening: '',
    nama_rekening: '',
  });
  const [transferForm, setTransferForm] = useState({
    status: 'terkonfirmasi',
    tanggal: new Date().toISOString().split('T')[0],
    nominal_aktual: '',
    referensi: '',
    catatan_kendala: '',
  });

  const defaultSpbList = [
    { nama_syarat: 'Surat Persetujuan Bantuan', status: 'belum_lengkap', catatan: '' },
    { nama_syarat: 'KTP Pengurus', status: 'belum_lengkap', catatan: '' },
    { nama_syarat: 'Invoice / Tagihan', status: 'belum_lengkap', catatan: '' },
    { nama_syarat: 'Kuitansi Bermaterai', status: 'belum_lengkap', catatan: '' },
    { nama_syarat: 'Dokumen Legalitas / Rekening Bank', status: 'belum_lengkap', catatan: '' },
  ];

  const loadDetail = async () => {
    try {
      setLoading(true);
      const res = await tjslAdminService.getProposalDetail(id);
      if (res?.success && res.data) {
        setData(res.data);
        const p = res.data.proposal;
        if (p.initial_requirements) {
          setInitialItems(p.initial_requirements.map((r) => ({ ...r })));
        }
        if (p.spb_requirements && p.spb_requirements.length > 0) {
          const existing = p.spb_requirements.map((r) => ({ ...r }));
          const hasSurat = existing.some((r) => r.nama_syarat === 'Surat Persetujuan Bantuan');
          setSpbItems(
            hasSurat
              ? existing
              : [{ nama_syarat: 'Surat Persetujuan Bantuan', status: 'belum_lengkap', catatan: '' }, ...existing]
          );
        } else {
          // Fallback jika proposal belum terisi relasi syarat SPB
          setSpbItems(defaultSpbList);
        }
        if (p.nominal_usulan && !approvalForm.nominal_final) {
          setApprovalForm((prev) => ({ ...prev, nominal_final: p.nominal_usulan }));
        }
        if (p.nominal_disetujui && !transferForm.nominal_aktual) {
          setTransferForm((prev) => ({ ...prev, nominal_aktual: p.nominal_disetujui }));
        }
        setBankForm({
          nama_bank: p.nama_bank || '',
          nomor_rekening: p.nomor_rekening || '',
          nama_rekening: p.nama_rekening || '',
        });
      }
    } catch (err) {
      console.error('Gagal mengambil data detail proposal:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [id]);

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);
  };

  // 1. Simpan Pemeriksaan Berkas Awal
  const handleSaveInitialRequirements = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.updateInitialRequirements(id, initialItems);
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'Data Berhasil Disimpan', message: res.message || 'Pemeriksaan berkas berhasil disimpan.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal menyimpan pemeriksaan berkas.' });
    } finally {
      setSubmitting(false);
    }
  };

  // 2. Simpan Keputusan Pejabat
  const handleSaveDecision = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.recordDecision(id, decisionForm);
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'Keputusan Disimpan', message: res.message || 'Keputusan pejabat berhasil disimpan.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal menyimpan keputusan pejabat.' });
    } finally {
      setSubmitting(false);
    }
  };

  // 3. Simpan Survei
  const handleSaveSurvey = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.recordSurvey(id, {
        ...surveyForm,
        nominal_rekomendasi: surveyForm.nominal_rekomendasi ? Number(surveyForm.nominal_rekomendasi) : 0,
      });
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'Data Survei Disimpan', message: res.message || 'Data survei berhasil disimpan.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal menyimpan data survei.' });
    } finally {
      setSubmitting(false);
    }
  };

  // 4. Simpan Surat Persetujuan
  const handleSaveApproval = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.recordApproval(id, {
        ...approvalForm,
        nominal_final: Number(approvalForm.nominal_final),
      });
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'Surat Persetujuan Disimpan', message: res.message || 'Surat persetujuan berhasil disimpan.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal mencatat surat persetujuan.' });
    } finally {
      setSubmitting(false);
    }
  };

  // 5. Simpan Verifikasi SPB Items
  const handleSaveSpbRequirements = async () => {
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.updateSpbRequirements(id, spbItems, bankForm);
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'Berkas SPB Disimpan', message: res.message || 'Verifikasi berkas SPB berhasil disimpan.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal memperbarui berkas SPB.' });
    } finally {
      setSubmitting(false);
    }
  };

  // 6. Terbitkan SPB
  const handleSaveSpbOrder = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.storeSpb(id, spbForm);
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'SPB Diterbitkan', message: res.message || 'Data SPB berhasil disimpan.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal menerbitkan SPB.' });
    } finally {
      setSubmitting(false);
    }
  };

  // 7. Simpan Realisasi Transfer
  const handleSaveTransfer = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await tjslAdminService.recordTransfer(id, {
        ...transferForm,
        nominal_aktual: Number(transferForm.nominal_aktual),
      });
      if (res?.success) {
        setMessage({ type: 'success', text: res.message });
        setSuccessPopup({ title: 'Realisasi Transfer Disimpan', message: res.message || 'Realisasi transfer berhasil dicatat.' });
        await loadDetail();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal mencatat realisasi transfer.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-slate-400">
        <span className="material-symbols-outlined text-[32px] animate-spin mb-2">sync</span>
        <div>Memuat berkas proposal...</div>
      </div>
    );
  }

  if (!data?.proposal) {
    return (
      <div className="py-24 text-center text-slate-500">
        <div>Proposal tidak ditemukan.</div>
        <Link to="/admin/tjsl/proposals" className="mt-3 inline-block text-xs text-[#00529C] font-semibold">
          Kembali ke Daftar Proposal
        </Link>
      </div>
    );
  }

  const p = data.proposal;
  const completeness = data.completeness;
  const waDraft = data.wa_draft;

  return (
    <div className="flex flex-col gap-6 pb-16 max-w-6xl mx-auto">
      {/* 1. Header & Quick Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <Link
            to="/admin/tjsl/proposals"
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors shrink-0 mt-0.5"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#00529C] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200 whitespace-nowrap">
                {p.nomor_agenda}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200 whitespace-nowrap">
                {p.status}
              </span>
              {p.kode_pelacakan && (
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1 whitespace-nowrap">
                  <span className="material-symbols-outlined text-[14px]">qr_code</span>
                  Kode Publik: {p.kode_pelacakan}
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold text-slate-900 mt-1">{p.judul}</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Pemohon: <strong className="text-slate-700">{p.nama_pengaju}</strong> &bull; WA: {p.kontak_pengaju} &bull; Arsip Loket: {p.referensi_arsip || '-'}
            </p>
          </div>
        </div>

        {/* Tombol WhatsApp Pengaju (selalu tersedia jika ada kontak) */}
        {(waDraft || p.kontak_pengaju) && (() => {
          const cleanPhone = (p.kontak_pengaju || '').replace(/[^0-9]/g, '');
          const waPhone = cleanPhone.startsWith('0') ? `62${cleanPhone.slice(1)}` : cleanPhone;
          const defaultText = encodeURIComponent(
            `Halo ${p.nama_pengaju}, kami dari Tim TJSL Pertamina terkait proposal "${p.judul}" (${p.nomor_agenda}).`
          );
          const waHref = waDraft ? waDraft.encoded_url : `https://wa.me/${waPhone}?text=${defaultText}`;
          return (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-all shadow-sm shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>{waDraft ? 'Kirim Draf WhatsApp Pengaju' : 'Hubungi Pengaju (WhatsApp)'}</span>
            </a>
          );
        })()}
      </div>

      {/* Alert Notifikasi */}
      {message.text && (
        <div
          className={`p-4 rounded-lg text-xs flex items-center gap-2 ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {message.type === 'success' ? 'check_circle' : 'error'}
          </span>
          <span>{message.text}</span>
        </div>
      )}

      {/* 2. Kartu Progress Checklist Non Program */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Persentase Kelengkapan Tahapan
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tercatat {completeness.completed_count} dari {completeness.total_count} tahapan utama terpenuhi
            </p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-[#00529C]">{completeness.percentage}%</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden mb-4">
          <div
            className="bg-[#00529C] h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${completeness.percentage}%` }}
          ></div>
        </div>

        {/* Indikator Tiap Kategori */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
          {Object.entries(completeness.categories).map(([key, cat]) => (
            <div
              key={key}
              className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                cat.completed
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800 font-medium'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {cat.completed ? 'check_circle' : 'radio_button_unchecked'}
              </span>
              <span className="text-[11px] truncate">{cat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Tab Navigasi Alur Kerja */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center border-b border-slate-200 overflow-x-auto text-xs font-semibold">
          {[
            { key: 'syarat_awal', icon: 'task_alt', label: '1. Berkas Awal' },
            { key: 'survei', icon: 'location_searching', label: '2. Survei Lokasi' },
            { key: 'keputusan', icon: 'how_to_reg', label: '3. Persetujuan' },
            { key: 'persetujuan', icon: 'assignment_turned_in', label: '4. Surat Persetujuan' },
            { key: 'spb', icon: 'receipt_long', label: '5. SPB' },
            { key: 'gdrive', icon: 'folder_special', label: '6. GDrive Koperasi' },
            { key: 'transfer', icon: 'payments', label: '7. Transfer Dana' },
            { key: 'riwayat', icon: 'history', label: 'Riwayat' },
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex flex-col items-center gap-1 px-3 sm:px-5 py-2.5 sm:py-3.5 transition-colors whitespace-nowrap border-b-2 min-w-[88px] sm:min-w-[105px] ${
                  active
                    ? 'border-[#00529C] text-[#00529C] bg-blue-50/60'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${active ? 'text-[#00529C]' : 'text-slate-400'}`}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

      {/* 4. Konten Tab Aktif */}
      <div className="p-4 sm:p-6 md:p-8">
        {/* TAB 1: PEMERIKSAAN BERKAS AWAL (FR-01, FR-02, FR-12) */}
        {activeTab === 'syarat_awal' && (
          <form onSubmit={handleSaveInitialRequirements} className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Checklist Kelengkapan Berkas Fisik Awal</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Admin memeriksa kelengkapan fisik berkas. Jika ada yang kurang/belum lengkap, status proposal akan otomatis menjadi "Perlu Perbaikan" dan draf WhatsApp pengaju dapat dikirim.
              </p>
            </div>

            <div className="space-y-3">
              {initialItems.map((item, idx) => (
                <div key={item.id} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="font-semibold text-xs text-slate-800 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px]">
                      {idx + 1}
                    </span>
                    <span>{item.nama_syarat}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      value={item.status}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInitialItems((prev) =>
                          prev.map((it) => (it.id === item.id ? { ...it, status: val } : it))
                        );
                      }}
                      className={`px-2.5 py-1.5 rounded text-xs font-semibold border ${
                        item.status === 'lengkap'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      <option value="lengkap">Lengkap</option>
                      <option value="belum_lengkap">Belum Lengkap</option>
                      <option value="perlu_perbaikan">Perlu Perbaikan</option>
                    </select>

                    <input
                      type="text"
                      placeholder="Catatan / keterangan..."
                      value={item.catatan || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInitialItems((prev) =>
                          prev.map((it) => (it.id === item.id ? { ...it, catatan: val } : it))
                        );
                      }}
                      className="px-3 py-1.5 rounded border border-slate-200 text-xs w-full sm:w-64 bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 rounded-lg bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] disabled:opacity-50"
              >
                {submitting ? 'Menyimpan...' : 'Simpan Hasil Pemeriksaan Berkas'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: PERSETUJUAN PEJABAT */}
        {activeTab === 'keputusan' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Persetujuan Berjenjang Sebelum Survei</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Alur persetujuan: <strong>Officer</strong> menyetujui terlebih dahulu, kemudian diteruskan ke <strong>Manager</strong>. Persetujuan Manager akan mengaktifkan penugasan survei dan menerbitkan Kode Pelacakan.
              </p>
            </div>

            {/* Riwayat Keputusan Tersimpan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Officer', 'Manager'].map((tahap, index) => {
                const dec = p.pre_survey_decisions?.find((d) =>
                  tahap === 'Officer'
                    ? (d.tahap === 'Officer' || d.tahap === 'Officer 1' || d.tahap === 'Officer 2')
                    : d.tahap === tahap
                );
                return (
                  <div key={tahap} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#00529C] text-white text-[10px] font-bold flex items-center justify-center">
                            {index + 1}
                          </span>
                          <span className="font-bold text-xs text-slate-800">{tahap}</span>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                            dec?.keputusan === 'setuju'
                              ? 'bg-emerald-100 text-emerald-800'
                              : dec?.keputusan === 'tolak'
                              ? 'bg-rose-100 text-rose-800'
                              : dec?.keputusan === 'perlu_perbaikan'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {dec?.keputusan === 'setuju'
                            ? 'Disetujui'
                            : dec?.keputusan === 'tolak'
                            ? 'Ditolak'
                            : dec?.keputusan === 'perlu_perbaikan'
                            ? 'Perlu Perbaikan'
                            : 'Menunggu'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 font-medium">
                        Pejabat: {dec?.nama_pejabat || '-'}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 italic">
                        "{dec?.catatan || 'Belum ada catatan'}"
                      </div>
                    </div>
                    {dec?.decided_at && (
                      <div className="text-[10px] text-slate-400 mt-3 pt-2 border-t border-slate-200">
                        Diputuskan: {new Date(dec.decided_at).toLocaleString('id-ID')}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Form Catat Keputusan */}
            <form onSubmit={handleSaveDecision} className="p-5 rounded-xl border border-blue-100 bg-blue-50/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Formulir Pencatatan Keputusan Pejabat
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tahap Pejabat</label>
                  <select
                    value={decisionForm.tahap}
                    onChange={(e) => setDecisionForm({ ...decisionForm, tahap: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  >
                    <option value="Officer">Officer</option>
                    <option value="Manager">Manager (Area Manager Comm, Rel & CSR)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Pejabat</label>
                  <input
                    type="text"
                    placeholder="Nama pejabat yang memutuskan..."
                    value={decisionForm.nama_pejabat}
                    onChange={(e) => setDecisionForm({ ...decisionForm, nama_pejabat: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Keputusan</label>
                  <select
                    value={decisionForm.keputusan}
                    onChange={(e) => setDecisionForm({ ...decisionForm, keputusan: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-semibold"
                  >
                    <option value="setuju">Setuju / Lolos</option>
                    <option value="perlu_perbaikan">Perlu Perbaikan</option>
                    <option value="tolak">Tolak Proposal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan / Alasan Keputusan</label>
                <textarea
                  rows="2"
                  placeholder="Keterangan pertimbangan..."
                  value={decisionForm.catatan}
                  onChange={(e) => setDecisionForm({ ...decisionForm, catatan: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-lg bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] disabled:opacity-50"
                >
                  {submitting ? 'Menyimpan...' : 'Catat Keputusan Pejabat'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: SURVEI LOKASI (FR-04) */}
        {activeTab === 'survei' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Penugasan &amp; Hasil Survei Lokasi (FR-04)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Setelah disetujui Manager, Admin menugaskan petugas lapangan. Petugas memeriksa kondisi dan mencatat rekomendasi nominal bantuan.
              </p>
            </div>

            {/* Riwayat Putaran Survei */}
            {p.surveys && p.surveys.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase">Riwayat Putaran Survei</h4>
                {p.surveys.map((sv) => (
                  <div key={sv.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">Putaran ke-{sv.putaran}: {sv.nama_petugas}</span>
                      <span className="text-slate-500">Jadwal: {sv.jadwal} {sv.tanggal_pelaksanaan && `(Selesai: ${sv.tanggal_pelaksanaan})`}</span>
                    </div>
                    <div className="text-xs text-slate-600">
                      <strong>Temuan:</strong> {sv.hasil || 'Belum ada hasil dicatat'}
                    </div>
                    <div className="text-xs text-slate-600">
                      <strong>Rekomendasi Nominal:</strong> {formatRupiah(sv.nominal_rekomendasi)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Form Input / Update Survei */}
            <form onSubmit={handleSaveSurvey} className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200/80">
                <span className="material-symbols-outlined text-[20px] text-[#00529C]">location_searching</span>
                <h4 className="text-sm font-bold text-slate-900">
                  Formulir Penugasan &amp; Hasil Survei
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Petugas Survei Lapangan *</label>
                  <input
                    type="text"
                    required
                    placeholder="Nama petugas..."
                    value={surveyForm.nama_petugas}
                    onChange={(e) => setSurveyForm({ ...surveyForm, nama_petugas: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00529C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tanggal Jadwal Survei *</label>
                  <input
                    type="date"
                    required
                    value={surveyForm.jadwal}
                    onChange={(e) => setSurveyForm({ ...surveyForm, jadwal: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00529C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Hasil Temuan Lapangan</label>
                  <textarea
                    rows="3"
                    placeholder="Kondisi lapangan, jumlah penerima manfaat, urgensi..."
                    value={surveyForm.hasil}
                    onChange={(e) => setSurveyForm({ ...surveyForm, hasil: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00529C]"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Rekomendasi Bantuan</label>
                  <textarea
                    rows="3"
                    placeholder="Rekomendasi item, spesifikasi barang..."
                    value={surveyForm.rekomendasi}
                    onChange={(e) => setSurveyForm({ ...surveyForm, rekomendasi: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00529C]"
                  ></textarea>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Rekomendasi Nominal Survei (Rp)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={surveyForm.nominal_rekomendasi}
                    onChange={(e) => setSurveyForm({ ...surveyForm, nominal_rekomendasi: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#00529C]"
                  />
                </div>

                <label htmlFor="putaran_baru" className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white cursor-pointer hover:bg-slate-50 transition-colors">
                  <input
                    type="checkbox"
                    id="putaran_baru"
                    checked={surveyForm.putaran_baru}
                    onChange={(e) => setSurveyForm({ ...surveyForm, putaran_baru: e.target.checked })}
                    className="rounded text-[#00529C] w-4 h-4"
                  />
                  <span className="text-xs font-medium text-slate-700">
                    Jadwalkan sebagai <strong>Survei Ulang (Putaran Baru)</strong>
                  </span>
                </label>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-200/80">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003B73] disabled:opacity-50 transition-colors shadow-sm"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Data Survei'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: SURAT PERSETUJUAN & NOMINAL FINAL (FR-05 & FR-06) */}
        {activeTab === 'persetujuan' && (
          <form onSubmit={handleSaveApproval} className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Penetapan Nominal Final &amp; Surat Persetujuan (FR-05)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Berdasarkan hasil survei, Admin mencatat nominal yang disetujui secara resmi beserta nomor Surat Persetujuan Bantuan.
              </p>
            </div>

            {p.approval && (
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-emerald-900">Surat Persetujuan Bantuan</div>
                  <div className="text-emerald-700 mt-0.5">
                    No: <strong>{p.approval.nomor_surat}</strong> &bull; Tgl: {p.approval.tanggal_surat} &bull; Oleh: {p.approval.pejabat_penetap}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-emerald-800">{formatRupiah(p.approval.nominal_final)}</div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal Final Disetujui (Rp) *</label>
                <input
                  type="number"
                  required
                  placeholder="0"
                  value={approvalForm.nominal_final}
                  onChange={(e) => setApprovalForm({ ...approvalForm, nominal_final: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor Surat Persetujuan *</label>
                <input
                  type="text"
                  required
                  value={approvalForm.nomor_surat}
                  onChange={(e) => setApprovalForm({ ...approvalForm, nomor_surat: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Surat Persetujuan *</label>
                <input
                  type="date"
                  required
                  value={approvalForm.tanggal_surat}
                  onChange={(e) => setApprovalForm({ ...approvalForm, tanggal_surat: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pejabat Penetap</label>
                <input
                  type="text"
                  value={approvalForm.pejabat_penetap}
                  onChange={(e) => setApprovalForm({ ...approvalForm, pejabat_penetap: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 rounded-lg bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] disabled:opacity-50"
              >
                {submitting ? 'Menyimpan...' : 'Simpan Surat Persetujuan'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 5: BERKAS SPB & GDRIVE KOPERASI (FR-06) */}
        {activeTab === 'spb' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Checklist Berkas SPB &amp; Surat Perintah Bayar (FR-06)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Syarat SPB (KTP, Invoice, Kuitansi, Rekening Bank) wajib diverifikasi lengkap sebelum Surat Perintah Bayar (SPB) dapat diterbitkan ke loket transfer/koperasi.
              </p>
            </div>

            {/* Checklist Syarat SPB */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 uppercase">Checklist Berkas Wajib SPB</span>
                <div className="flex flex-wrap items-center gap-2">
                  {spbItems.length > 0 && spbItems.every((i) => i.status === 'lengkap') && (
                    <button
                      type="button"
                      onClick={() => downloadSpbDocument({ ...p, ...bankForm }, spbForm)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 shadow-sm transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">print</span>
                      Unduh / Cetak SPB
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleSaveSpbRequirements}
                    disabled={submitting}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-medium hover:bg-slate-900"
                  >
                    Simpan Verifikasi Berkas
                  </button>
                </div>
              </div>

              {spbItems.map((item, idx) => {
                const isRekeningItem = item.nama_syarat?.toLowerCase().includes('rekening');
                return (
                <div key={item.id || idx} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="font-semibold text-xs text-slate-800 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span>{item.nama_syarat}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <select
                        value={item.status}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSpbItems((prev) =>
                            prev.map((it, i) => (it.id === item.id || (!it.id && i === idx) ? { ...it, status: val } : it))
                          );
                        }}
                        className={`px-2.5 py-1.5 rounded text-xs font-semibold border ${
                          item.status === 'lengkap'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-amber-50 text-amber-800 border-amber-300'
                        }`}
                      >
                        <option value="lengkap">Lengkap / Terverifikasi</option>
                        <option value="belum_lengkap">Belum Lengkap</option>
                        <option value="perlu_perbaikan">Perlu Perbaikan</option>
                      </select>

                      <input
                        type="text"
                        placeholder="Catatan..."
                        value={item.catatan || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSpbItems((prev) =>
                            prev.map((it, i) => (it.id === item.id || (!it.id && i === idx) ? { ...it, catatan: val } : it))
                          );
                        }}
                        className="px-3 py-1.5 rounded border border-slate-200 text-xs w-full sm:w-64 bg-white"
                      />
                    </div>
                  </div>

                  {isRekeningItem && item.status === 'lengkap' && (
                    <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-3 bg-white p-3 rounded-lg border border-emerald-200/70">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">Nama Bank</label>
                        <input
                          type="text"
                          placeholder="Contoh: BRI / BNI / Mandiri"
                          value={bankForm.nama_bank}
                          onChange={(e) => setBankForm({ ...bankForm, nama_bank: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#00529C]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">Nomor Rekening</label>
                        <input
                          type="text"
                          placeholder="Contoh: 0123-01-000456-50-1"
                          value={bankForm.nomor_rekening}
                          onChange={(e) => setBankForm({ ...bankForm, nomor_rekening: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs font-mono bg-white focus:outline-none focus:border-[#00529C]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">Nama Rekening</label>
                        <input
                          type="text"
                          placeholder={p.nama_pengaju || 'Nama pemilik rekening'}
                          value={bankForm.nama_rekening}
                          onChange={(e) => setBankForm({ ...bankForm, nama_rekening: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#00529C]"
                        />
                      </div>
                    </div>
                  )}
                </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 6: GDRIVE KOPERASI */}
        {activeTab === 'gdrive' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Penerbitan SPB &amp; Pengarsipan GDrive Koperasi</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Terbitkan Surat Perintah Bayar (SPB) dan simpan tautan folder arsip Google Drive Koperasi sebagai prasyarat transfer dana.
              </p>
            </div>

            {!p.transfer_order ? (
              <form onSubmit={handleSaveSpbOrder} className="p-5 rounded-xl border border-purple-100 bg-purple-50/30 space-y-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Penerbitan SPB &amp; Arsip GDrive Koperasi
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor SPB *</label>
                    <input
                      type="text"
                      required
                      value={spbForm.nomor_spb}
                      onChange={(e) => setSpbForm({ ...spbForm, nomor_spb: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal SPB *</label>
                    <input
                      type="date"
                      required
                      value={spbForm.tanggal_spb}
                      onChange={(e) => setSpbForm({ ...spbForm, tanggal_spb: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="gdrive_archived"
                    checked={spbForm.gdrive_archived}
                    onChange={(e) => setSpbForm({ ...spbForm, gdrive_archived: e.target.checked })}
                    className="rounded text-[#00529C]"
                  />
                  <label htmlFor="gdrive_archived" className="text-xs text-slate-700">
                    Tandai sudah diarsipkan ke <strong>GDrive Koperasi</strong> (Prasyarat Transfer)
                  </label>
                </div>

                {spbForm.gdrive_archived && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tautan / Referensi Folder GDrive</label>
                    <input
                      type="text"
                      placeholder="https://drive.google.com/..."
                      value={spbForm.gdrive_reference}
                      onChange={(e) => setSpbForm({ ...spbForm, gdrive_reference: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-lg bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] disabled:opacity-50"
                  >
                    {submitting ? 'Menyimpan...' : 'Simpan & Terbitkan SPB'}
                  </button>
                </div>
              </form>
            ) : p.transfer_order.gdrive_archived ? (
              <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-2 text-xs">
                <div className="font-bold text-emerald-900 flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-[20px] text-emerald-600">check_circle</span>
                  Sudah Diarsipkan di GDrive Koperasi
                </div>
                <div className="text-emerald-800">
                  No. SPB: <strong className="font-mono">{p.transfer_order.nomor_spb}</strong>
                </div>
                {p.transfer_order.gdrive_reference && (
                  <div className="pt-1">
                    {p.transfer_order.gdrive_reference.startsWith('http') ? (
                      <a
                        href={p.transfer_order.gdrive_reference}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">folder</span>
                        Buka Folder Google Drive
                        <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                      </a>
                    ) : (
                      <span className="text-slate-700 font-medium">Referensi: {p.transfer_order.gdrive_reference}</span>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSubmitting(true);
                  setMessage({ type: '', text: '' });
                  try {
                    const res = await tjslAdminService.recordKoperasiArchive(id, {
                      gdrive_reference: spbForm.gdrive_reference,
                    });
                    if (res?.success) {
                      setMessage({ type: 'success', text: res.message || 'Arsip GDrive Koperasi berhasil disimpan.' });
                      await loadDetail();
                    }
                  } catch (err) {
                    setMessage({ type: 'error', text: err?.response?.data?.message || 'Gagal menyimpan arsip GDrive.' });
                  } finally {
                    setSubmitting(false);
                  }
                }}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Tautan / Referensi Folder GDrive Koperasi *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="https://drive.google.com/..."
                    value={spbForm.gdrive_reference}
                    onChange={(e) => setSpbForm({ ...spbForm, gdrive_reference: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#00529C]"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-xl bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003B73] disabled:opacity-50"
                  >
                    {submitting ? 'Menyimpan...' : 'Simpan Arsip GDrive'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 6: REALISASI TRANSFER (FR-07) */}
        {activeTab === 'transfer' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Realisasi &amp; Konfirmasi Transfer (FR-07)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pencatatan realisasi transfer dana bantuan kepada pemohon, nomor referensi transaksi bank, atau kendala transfer.
              </p>
            </div>

            {/* Riwayat Upaya Transfer */}
            {p.transfer_order?.transfer_records && p.transfer_order.transfer_records.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase">Riwayat Upaya Transfer</h4>
                {p.transfer_order.transfer_records.map((tr) => (
                  <div key={tr.id} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-slate-900">
                        {formatRupiah(tr.nominal_aktual)} &bull; Ref: {tr.referensi || '-'}
                      </div>
                      <div className="text-slate-500 text-[11px] mt-0.5">
                        Tgl: {tr.tanggal} {tr.catatan_kendala && `(${tr.catatan_kendala})`}
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        tr.status === 'terkonfirmasi'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {tr.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Form Catat Transfer */}
            <form onSubmit={handleSaveTransfer} className="p-5 rounded-xl border border-emerald-100 bg-emerald-50/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Catat Konfirmasi Transfer
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status Realisasi *</label>
                  <select
                    value={transferForm.status}
                    onChange={(e) => setTransferForm({ ...transferForm, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-semibold"
                  >
                    <option value="terkonfirmasi">Terkonfirmasi (Berhasil)</option>
                    <option value="tertunda">Tertunda</option>
                    <option value="gagal">Gagal Transfer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Transfer *</label>
                  <input
                    type="date"
                    required
                    value={transferForm.tanggal}
                    onChange={(e) => setTransferForm({ ...transferForm, tanggal: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal Aktual (Rp) *</label>
                  <input
                    type="number"
                    required
                    value={transferForm.nominal_aktual}
                    onChange={(e) => setTransferForm({ ...transferForm, nominal_aktual: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nomor Referensi Bank / No. Bukti</label>
                  <input
                    type="text"
                    placeholder="TRF-BNI-123456789..."
                    value={transferForm.referensi}
                    onChange={(e) => setTransferForm({ ...transferForm, referensi: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan / Kendala (Bila Ada)</label>
                  <input
                    type="text"
                    placeholder="Keterangan..."
                    value={transferForm.catatan_kendala}
                    onChange={(e) => setTransferForm({ ...transferForm, catatan_kendala: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Realisasi Transfer'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 7: RIWAYAT & AUDIT TRAIL (FR-10) */}
        {activeTab === 'riwayat' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Riwayat Perubahan Status &amp; Audit Trail (FR-10)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Mencatat siapa yang menangani proposal dan kapan setiap tahapan berubah.
              </p>
            </div>

            <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 pt-2">
              {p.status_histories && p.status_histories.length > 0 ? (
                p.status_histories.map((hist) => (
                  <div key={hist.id} className="relative pl-6">
                    <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#00529C] ring-4 ring-white"></span>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                      <span className="font-bold text-slate-900">{hist.status_sesudah}</span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(hist.created_at).toLocaleString('id-ID')} &bull; Oleh: {hist.changed_by_name || 'Admin'}
                      </span>
                    </div>
                    {hist.catatan_internal && (
                      <div className="text-xs text-slate-600 mt-1">
                        <strong>Internal:</strong> {hist.catatan_internal}
                      </div>
                    )}
                    {hist.catatan_publik && (
                      <div className="text-[11px] text-slate-500 italic mt-0.5">
                        <strong>Publik:</strong> "{hist.catatan_publik}"
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="pl-6 text-xs text-slate-400">Belum ada catatan riwayat.</div>
              )}
            </div>
          </div>
        )}
      </div>
      </div>

      <SuccessPopupModal popup={successPopup} onClose={() => setSuccessPopup(null)} />
    </div>
  );
}
