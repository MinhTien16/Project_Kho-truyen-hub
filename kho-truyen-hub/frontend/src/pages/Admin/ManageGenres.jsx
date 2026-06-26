import { useState, useEffect } from 'react';
import { getAllGenres, createGenre, deleteGenre } from '../../services/adminApi';

/**
 * ManageGenres - Trang quản lý thể loại
 * Form thêm mới + Danh sách thể loại dạng card
 */
const ManageGenres = () => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });

  const fetchGenres = async () => {
    try {
      setLoading(true);
      const res = await getAllGenres();
      setGenres(res.data || []);
    } catch (err) {
      setError('Không thể tải danh sách thể loại.');
      console.error('Lỗi tải genres:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert('Vui lòng nhập tên thể loại!');
      return;
    }
    try {
      setSubmitting(true);
      const res = await createGenre(form);
      if (res.data) {
        setGenres([...genres, res.data]);
      } else {
        // Nếu API không trả về genre mới, reload lại
        await fetchGenres();
      }
      setForm({ name: '', description: '' });
      alert('Thêm thể loại thành công!');
    } catch (err) {
      alert('Thêm thất bại: ' + (err.response?.data?.message || 'Lỗi không xác định'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Bạn có chắc muốn xoá thể loại "${name}"?`)) {
      return;
    }
    try {
      await deleteGenre(id);
      setGenres(genres.filter((g) => g._id !== id));
      alert('Đã xoá thể loại thành công!');
    } catch (err) {
      alert('Xoá thất bại: ' + (err.response?.data?.message || 'Lỗi không xác định'));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Đang tải danh sách thể loại...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">🏷️ Quản lý thể loại</h1>
        <p className="text-gray-500 mt-1">Thêm, quản lý các thể loại truyện trong hệ thống</p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form thêm thể loại */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-8">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-rose-100 rounded-lg flex items-center justify-center text-rose-600 text-sm">+</span>
              Thêm thể loại mới
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Tên thể loại <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="VD: Tiên Hiệp, Huyền Huyễn..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none bg-gray-50 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Mô tả
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Mô tả ngắn gọn về thể loại..."
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none bg-gray-50 text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold rounded-lg hover:from-rose-700 hover:to-orange-600 transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {submitting ? '⏳ Đang thêm...' : '➕ Thêm thể loại'}
              </button>
            </form>
          </div>
        </div>

        {/* Danh sách thể loại */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                Danh sách thể loại ({genres.length})
              </h2>
            </div>

            {genres.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {genres.map((genre) => (
                  <div
                    key={genre._id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-rose-200 hover:bg-rose-50/30 transition-all duration-200 group"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm">{genre.name}</h3>
                      {genre.description && (
                        <p className="text-xs text-gray-500 mt-0.5 truncate">{genre.description}</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleDelete(genre._id, genre.name)}
                      className="ml-3 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Xoá thể loại"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <span className="text-4xl block mb-3">🏷️</span>
                <p>Chưa có thể loại nào. Hãy thêm thể loại đầu tiên!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageGenres;
