import { useState, useEffect } from 'react';
import { getAllNovels, deleteNovel } from '../../services/adminApi';

/**
 * ManageNovels - Trang quản lý truyện
 * Hiển thị bảng danh sách truyện với các thông tin chi tiết
 */
const ManageNovels = () => {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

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

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Bạn có chắc muốn xoá truyện "${title}"? Tất cả chương sẽ bị xoá theo!`)) {
      return;
    }
    try {
      await deleteNovel(id);
      setNovels(novels.filter((n) => n._id !== id));
      alert('Đã xoá truyện thành công!');
    } catch (err) {
      alert('Xoá thất bại: ' + (err.response?.data?.message || 'Lỗi không xác định'));
    }
  };

  const filteredNovels = novels.filter(
    (n) =>
      (n.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (n.author?.username || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    const styles = {
      published: { bg: 'bg-green-100 text-green-700 border-green-200', label: 'Đã xuất bản' },
      draft: { bg: 'bg-yellow-100 text-yellow-700 border-yellow-200', label: 'Bản nháp' },
      pending: { bg: 'bg-blue-100 text-blue-700 border-blue-200', label: 'Chờ duyệt' },
      rejected: { bg: 'bg-red-100 text-red-700 border-red-200', label: 'Từ chối' },
    };
    const s = styles[status] || { bg: 'bg-gray-100 text-gray-700 border-gray-200', label: status || 'Không rõ' };
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${s.bg}`}>
        {s.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Đang tải danh sách truyện...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📚 Quản lý truyện</h1>
          <p className="text-gray-500 mt-1">Tổng cộng: {novels.length} truyện</p>
        </div>
        <div>
          <input
            type="text"
            placeholder="🔍 Tìm theo tên truyện, tác giả..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-4 pr-10 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none w-full sm:w-72 bg-white shadow-sm"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tên truyện</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tác giả</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Thể loại</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Lượt xem</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredNovels.length > 0 ? (
                filteredNovels.map((novel, index) => (
                  <tr key={novel._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-400 font-mono">{index + 1}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {novel.coverImage ? (
                          <img
                            src={novel.coverImage}
                            alt={novel.title}
                            className="w-10 h-14 object-cover rounded shadow-sm"
                          />
                        ) : (
                          <div className="w-10 h-14 bg-gradient-to-br from-indigo-400 to-purple-500 rounded shadow-sm flex items-center justify-center text-white text-xs">
                            📖
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-gray-800 text-sm line-clamp-1">{novel.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{novel.chapters?.length || 0} chương</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {novel.author?.username || 'Ẩn danh'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {(novel.genres || []).slice(0, 2).map((g, i) => (
                          <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs font-medium">
                            {typeof g === 'string' ? g : g.name}
                          </span>
                        ))}
                        {(novel.genres || []).length > 2 && (
                          <span className="text-xs text-gray-400">+{novel.genres.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(novel.status)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-right font-mono">
                      {(novel.views || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(novel._id, novel.title)}
                        className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg text-xs font-semibold transition-colors duration-200"
                      >
                        🗑️ Xoá
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-400">
                    {searchTerm ? 'Không tìm thấy truyện phù hợp.' : 'Chưa có truyện nào.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageNovels;
