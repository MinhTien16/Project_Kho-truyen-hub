import { useState, useEffect } from 'react';
import { getAllNovels } from '../../services/adminApi';

/**
 * ReviewNovels - Trang kiểm duyệt truyện
 * Hiển thị danh sách truyện để admin duyệt / từ chối
 * Tạm thời hiển thị toàn bộ truyện, sau sẽ filter theo status 'pending'
 */
const ReviewNovels = () => {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, published, rejected

  const fetchNovels = async () => {
    try {
      setLoading(true);
      const res = await getAllNovels();
      setNovels(res.data || []);
    } catch (err) {
      setError('Không thể tải danh sách truyện.');
      console.error('Lỗi tải novels:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNovels();
  }, []);

  const handleApprove = (novel) => {
    alert(`✅ Đã duyệt truyện "${novel.title}"!\n\n(Chức năng sẽ được kết nối API sau)`);
  };

  const handleReject = (novel) => {
    alert(`❌ Đã từ chối truyện "${novel.title}"!\n\n(Chức năng sẽ được kết nối API sau)`);
  };

  const getStatusInfo = (status) => {
    const map = {
      published: { label: 'Đã xuất bản', color: 'bg-green-100 text-green-700 border-green-200', dot: 'bg-green-400' },
      draft: { label: 'Bản nháp', color: 'bg-yellow-100 text-yellow-700 border-yellow-200', dot: 'bg-yellow-400' },
      pending: { label: 'Chờ duyệt', color: 'bg-blue-100 text-blue-700 border-blue-200', dot: 'bg-blue-400' },
      rejected: { label: 'Từ chối', color: 'bg-red-100 text-red-700 border-red-200', dot: 'bg-red-400' },
    };
    return map[status] || { label: status || 'Không rõ', color: 'bg-gray-100 text-gray-700 border-gray-200', dot: 'bg-gray-400' };
  };

  const filteredNovels = filter === 'all' ? novels : novels.filter((n) => n.status === filter);

  const filterTabs = [
    { key: 'all', label: 'Tất cả', count: novels.length },
    { key: 'pending', label: 'Chờ duyệt', count: novels.filter((n) => n.status === 'pending').length },
    { key: 'published', label: 'Đã duyệt', count: novels.filter((n) => n.status === 'published').length },
    { key: 'rejected', label: 'Từ chối', count: novels.filter((n) => n.status === 'rejected').length },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Đang tải danh sách kiểm duyệt...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">✅ Kiểm duyệt truyện</h1>
        <p className="text-gray-500 mt-1">Duyệt hoặc từ chối truyện được đăng bởi tác giả</p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === tab.key
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {tab.label}
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
              filter === tab.key ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Novel Cards */}
      {filteredNovels.length > 0 ? (
        <div className="space-y-4">
          {filteredNovels.map((novel) => {
            const statusInfo = getStatusInfo(novel.status);
            return (
              <div
                key={novel._id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Cover */}
                  <div className="flex-shrink-0">
                    {novel.coverImage ? (
                      <img
                        src={novel.coverImage}
                        alt={novel.title}
                        className="w-20 h-28 object-cover rounded-lg shadow-sm"
                      />
                    ) : (
                      <div className="w-20 h-28 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg shadow-sm flex items-center justify-center text-white text-2xl">
                        📖
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{novel.title}</h3>
                        <p className="text-sm text-gray-500 mt-0.5">
                          Tác giả: <span className="font-medium text-gray-700">{novel.author?.username || 'Ẩn danh'}</span>
                        </p>
                      </div>
                      <span className={`flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 ${statusInfo.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
                        {statusInfo.label}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {novel.description || 'Chưa có mô tả.'}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-400">
                      {(novel.genres || []).slice(0, 3).map((g, i) => (
                        <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded font-medium">
                          {typeof g === 'string' ? g : g.name}
                        </span>
                      ))}
                      <span>📝 {novel.chapters?.length || 0} chương</span>
                      <span>👁️ {(novel.views || 0).toLocaleString()} lượt xem</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col gap-2 flex-shrink-0 sm:justify-center">
                    <button
                      onClick={() => handleApprove(novel)}
                      className="flex-1 sm:flex-none px-4 py-2 bg-green-50 text-green-700 hover:bg-green-600 hover:text-white rounded-lg text-sm font-semibold transition-colors duration-200"
                    >
                      ✅ Duyệt
                    </button>
                    <button
                      onClick={() => handleReject(novel)}
                      className="flex-1 sm:flex-none px-4 py-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg text-sm font-semibold transition-colors duration-200"
                    >
                      ❌ Từ chối
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <span className="text-5xl block mb-4">🎉</span>
          <h3 className="text-lg font-bold text-gray-700">Không có truyện nào</h3>
          <p className="text-gray-400 mt-1">
            {filter === 'pending'
              ? 'Tất cả truyện đã được kiểm duyệt!'
              : 'Chưa có truyện nào trong danh sách.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default ReviewNovels;
