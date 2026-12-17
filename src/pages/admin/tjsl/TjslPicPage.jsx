import React, { useCallback, useEffect, useState } from 'react';
import { Check, Pencil, Plus, Trash2, Users, X } from 'lucide-react';
import { internalProgramService } from '../../../services/internalProgramService';
import { ConfirmDeleteModal, SuccessPopupModal } from '../../../components/admin/tjsl/TjslActionModals';

const EMPTY_PIC = { nama: '', jabatan: '', aktif: true };

export default function TjslPicPage() {
  const [pics, setPics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PIC);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [successPopup, setSuccessPopup] = useState(null);

  const loadPics = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await internalProgramService.getPics();
      if (res?.success) {
        setPics(res.data || []);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Gagal memuat daftar PIC.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPics();
  }, [loadPics]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_PIC);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      nama: item.nama || '',
      jabatan: item.jabatan || '',
      aktif: Boolean(item.aktif),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const isEditing = Boolean(editing);
      const savedName = form.nama;
      if (isEditing) {
        await internalProgramService.updatePic(editing.id, form);
      } else {
        await internalProgramService.createPic(form);
      }
      setModalOpen(false);
      await loadPics();
      setSuccessPopup({
        title: isEditing ? 'Data PIC Diperbarui' : 'Data PIC Disimpan',
        message: isEditing
          ? `Perubahan pada PIC "${savedName}" berhasil disimpan.`
          : `PIC baru "${savedName}" berhasil disimpan.`,
      });
    } catch (err) {
      alert(err?.response?.data?.message || 'Gagal menyimpan data PIC.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleAktif = async (item) => {
    try {
      await internalProgramService.updatePic(item.id, {
        nama: item.nama,
        jabatan: item.jabatan || '',
        aktif: !item.aktif,
      });
      await loadPics();
    } catch (err) {
      alert(err?.response?.data?.message || 'Gagal mengubah status PIC.');
    }
  };

  const handleDelete = (item) => {
    setDeleteTarget(item);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await internalProgramService.deletePic(deleteTarget.id);
      setDeleteTarget(null);
      await loadPics();
    } catch (err) {
      alert(err?.response?.data?.message || 'Gagal menghapus PIC.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-blue-50 text-[#165DFF]">
            <Users className="size-3.5" />
            Pengaturan Master PIC
          </span>
          <h1 className="text-lg sm:text-2xl font-bold text-slate-900 mt-1.5 sm:mt-2">Daftar Nama PIC Program TJSL</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Nama PIC yang aktif di sini akan muncul sebagai pilihan saat menambah atau mengedit Program TJSL.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#165DFF] hover:bg-[#0E4BD9] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Plus className="size-4" />
          Tambah PIC
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left table-fixed">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="w-8 sm:w-16 py-2.5 sm:py-3.5 pl-3 sm:pl-6 pr-1 sm:pr-3 font-semibold text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider">
                  No
                </th>
                <th className="w-[26%] sm:w-1/4 py-2.5 sm:py-3.5 px-1.5 sm:px-3 font-semibold text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider">
                  Nama PIC
                </th>
                <th className="py-2.5 sm:py-3.5 px-1.5 sm:px-3 font-semibold text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider">
                  Keterangan
                </th>
                <th className="w-[74px] sm:w-32 py-2.5 sm:py-3.5 px-1 sm:px-3 font-semibold text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="w-[58px] sm:w-28 py-2.5 sm:py-3.5 pl-1 sm:pl-3 pr-3 sm:pr-6 text-right font-semibold text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 sm:py-12 text-center text-xs sm:text-sm text-slate-500">
                    Memuat daftar PIC...
                  </td>
                </tr>
              ) : pics.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 sm:py-12 text-center text-xs sm:text-sm text-slate-500">
                    Belum ada data PIC.
                  </td>
                </tr>
              ) : (
                pics.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2.5 sm:py-3.5 pl-3 sm:pl-6 pr-1 sm:pr-3 text-[11px] sm:text-xs text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-3 font-semibold text-xs sm:text-sm text-slate-900 truncate">
                      {item.nama}
                    </td>
                    <td className="py-2.5 sm:py-3.5 px-1.5 sm:px-3 text-[11px] sm:text-xs text-slate-600 truncate">
                      {item.jabatan || '—'}
                    </td>
                    <td className="py-2.5 sm:py-3.5 px-1 sm:px-3">
                      <button
                        type="button"
                        onClick={() => handleToggleAktif(item)}
                        className={`inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold border cursor-pointer transition-colors ${
                          item.aktif
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {item.aktif && <Check className="size-2.5 sm:size-3" />}
                        {item.aktif ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </td>
                    <td className="py-2.5 sm:py-3.5 pl-1 sm:pl-3 pr-3 sm:pr-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-0.5 sm:gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          title="Edit PIC"
                          className="p-1 sm:p-1.5 rounded-lg text-slate-500 hover:text-[#165DFF] hover:bg-blue-50 cursor-pointer"
                        >
                          <Pencil className="size-3.5 sm:size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Hapus PIC"
                          className="p-1 sm:p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="size-3.5 sm:size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-md overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h4 className="font-bold text-lg text-slate-900">
                {editing ? 'Edit PIC' : 'Tambah PIC Baru'}
              </h4>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nama PIC *
                </label>
                <input
                  required
                  type="text"
                  value={form.nama}
                  onChange={(e) => setForm((f) => ({ ...f, nama: e.target.value }))}
                  placeholder="Contoh: Gatra"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Keterangan (Opsional)
                </label>
                <input
                  type="text"
                  value={form.jabatan}
                  onChange={(e) => setForm((f) => ({ ...f, jabatan: e.target.value }))}
                  placeholder="Contoh: Officer CSR / CDO"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#165DFF]/20"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.aktif}
                  onChange={(e) => setForm((f) => ({ ...f, aktif: e.target.checked }))}
                  className="rounded border-slate-300 text-[#165DFF] focus:ring-[#165DFF]"
                />
                Aktif (tampil di pilihan form program)
              </label>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/70 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#165DFF] hover:bg-[#0E4BD9] text-white cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Hapus PIC?"
        message={
          deleteTarget ? (
            <>
              Apakah Anda yakin ingin menghapus PIC{' '}
              <strong className="text-slate-800">&ldquo;{deleteTarget.nama}&rdquo;</strong>?
            </>
          ) : (
            ''
          )
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      <SuccessPopupModal popup={successPopup} onClose={() => setSuccessPopup(null)} />
    </div>
  );
}
