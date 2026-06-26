import axiosClient from './axiosClient';

/**
 * adminApi - Tập hợp các API cho phân hệ Admin
 * Tất cả đều yêu cầu user có role 'admin'
 */

// ==================== THỐNG KÊ ====================
export const getStats = () => axiosClient.get('/admin/stats');

// ==================== QUẢN LÝ USERS ====================
export const getAllUsers = () => axiosClient.get('/admin/users');
export const deleteUser = (id) => axiosClient.delete(`/admin/users/${id}`);

// ==================== QUẢN LÝ THỂ LOẠI ====================
export const getAllGenres = () => axiosClient.get('/admin/genres');
export const createGenre = (data) => axiosClient.post('/admin/genres', data);
export const deleteGenre = (id) => axiosClient.delete(`/admin/genres/${id}`);

// ==================== QUẢN LÝ TRUYỆN ====================
export const getAllNovels = () => axiosClient.get('/admin/novels');
export const deleteNovel = (id) => axiosClient.delete(`/admin/novels/${id}`);
