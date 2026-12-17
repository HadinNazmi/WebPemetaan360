import { apiClient } from './api';

export const internalProgramService = {
  async getAll(params = {}) {
    const res = await apiClient.get('/admin/tjsl/internal-programs', { params });
    return res.data;
  },

  async create(data) {
    const res = await apiClient.post('/admin/tjsl/internal-programs', data);
    return res.data;
  },

  async update(id, data) {
    const res = await apiClient.patch(`/admin/tjsl/internal-programs/${id}`, data);
    return res.data;
  },

  async remove(id) {
    const res = await apiClient.delete(`/admin/tjsl/internal-programs/${id}`);
    return res.data;
  },

  async updateStep(programId, stepId, data) {
    const res = await apiClient.patch(`/admin/tjsl/internal-programs/${programId}/steps/${stepId}`, data);
    return res.data;
  },

  // Master PIC
  async getPics(params = {}) {
    const res = await apiClient.get('/admin/tjsl/internal-pics', { params });
    return res.data;
  },

  async createPic(data) {
    const res = await apiClient.post('/admin/tjsl/internal-pics', data);
    return res.data;
  },

  async updatePic(id, data) {
    const res = await apiClient.patch(`/admin/tjsl/internal-pics/${id}`, data);
    return res.data;
  },

  async deletePic(id) {
    const res = await apiClient.delete(`/admin/tjsl/internal-pics/${id}`);
    return res.data;
  },
};
