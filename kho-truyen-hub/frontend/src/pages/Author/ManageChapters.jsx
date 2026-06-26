import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import novelApi from '../../services/novelApi';

/**
 * ManageChapters - Quản lý chương truyện dành cho Tác giả
 */
const ManageChapters = () => {
  const [searchParams] = useSearchParams();
  const novelId = searchParams.get('novelId');
  const navigate = useNavigate();

  const [novel, setNovel] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    if (!novelId) {
      setError('Thiếu ID truyện để quản lý chương.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      // Lấy thông tin truyện
      const novelRes = await novelApi.getById(novelId);
      setNovel(novelRes.data.data || novelRes.data);

      // Lấy danh sách chương
      const chaptersRes = await novelApi.getChapters(novelId);
      setChapters(chaptersRes.data.data || chaptersRes.data || []);
    } catch (err) {
      console.error('Lỗi khi tải dữ liệu chương:', err);
      setError('Không thể tải thông tin chương truyện.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [novelId]);

  const handleDeleteChapter = async (chapterId, title) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa chương "${title}"?`)) {
      return;
    }

    try {
      await novelApi.deleteChapter(novelId, chapterId);
      alert('Xóa chương thành công!');
      // Refresh danh sách
      fetchData();
    } catch (err) {
      alert('Lỗi khi xóa chương: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
        <p className="mt-4 text-gray-500 font-medium font-sans">Đang tải danh sách chương...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-10 p-6 bg-red-50 text-red-600 rounded-2xl border border-red-200 text-center font-sans shadow-sm">
        <p className="font-bold text-lg mb-2">Đã xảy ra lỗi</p>
        <p>{error}</p>
        <button onClick={() => navigate(-1)} className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/author/novels')} className="p-2.5 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
            ← Quay lại
          </button>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-800 line-clamp-1">📚 Quản lý chương truyện</h2>
            <p className="text-sm text-indigo-600 font-semibold mt-0.5">Truyện: {novel?.title}</p>
          </div>
        </div>

        <Link
          to={`/author/chapters/write?novelId=${novelId}`}
          className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          ➕ Thêm chương mới
        </Link>
      </div>

      {/* Chapters Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <span className="font-bold text-gray-700">Danh sách chương ({chapters.length})</span>
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full font-semibold">Tự động sắp xếp theo thứ tự thêm</span>
        </div>

        {chapters.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <span className="text-4xl block mb-3">📝</span>
            <p className="font-semibold text-gray-500">Chưa có chương nào được tạo</p>
            <p className="text-sm mt-1">Bắt đầu thêm chương đầu tiên để độc giả có thể đọc tác phẩm của bạn.</p>
            <Link
              to={`/author/chapters/write?novelId=${novelId}`}
              className="mt-4 inline-block px-5 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-xl hover:bg-indigo-100 transition-colors"
            >
              Viết chương 1 ngay
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {chapters.map((chapter, index) => (
              <div key={chapter.id} className="p-5 flex items-center justify-between hover:bg-gray-50/50 transition-colors gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-extrabold flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-800 truncate" title={chapter.title}>
                      {chapter.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Ngày tạo: {new Date(chapter.created_at).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/author/chapters/write?novelId=${novelId}&chapterId=${chapter.id}`}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-sm transition-colors"
                  >
                    Sửa
                  </Link>
                  <button
                    onClick={() => handleDeleteChapter(chapter.id, chapter.title)}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-xl text-sm transition-colors"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageChapters;
