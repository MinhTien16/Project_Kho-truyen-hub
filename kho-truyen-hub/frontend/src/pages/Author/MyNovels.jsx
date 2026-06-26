import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import novelApi from '../../services/novelApi';

const MyNovels = () => {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMyNovels = async () => {
    try {
      setLoading(true);
      const response = await novelApi.getAll(); // Tạm dùng getAll
      setNovels(response.data || []);
    } catch (error) {
      console.error('Lỗi khi lấy truyện:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyNovels();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa truyện này? Hành động này không thể hoàn tác!')) {
      try {
        await novelApi.delete(id);
        alert('Xóa thành công!');
        fetchMyNovels();
      } catch (error) {
        alert('Lỗi khi xóa!');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Truyện của tôi</h2>
        <Link to="/author/write" className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
          + Viết truyện mới
        </Link>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Đang tải danh sách truyện...</div>
        ) : novels.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Bạn chưa đăng truyện nào.</p>
            <Link to="/author/write" className="text-indigo-600 hover:underline mt-2 inline-block">Bắt đầu viết ngay</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {novels.map(novel => (
              <div key={novel.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow bg-gray-50">
                <div className="flex items-center gap-4 mb-4 sm:mb-0">
                  {novel.cover_image ? (
                    <img src={novel.cover_image} alt={novel.title} className="w-16 h-24 object-cover rounded-lg shadow-sm" />
                  ) : (
                    <div className="w-16 h-24 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-400">No cover</div>
                  )}
                  <div>
                    <h4 className="font-bold text-lg text-gray-800 hover:text-indigo-600 cursor-pointer">{novel.title}</h4>
                    <div className="text-sm text-gray-500 mt-1 flex flex-wrap gap-3">
                      <span>Trạng thái: <strong className={novel.status === 'completed' ? 'text-green-600' : 'text-yellow-600'}>{novel.status}</strong></span>
                      <span>Lượt xem: <strong>{novel.views_count}</strong></span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto flex-wrap">
                  <button onClick={() => navigate(`/author/chapters?novelId=${novel.id}`)} className="flex-1 sm:flex-none px-4 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-lg hover:bg-indigo-100 transition-colors text-sm">
                    📚 Chương
                  </button>
                  <button onClick={() => navigate(`/author/write?id=${novel.id}`)} className="flex-1 sm:flex-none px-4 py-2 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    ✏️ Sửa
                  </button>
                  <button onClick={() => handleDelete(novel.id)} className="flex-1 sm:flex-none px-4 py-2 bg-rose-50 text-rose-600 font-bold rounded-lg hover:bg-rose-100 transition-colors text-sm">
                    🗑️ Xóa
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

export default MyNovels;
