import { useState, useEffect } from 'react';
import { getStats } from '../../services/adminApi';

/**
 * AdminDashboard - Trang tổng quan cho Admin
 * Hiển thị 4 card thống kê chính: Users, Truyện, Chương, Lượt xem
 */
const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalNovels: 0,
    totalChapters: 0,
    totalViews: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await getStats();
        // axiosClient interceptor đã trả về response.data
        // nên res = { success, message, data }
        if (res.data) {
          setStats({
            totalUsers: res.data.totalUsers || 0,
            totalNovels: res.data.totalNovels || 0,
            totalChapters: res.data.totalChapters || 0,
            totalViews: res.data.totalViews || 0,
          });
        }
      } catch (err) {
        setError('Không thể tải thống kê. Vui lòng thử lại.');
        console.error('Lỗi tải stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Tổng người dùng',
      value: stats.totalUsers,
      icon: '👥',
      gradient: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Tổng truyện',
      value: stats.totalNovels,
      icon: '📚',
      gradient: 'from-emerald-500 to-emerald-600',
      bgLight: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      title: 'Tổng chương',
      value: stats.totalChapters,
      icon: '📝',
      gradient: 'from-violet-500 to-violet-600',
      bgLight: 'bg-violet-50',
      textColor: 'text-violet-600',
    },
    {
      title: 'Tổng lượt xem',
      value: stats.totalViews,
      icon: '👁️',
      gradient: 'from-orange-500 to-orange-600',
      bgLight: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📊 Tổng quan hệ thống</h1>
        <p className="text-gray-500 mt-1">Chào mừng bạn đến với bảng điều khiển quản trị</p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200"
          >
            <div className={`h-1.5 bg-gradient-to-r ${card.gradient}`}></div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{card.title}</p>
                  <p className={`text-3xl font-bold mt-2 ${card.textColor}`}>
                    {card.value.toLocaleString()}
                  </p>
                </div>
                <div className={`w-14 h-14 ${card.bgLight} rounded-xl flex items-center justify-center text-2xl`}>
                  {card.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Info */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">🔔 Hoạt động gần đây</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-500 py-2 border-b border-gray-50">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Hệ thống đang hoạt động bình thường
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500 py-2 border-b border-gray-50">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              Chức năng thống kê chi tiết sẽ được cập nhật
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500 py-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
              Theo dõi báo cáo tại mục Báo cáo & Thống kê
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">⚡ Truy cập nhanh</h3>
          <div className="grid grid-cols-2 gap-3">
            <a href="/admin/users" className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors">
              <span className="text-2xl block mb-1">👥</span>
              <span className="text-sm font-medium text-blue-700">Quản lý Users</span>
            </a>
            <a href="/admin/novels" className="p-4 bg-emerald-50 rounded-lg text-center hover:bg-emerald-100 transition-colors">
              <span className="text-2xl block mb-1">📚</span>
              <span className="text-sm font-medium text-emerald-700">Quản lý Truyện</span>
            </a>
            <a href="/admin/genres" className="p-4 bg-violet-50 rounded-lg text-center hover:bg-violet-100 transition-colors">
              <span className="text-2xl block mb-1">🏷️</span>
              <span className="text-sm font-medium text-violet-700">Quản lý Thể loại</span>
            </a>
            <a href="/admin/review" className="p-4 bg-orange-50 rounded-lg text-center hover:bg-orange-100 transition-colors">
              <span className="text-2xl block mb-1">✅</span>
              <span className="text-sm font-medium text-orange-700">Kiểm duyệt</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
