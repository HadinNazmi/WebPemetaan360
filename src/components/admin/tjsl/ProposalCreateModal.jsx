import React, { useState } from 'react';
import { tjslAdminService } from '../../../services/tjslAdminService';

export default function ProposalCreateModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    nomor_agenda: `AGD/${new Date().getFullYear()}/TJSL/${String(Math.floor(Math.random() * 900) + 100)}`,
    judul: '',
    perihal: '',
    nama_pengaju: '',
    kontak_pengaju: '',
    alamat: '',
    tanggal_terima: new Date().toISOString().split('T')[0],
    referensi_arsip: 'RAK-A-01',
    nominal_usulan: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await tjslAdminService.createProposal({
        ...formData,
        nominal_usulan: formData.nominal_usulan ? Number(formData.nominal_usulan) : 0,
      });

      if (res?.success && res.data) {
        onSuccess(res.data);
        onClose();
      } else {
        setError(res?.message || 'Gagal menyimpan proposal baru.');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Terjadi kesalahan saat mencatat hardfile proposal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#00529C]/10 text-[#00529C] rounded-lg">
              <span className="material-symbols-outlined text-[20px]">post_add</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Penerimaan Hardfile Proposal (FR-01)</h2>
              <p className="text-[11px] text-slate-500">Pencatatan nomor agenda fisik dan data awal pemohon di loket</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nomor Agenda Internal <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nomor_agenda"
                required
                value={formData.nomor_agenda}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono text-xs focus:outline-none focus:border-[#00529C]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Tanggal Penerimaan Fisik <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                name="tanggal_terima"
                required
                value={formData.tanggal_terima}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Judul Proposal <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="judul"
              required
              placeholder="Contoh: Permohonan Bantuan Mesin Pengolah Sampah Organik..."
              value={formData.judul}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Perihal / Keterangan Kebutuhan
            </label>
            <input
              type="text"
              name="perihal"
              placeholder="Contoh: Pengadaan 2 unit toren penampungan air bersih..."
              value={formData.perihal}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nama Pemohon / Kelompok Masyarakat <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nama_pengaju"
                required
                placeholder="Contoh: BKM Musholla Al-Ikhlas (Ust. Ridwan)"
                value={formData.nama_pengaju}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nomor WhatsApp Aktif <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="kontak_pengaju"
                required
                placeholder="Contoh: 081234567890 (digunakan untuk notifikasi & draf WA)"
                value={formData.kontak_pengaju}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Alamat Lengkap / Lokasi <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="alamat"
              required
              rows="2"
              placeholder="Contoh: Jl. Soekarno Hatta No. 12, Kel. Bukit Datuk, Kec. Dumai Selatan"
              value={formData.alamat}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Estimasi Usulan Bantuan (Rp)
              </label>
              <input
                type="number"
                name="nominal_usulan"
                placeholder="0"
                value={formData.nominal_usulan}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Lokasi / Kode Rak Arsip Fisik
              </label>
              <input
                type="text"
                name="referensi_arsip"
                placeholder="Contoh: RAK-B-04 / BINDER-2026-XI"
                value={formData.referensi_arsip}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#00529C]"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-[#00529C] text-white font-semibold hover:bg-[#003B73] transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              {loading && <span className="material-symbols-outlined text-[16px] animate-spin">sync</span>}
              <span>Simpan Proposal</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
