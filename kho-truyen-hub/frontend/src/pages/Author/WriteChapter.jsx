import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import novelApi from '../../services/novelApi';
import RichTextEditor from '../../components/common/RichTextEditor';

/**
 * WriteChapter - Trang viết chương mới / chỉnh sửa chương truyện dành cho Tác giả
 */
const WriteChapter = () => {
  const [searchParams] = useSearchParams();
  const novelId = searchParams.get('novelId');
  const chapterId = searchParams.get('chapterId');
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');

  // Nếu đang sửa chương, load nội dung chương
  useEffect(() => {
    if (novelId && chapterId) {
      const fetchChapter = async () => {
        try {
          setFetching(true);
          const response = await novelApi.getChapterById(novelId, chapterId);
          const chapter = response.data.data || response.data;
          setTitle(chapter.title);
          setContent(chapter.content || '');
        } catch (err) {
          console.error('Lỗi khi tải chi tiết chương:', err);
          setError('Không thể tải thông tin chương truyện để chỉnh sửa.');
        } finally {
          setFetching(false);
        }
      };
      fetchChapter();
    }
  }, [novelId, chapterId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề chương.');
      return;
    }

    const editorContent = content;
    if (!editorContent.trim() || editorContent === '<br>') {
      setError('Vui lòng nhập nội dung chương.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        title,
        content: editorContent,
      };

      if (chapterId) {
        await novelApi.updateChapter(novelId, chapterId, payload);
        alert('Cập nhật chương thành công!');
      } else {
        await novelApi.createChapter(novelId, payload);
        alert('Đăng chương mới thành công!');
      }
      navigate(`/author/chapters?novelId=${novelId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const ToolbarButton = ({ onClick, children, title }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg transition-colors flex items-center justify-center min-w-[32px]"
    >
      {children}
    </button>
  );

  if (fetching) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
        <p className="mt-4 text-gray-500 font-medium">Đang tải thông tin chương...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(`/author/chapters?novelId=${novelId}`)}
          className="p-2.5 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 transition-colors"
        >
          ← Quay lại
        </button>
        <h2 className="text-2xl font-extrabold text-gray-800">
          {chapterId ? '✏️ Chỉnh sửa chương' : '📝 Viết chương mới'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-200 shadow-sm font-medium">
            {error}
          </div>
        )}

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
          {/* Tiêu đề chương */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">📌 Tiêu đề chương <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-lg font-semibold text-gray-800"
              placeholder="Ví dụ: Chương 1: Khởi đầu mới..."
              required
            />
          </div>
        </div>

        {/* Nội dung chương (Editor) */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700">📝 Nội dung chương <span className="text-red-500">*</span></label>
          <RichTextEditor
            value={content}
            onChange={(html) => setContent(html)}
            placeholder="Nhập nội dung chi tiết chương truyện của bạn tại đây..."
          />
        </div>

        {/* Nút Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/author/chapters?novelId=${novelId}`)}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-8 py-3 text-white font-bold rounded-xl shadow-md transition-all ${
              loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0'
            }`}
          >
            {loading ? 'Đang xử lý...' : (chapterId ? '💾 Lưu thay đổi' : '🚀 Đăng chương')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default WriteChapter;
