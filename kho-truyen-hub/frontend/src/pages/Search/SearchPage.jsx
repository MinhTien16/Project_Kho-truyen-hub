import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import novelApi from '../../services/novelApi';
import axiosClient from '../../services/axiosClient';

/**
 * SearchPage - Tìm kiếm truyện nâng cao
 * Bộ lọc: Thể loại, Tác giả, Trạng thái, Sắp xếp
 */
const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [novels, setNovels] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy params từ URL
  const [filters, setFilters] = useState({
    search: searchParams.get('q') || '',
    category: searchParams.get('category') || '',
    status: searchParams.get('status') || '',
    sort: searchParams.get('sort') || '',
    chapters: searchParams.get('chapters') || '',
    rating: searchParams.get('rating') || '',
  });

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

  // Tìm kiếm truyện
  useEffect(() => {
    const fetchNovels = async () => {
      try {
        setLoading(true);
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.category) params.category = filters.category;
        if (filters.status) params.status = filters.status;
        if (filters.sort) params.sort = filters.sort;
        const response = await novelApi.getAll(params);
        setNovels(response.data.data || response.data || []);
      } catch (error) {
        console.error('Lỗi tìm kiếm:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNovels();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    const newParams = { ...filters, [key]: value };
    // Xoá param rỗng
    Object.keys(newParams).forEach(k => { if (!newParams[k]) delete newParams[k]; });
    setSearchParams(newParams);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    handleFilterChange('search', filters.search);
  };

  const clearFilters = () => {
    setFilters({ search: '', category: '', status: '', sort: '', chapters: '', rating: '' });
    setSearchParams({});
  };

  // Giả lập đánh giá sao ổn định từ id của truyện (4 hoặc 5 sao)
  const getNovelRating = (novel) => {
    return ((novel.id * 3) % 2) + 4;
  };

  // Lọc kết quả tìm kiếm local
  const displayedNovels = novels.filter(novel => {
    // Lọc theo số chương
    if (filters.chapters) {
      const count = novel.chapters_count || 0;
      if (filters.chapters === 'under50' && count >= 50) return false;
      if (filters.chapters === '50to100' && (count < 50 || count > 100)) return false;
      if (filters.chapters === 'over100' && count <= 100) return false;
    }
    // Lọc theo đánh giá sao
    if (filters.rating) {
      const rating = getNovelRating(novel);
      if (filters.rating === '5star' && rating !== 5) return false;
      if (filters.rating === 'above4' && rating < 4) return false;
      if (filters.rating === 'above3' && rating < 3) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Thanh tìm kiếm */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              placeholder="Nhập tên truyện, tác giả..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-700"
            />
          </div>
          <button type="submit" className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
            Tìm kiếm
          </button>
        </form>
      </div>

      {/* Bộ lọc */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <span>🎛️</span> Bộ lọc nâng cao
          </h3>
          <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-700 font-medium">
            Xóa bộ lọc
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* Thể loại */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Thể loại</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              <option value="">Tất cả</option>
              {genres.map(g => (
                <option key={g.id} value={g.name}>{g.name}</option>
              ))}
            </select>
          </div>

          {/* Trạng thái */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Trạng thái</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              <option value="">Tất cả</option>
              <option value="Đang ra">Đang ra</option>
              <option value="Hoàn thành">Hoàn thành</option>
            </select>
          </div>

          {/* Số chương */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Số chương</label>
            <select
              value={filters.chapters}
              onChange={(e) => handleFilterChange('chapters', e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              <option value="">Tất cả</option>
              <option value="under50">&lt; 50 chương</option>
              <option value="50to100">50 - 100 chương</option>
              <option value="over100">&gt; 100 chương</option>
            </select>
          </div>

          {/* Đánh giá */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Đánh giá</label>
            <select
              value={filters.rating}
              onChange={(e) => handleFilterChange('rating', e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              <option value="">Tất cả</option>
              <option value="5star">5 sao 🌟</option>
              <option value="above4">&gt;= 4 sao ⭐</option>
              <option value="above3">&gt;= 3 sao ⭐</option>
            </select>
          </div>

          {/* Sắp xếp */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Sắp xếp theo</label>
            <select
              value={filters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            >
              <option value="">Mới nhất</option>
              <option value="views">Lượt xem cao nhất</option>
              <option value="title">Tên A-Z</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-55 text-sm text-gray-500">
          <p>
            Tìm thấy <strong className="text-indigo-600">{displayedNovels.length}</strong> truyện phù hợp
          </p>
        </div>
      </div>

      {/* Kết quả */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-200 border-t-indigo-600"></div>
        </div>
      ) : displayedNovels.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {displayedNovels.map((novel) => (
            <Link
              to={`/novel/${novel.id}`}
              key={novel.id}
              className="group block bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="aspect-[2/3] bg-gradient-to-br from-indigo-100 to-purple-100 relative overflow-hidden">
                {novel.cover_image ? (
                  <img src={novel.cover_image} alt={novel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-4">
                    <span className="text-4xl mb-2">📖</span>
                    <span className="text-xs text-center">{novel.title}</span>
                  </div>
                )}
                {novel.status === 'Hoàn thành' && (
                  <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Full</span>
                )}
              </div>
              <div className="p-3">
                <h4 className="font-semibold text-gray-800 text-sm truncate group-hover:text-indigo-600 transition-colors">{novel.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5 truncate">{novel.author}</p>
                <div className="flex items-center justify-between mt-2 text-[11px] text-gray-400">
                  <span>👁 {novel.views || 0}</span>
                  <span>{novel.chapters_count || 0} chương</span>
                </div>
                <div className="flex items-center gap-0.5 mt-1.5 text-xs text-amber-500 font-bold">
                  <span>⭐ {getNovelRating(novel)}.0</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center text-gray-500 border border-gray-100">
          <span className="text-5xl block mb-4">🔍</span>
          <p className="text-lg font-medium">Không tìm thấy truyện nào</p>
          <p className="text-sm mt-2">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
