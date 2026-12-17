import { apiClient } from './api';

export const tjslAdminService = {
  // 1. Dashboard Overview Stats & Antrean Tertahan
  async getDashboardStats() {
    const res = await apiClient.get('/admin/tjsl/stats');
    return res.data;
  },

  // 2. Daftar Proposal Non Program (dengan filter pencarian & pagination)
  async getProposals(params = {}) {
    const res = await apiClient.get('/admin/tjsl/proposals', { params });
    return res.data;
  },

  // 3. Detail Proposal Lengkap (dengan relasi, checklist, & WA draft)
  async getProposalDetail(id) {
    const res = await apiClient.get(`/admin/tjsl/proposals/${id}`);
    return res.data;
  },

  // 4. FR-01: Penerimaan Hardfile Proposal Baru
  async createProposal(data) {
    const res = await apiClient.post('/admin/tjsl/proposals', data);
    return res.data;
  },

  // 5. FR-02 & FR-12: Update Hasil Pemeriksaan Berkas Awal
  async updateInitialRequirements(id, items) {
    const res = await apiClient.patch(`/admin/tjsl/proposals/${id}/syarat-awal`, { items });
    return res.data;
  },

  // 6. FR-02: Catat Keputusan Pejabat (Officer 1, Officer 2, Manager)
  async recordDecision(id, data) {
    const res = await apiClient.post(`/admin/tjsl/proposals/${id}/keputusan`, data);
    return res.data;
  },

  // 7. FR-04: Penugasan dan Hasil Survei Lokasi
  async recordSurvey(id, data) {
    const res = await apiClient.post(`/admin/tjsl/proposals/${id}/survei`, data);
    return res.data;
  },

  // 8. FR-05 & FR-06: Penetapan Nominal Final & Surat Persetujuan
  async recordApproval(id, data) {
    const res = await apiClient.post(`/admin/tjsl/proposals/${id}/surat-persetujuan`, data);
    return res.data;
  },

  // 9. FR-06: Update Verifikasi Berkas SPB
  async updateSpbRequirements(id, items, bankData = {}) {
    const res = await apiClient.patch(`/admin/tjsl/proposals/${id}/syarat-spb`, { items, ...bankData });
    return res.data;
  },

  // 10. FR-06: Terbitkan SPB (Surat Perintah Bayar)
  async storeSpb(id, data) {
    const res = await apiClient.post(`/admin/tjsl/proposals/${id}/spb`, data);
    return res.data;
  },

  // 11. FR-06: Konfirmasi Pengarsipan GDrive Koperasi
  async recordKoperasiArchive(id, data) {
    const res = await apiClient.post(`/admin/tjsl/proposals/${id}/gdrive-koperasi`, data);
    return res.data;
  },

  // 12. FR-07: Catat Upaya & Realisasi Transfer
  async recordTransfer(id, data) {
    const res = await apiClient.post(`/admin/tjsl/proposals/${id}/realisasi`, data);
    return res.data;
  },
};
