import axiosClient from './axiosClient';

/**
 * novelApi - Các API liên quan đến truyện (CRUD) và chương truyện (Chapters)
 */
const novelApi = {
  // === TRUYỆN ===
  getAll: (params) => axiosClient.get('/novels', { params }),
  getById: (id) => axiosClient.get(`/novels/${id}`),
  create: (data) => axiosClient.post('/novels', data),
  update: (id, data) => axiosClient.put(`/novels/${id}`, data),
  delete: (id) => axiosClient.delete(`/novels/${id}`),

  // === CHƯƠNG TRUYỆN (CHAPTERS) ===
  getChapters: (novelId) => axiosClient.get(`/novels/${novelId}/chapters`),
  getChapterById: (novelId, chapterId) => axiosClient.get(`/novels/${novelId}/chapters/${chapterId}`),
  createChapter: (novelId, data) => axiosClient.post(`/novels/${novelId}/chapters`, data),
  updateChapter: (novelId, chapterId, data) => axiosClient.put(`/novels/${novelId}/chapters/${chapterId}`, data),
  deleteChapter: (novelId, chapterId) => axiosClient.delete(`/novels/${novelId}/chapters/${chapterId}`),
};

export default novelApi;

