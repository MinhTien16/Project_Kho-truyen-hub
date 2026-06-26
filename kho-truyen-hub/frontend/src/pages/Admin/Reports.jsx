import { useState, useEffect } from 'react';
import { getStats } from '../../services/adminApi';

/**
 * Reports - Trang báo cáo và thống kê chi tiết
 * Hiển thị thống kê tổng hợp và placeholder cho tính năng mở rộng
 */
const Reports = () => {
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
        if (res.data) {
          setStats({
            totalUsers: res.data.totalUsers || 0,
            totalNovels: res.data.totalNovels || 0,
            totalChapters: res.data.totalChapters || 0,
            totalViews: res.data.totalViews || 0,
          });
        }
      } catch (err) {
        setError('Không thể tải thống kê.');
        console.error('Lỗi tải stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Tính tỷ lệ trung bình
  const avgChaptersPerNovel = stats.totalNovels > 0
    ? (stats.totalChapters / stats.totalNovels).toFixed(1)
    : 0;
  const avgViewsPerNovel = stats.totalNovels > 0
    ? Math.round(stats.totalViews / stats.totalNovels)
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Đang tải báo cáo...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📈 Báo cáo & Thống kê</h1>
        <p className="text-gray-500 mt-1">Tổng hợp dữ liệu và phân tích hệ thống</p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center">
          <p className="text-3xl font-bold text-blue-600">{stats.totalUsers.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Người dùng</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center">
          <p className="text-3xl font-bold text-emerald-600">{stats.totalNovels.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Truyện</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center">
          <p className="text-3xl font-bold text-violet-600">{stats.totalChapters.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Chương</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 text-center">
          <p className="text-3xl font-bold text-orange-600">{stats.totalViews.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Lượt xem</p>
        </div>
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Phân tích nội dung */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-5">📊 Phân tích nội dung</h3>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-600 font-medium">Trung bình chương / truyện</span>
                <span className="font-bold text-violet-600">{avgChaptersPerNovel}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-violet-500 to-violet-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(avgChaptersPerNovel * 2, 100)}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-600 font-medium">Trung bình lượt xem / truyện</span>
                <span className="font-bold text-orange-600">{avgViewsPerNovel.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-orange-500 to-orange-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(avgViewsPerNovel / 10, 100)}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-600 font-medium">Tỷ lệ truyện / người dùng</span>
                <span className="font-bold text-emerald-600">
                  {stats.totalUsers > 0 ? (stats.totalNovels / stats.totalUsers).toFixed(2) : 0}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2.5 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      stats.totalUsers > 0 ? (stats.totalNovels / stats.totalUsers) * 50 : 0,
                      100
                    )}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tổng quan hệ thống */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-5">🖥️ Tổng quan hệ thống</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <span className="text-sm text-gray-600">Trạng thái hệ thống</span>
              <span className="flex items-center gap-2 text-sm font-semibold text-green-600">
                <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
                Hoạt động
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <span className="text-sm text-gray-600">Tổng dung lượng nội dung</span>
              <span className="text-sm font-semibold text-gray-800">
                ~{(stats.totalChapters * 0.05).toFixed(1)} MB
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <span className="text-sm text-gray-600">Tỷ lệ tăng trưởng</span>
              <span className="text-sm font-semibold text-blue-600">Đang thu thập dữ liệu</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-gray-600">Cập nhật lần cuối</span>
              <span className="text-sm font-semibold text-gray-800">
                {new Date().toLocaleDateString('vi-VN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Placeholder Future Features */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 text-white">
        <div className="flex items-start gap-4">
          <span className="text-4xl">🚀</span>
          <div>
            <h3 className="text-xl font-bold mb-2">Tính năng báo cáo nâng cao - Sắp ra mắt</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Chúng tôi đang phát triển các tính năng báo cáo và thống kê chi tiết hơn cho admin, bao gồm:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full"></span>
                Biểu đồ tăng trưởng người dùng theo tháng
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                Top truyện được đọc nhiều nhất
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                Phân tích thể loại phổ biến
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                Xuất báo cáo PDF/Excel
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                Thống kê hoạt động tác giả
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                Dashboard real-time
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
