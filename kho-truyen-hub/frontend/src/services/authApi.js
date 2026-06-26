import axiosClient from './axiosClient';

/**
 * authApi - Các API liên quan đến xác thực
 */
const authApi = {
  login: (data) => axiosClient.post('/auth/login', data),
  register: (data) => axiosClient.post('/auth/register', data),
  getProfile: () => axiosClient.get('/auth/profile'),
};

export default authApi;
