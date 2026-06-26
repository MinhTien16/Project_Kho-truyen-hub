import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import novelApi from '../../services/novelApi';

const NovelDetailPage = () => {
  const { id } = useParams();
  const [novel, setNovel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNovel = async () => {
      try {
        setLoading(true);
        const response = await novelApi.getById(id);
        setNovel(response.data);
      } catch (error) {
        console.error('Lỗi khi lấy chi tiết truyện:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNovel();
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center">Đang tải thông tin truyện...</div>;
  }

  if (!novel) {
    return <div className="p-8 text-center text-red-500">Không tìm thấy truyện!</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3 flex-shrink-0">
          {novel.cover_image ? (
            <img src={novel.cover_image} alt={novel.title} className="w-full rounded-lg shadow-sm" />
          ) : (
            <div className="w-full aspect-[2/3] bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
              No Cover
            </div>
          )}
        </div>
        <div className="flex-1 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{novel.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <p><strong>Tác giả:</strong> {novel.author_name}</p>
            <p><strong>Trạng thái:</strong> <span className="text-green-600 font-semibold">{novel.status}</span></p>
            <p><strong>Lượt xem:</strong> {novel.views_count}</p>
          </div>
          <div className="pt-4 border-t border-gray-100">
            <h3 className="font-semibold text-lg mb-2">Giới thiệu</h3>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
              {novel.description || 'Chưa có lời giới thiệu.'}
            </p>
          </div>
          <div className="pt-6">
            <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              Đọc từ đầu
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold mb-4">Danh sách chương (Sắp ra mắt)</h3>
        <p className="text-gray-500">Các chương của truyện sẽ được hiển thị ở đây trong phần tiếp theo.</p>
      </div>
    </div>
  );
};

export default NovelDetailPage;
