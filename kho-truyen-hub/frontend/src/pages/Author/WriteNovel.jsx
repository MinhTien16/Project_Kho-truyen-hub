import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import novelApi from '../../services/novelApi';
import axiosClient from '../../services/axiosClient';
import useAuthStore from '../../store/authStore';
import RichTextEditor from '../../components/common/RichTextEditor';

/**
 * WriteNovel - Giao diện viết truyện mới / chỉnh sửa truyện
 * Có bộ công cụ soạn thảo văn bản cơ bản
 * Tự động điền tên tác giả
 * Chọn thể loại từ dropdown
 */
const WriteNovel = () => {
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cover_image: '',
    category: '',
    genre_id: '',
  });
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Lấy danh sách thể loại
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await axiosClient.get('/admin/genres');
        setGenres(res.data.data || res.data || []);
      } catch (e) {
        console.error('Lỗi lấy thể loại:', e);
      }
    };
    fetchGenres();
  }, []);

  // Nếu đang sửa, load dữ liệu truyện
  useEffect(() => {
    if (editId) {
      const fetchNovel = async () => {
        try {
          const response = await novelApi.getById(editId);
          const n = response.data.data || response.data;
          setFormData({
            title: n.title,
            description: n.description || '',
            cover_image: n.cover_image || '',
            category: n.category || '',
            genre_id: n.genre_id || '',
          });
        } catch (err) {
          setError('Không thể tải thông tin truyện để sửa.');
        }
      };
      fetchNovel();
    }
  }, [editId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        cover_image: formData.cover_image,
        category: formData.category,
        genre_id: formData.genre_id ? parseInt(formData.genre_id) : null,
      };

      if (editId) {
        await novelApi.update(editId, payload);
        alert('Cập nhật truyện thành công!');
      } else {
        await novelApi.create(payload);
        alert('Đăng truyện mới thành công!');
      }
      navigate('/author/novels');
    } catch (err) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  // Nút toolbar editor
  const ToolbarButton = ({ onClick, title, children, active }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`px-2.5 py-1.5 rounded text-sm font-medium transition-colors ${
        active ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
          ← Quay lại
        </button>
        <h2 className="text-3xl font-bold text-gray-800">{editId ? '✏️ Chỉnh sửa truyện' : '📝 Viết truyện mới'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-200">{error}</div>}

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">
          {/* Tên truyện */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">📕 Tên truyện <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-lg"
              placeholder="Nhập tên truyện của bạn..."
              required
            />
          </div>

          {/* Tác giả (Tự động) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">✍️ Tác giả</label>
            <input
              type="text"
              value={user?.username || user?.email || 'Chưa đăng nhập'}
              disabled
              className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-600 cursor-not-allowed"
            />
            <p className="text-xs text-gray-400 mt-1">Tên tác giả được tự động lấy từ tài khoản của bạn</p>
          </div>

          {/* Thể loại */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">🏷️ Thể loại <span className="text-red-500">*</span></label>
            <select
              value={formData.genre_id}
              onChange={(e) => {
                const selectedGenreId = e.target.value;
                const selectedGenre = genres.find(g => g.id.toString() === selectedGenreId);
                setFormData({
                  ...formData,
                  genre_id: selectedGenreId,
                  category: selectedGenre ? selectedGenre.name : '',
                });
              }}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
              required
            >
              <option value="">-- Chọn thể loại --</option>
              {genres.map(g => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>

          {/* Ảnh bìa */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">🖼️ Ảnh bìa (URL)</label>
            <input
              type="url"
              value={formData.cover_image}
              onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              placeholder="https://example.com/image.jpg"
            />
            {formData.cover_image && (
              <div className="mt-3">
                <img src={formData.cover_image} alt="Preview" className="w-28 h-40 object-cover rounded-lg shadow-md border" onError={(e) => e.target.style.display = 'none'} />
              </div>
            )}
          </div>
        </div>

        {/* Trình soạn thảo văn bản */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">📝 Nội dung / Mô tả truyện</label>
          <RichTextEditor
            value={formData.description}
            onChange={(html) => setFormData(prev => ({ ...prev, description: html }))}
            placeholder="Nhập nội dung tóm tắt hoặc giới thiệu truyện tại đây..."
          />
        </div>

        {/* Nút submit */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-10 py-3 text-white font-bold rounded-xl shadow-md transition-all ${
              loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg'
            }`}
          >
            {loading ? 'Đang xử lý...' : (editId ? '💾 Lưu thay đổi' : '🚀 Đăng bài')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WriteNovel;
