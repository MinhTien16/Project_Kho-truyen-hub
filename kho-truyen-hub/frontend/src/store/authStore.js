import { create } from 'zustand';

/**
 * authStore - Quản lý state xác thực người dùng
 * Lưu trữ thông tin người dùng đang đăng nhập
 */
const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),

  // Đăng nhập - lưu token & user
  login: (user, token) => {
    localStorage.setItem('token', token);
    set({ user, token, isAuthenticated: true });
  },

  // Đăng xuất - xóa token & user
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  // Cập nhật thông tin user
  setUser: (user) => set({ user }),
}));

export default useAuthStore;
