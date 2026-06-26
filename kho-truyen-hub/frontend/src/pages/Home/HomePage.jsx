import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import novelApi from '../../services/novelApi';

/**
 * HomePage - Trang chủ
 * Hiển thị: Top truyện tháng, BXH tuần/tháng, Truyện mới cập nhật,
 * Truyện nổi bật, Truyện đề cử, Truyện đang hot
 */
const HomePage = () => {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNovels = async () => {
      try {
        setLoading(true);
        const response = await novelApi.getAll();
        setNovels(response.data.data || response.data || []);
      } catch (error) {
        console.error('Lỗi khi lấy danh sách truyện:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNovels();
  }, []);

  // Sắp xếp theo lượt xem để tìm truyện hot và top 1
  const sortedNovelsByViews = [...novels].sort((a, b) => (b.views || 0) - (a.views || 0));
  
  // 1. Top 1 Truyện của tháng (lấy truyện nhiều lượt xem nhất)
  const topNovel = sortedNovelsByViews[0] || null;

  // 2. Bảng xếp hạng tuần/tháng (giả lập thuật toán tuần khác tháng để tránh trùng lặp dữ liệu)
  const weeklyTop = [...novels]
    .sort((a, b) => ((b.views * 3 + b.id * 17) % 500) - ((a.views * 3 + a.id * 17) % 500))
    .slice(0, 5);
  const monthlyTop = sortedNovelsByViews.slice(0, 5);

  // 3. Truyện mới cập nhật (sắp xếp theo ngày tạo mới nhất)
  const newNovels = [...novels].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 12);

  // 4. Truyện nổi bật
  const featuredNovels = [...novels].slice(0, 6);

  // 5. Truyện đề cử
  const recommendedNovels = [...novels].sort((a, b) => b.id - a.id).slice(0, 3);

  // 6. Truyện đang hot (sắp xếp theo views)
  const hotNovels = sortedNovelsByViews.slice(0, 6);

  // Component hiển thị card truyện
  const NovelCard = ({ novel }) => (
    <Link
      to={`/novel/${novel.id}`}
      className="group block bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
    >
      <div className="aspect-[2/3] bg-gradient-to-br from-indigo-100 to-purple-100 relative overflow-hidden">
        {novel.cover_image ? (
          <img
            src={novel.cover_image}
            alt={novel.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-4">
            <span className="text-4xl mb-2">📖</span>
            <span className="text-xs text-center leading-tight">{novel.title}</span>
          </div>
        )}
        {novel.status === 'Hoàn thành' && (
          <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
            Full
          </span>
        )}
      </div>
      <div className="p-3">
        <h4
          className="font-semibold text-gray-800 text-sm truncate group-hover:text-indigo-600 transition-colors"
          title={novel.title}
        >
          {novel.title}
        </h4>
        <p className="text-xs text-gray-500 mt-1 truncate">{novel.author}</p>
        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
          <span>👁 {novel.views || 0}</span>
          {novel.category && <span className="bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">{novel.category}</span>}
        </div>
      </div>
    </Link>
  );

  // Component tiêu đề section
  const SectionTitle = ({ icon, title, linkText, linkTo }) => (
    <div className="flex items-center justify-between mb-5">
      <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <span>{icon}</span> {title}
      </h3>
      {linkTo && (
        <Link to={linkTo} className="text-sm text-indigo-600 hover:text-indigo-700 font-medium hover:underline">
          {linkText || 'Xem tất cả →'}
        </Link>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
        <p className="mt-4 text-gray-500 font-medium">Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* ===== 1. TOP 1 TRUYỆN CỦA THÁNG ===== */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          {topNovel ? (
            <>
              <Link to={`/novel/${topNovel.id}`} className="flex-shrink-0 group">
                <div className="w-40 h-56 bg-white/20 rounded-xl overflow-hidden shadow-2xl group-hover:scale-105 transition-transform">
                  {topNovel.cover_image ? (
                    <img src={topNovel.cover_image} alt={topNovel.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/70 text-5xl">📖</div>
                  )}
                </div>
              </Link>
              <div className="flex-1 text-center md:text-left">
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200 mb-3">🏆 Top 1 tháng này</p>
                <Link to={`/novel/${topNovel.id}`}>
                  <h2 className="text-3xl md:text-4xl font-extrabold mb-3 hover:underline">{topNovel.title}</h2>
                </Link>
                <p className="text-indigo-200 text-sm mb-1">Tác giả: <strong className="text-white">{topNovel.author}</strong></p>
                <p className="text-indigo-100 text-sm line-clamp-2 max-w-xl">{topNovel.description || 'Khám phá ngay truyện hay nhất tháng!'}</p>
                <div className="mt-4 flex gap-3 justify-center md:justify-start">
                  <Link to={`/novel/${topNovel.id}`} className="px-6 py-2.5 bg-white text-indigo-600 font-bold rounded-full hover:bg-indigo-50 shadow-lg transition-all hover:scale-105">
                    Đọc ngay
                  </Link>
                  <span className="px-4 py-2.5 border border-white/30 rounded-full text-sm">👁 {topNovel.views || 0} lượt xem</span>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center w-full py-4">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200 mb-3">🏆 Top 1 tháng này</p>
              <h2 className="text-3xl font-extrabold mb-2">Chào mừng đến với Kho Truyện Hub</h2>
              <p className="text-indigo-100">Khám phá hàng ngàn truyện hay từ nhiều thể loại khác nhau.</p>
            </div>
          )}
        </div>
      </section>

      {/* ===== 2. BẢNG XẾP HẠNG TUẦN/THÁNG ===== */}
      <section>
        <SectionTitle icon="🔥" title="Bảng xếp hạng" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* BXH Tuần */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3">
              <h4 className="text-white font-bold">📅 Top Tuần</h4>
            </div>
            <div className="divide-y divide-gray-50">
              {weeklyTop.map((novel, index) => (
                <Link to={`/novel/${novel.id}`} key={`weekly-${novel.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold ${
                    index === 0 ? 'bg-yellow-400 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-amber-600 text-white' :
                    'bg-gray-100 text-gray-500'
                  }`}>{index + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{novel.title}</p>
                    <p className="text-xs text-gray-400">{novel.author}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">👁 {novel.views || 0}</span>
                </Link>
              ))}
              {weeklyTop.length === 0 && <p className="px-5 py-4 text-sm text-gray-400">Chưa có dữ liệu</p>}
            </div>
          </div>
          {/* BXH Tháng */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-3">
              <h4 className="text-white font-bold">📆 Top Tháng</h4>
            </div>
            <div className="divide-y divide-gray-50">
              {monthlyTop.map((novel, index) => (
                <Link to={`/novel/${novel.id}`} key={`monthly-${novel.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-extrabold ${
                    index === 0 ? 'bg-yellow-400 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-amber-600 text-white' :
                    'bg-gray-100 text-gray-500'
                  }`}>{index + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{novel.title}</p>
                    <p className="text-xs text-gray-400">{novel.author}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">👁 {novel.views || 0}</span>
                </Link>
              ))}
              {monthlyTop.length === 0 && <p className="px-5 py-4 text-sm text-gray-400">Chưa có dữ liệu</p>}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. TRUYỆN MỚI CẬP NHẬT ===== */}
      <section>
        <SectionTitle icon="📖" title="Truyện mới cập nhật" linkTo="/search" />
        {newNovels.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {newNovels.map((novel) => (
              <NovelCard key={novel.id} novel={novel} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-500 border border-gray-100">
            Chưa có truyện nào. Hãy là người đầu tiên đăng truyện!
          </div>
        )}
      </section>

      {/* ===== 4. TRUYỆN NỔI BẬT ===== */}
      <section>
        <SectionTitle icon="⭐" title="Truyện nổi bật" />
        {featuredNovels.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {featuredNovels.map((novel) => (
              <NovelCard key={`featured-${novel.id}`} novel={novel} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400 border border-gray-100">
            Dữ liệu sẽ hiển thị khi có đủ truyện.
          </div>
        )}
      </section>

      {/* ===== 5. TRUYỆN ĐỀ CỬ ===== */}
      <section>
        <SectionTitle icon="💎" title="Truyện đề cử" />
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-200 p-6">
          {recommendedNovels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedNovels.map((novel) => (
                <Link to={`/novel/${novel.id}`} key={`rec-${novel.id}`} className="flex gap-4 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all border border-amber-100 group">
                  <div className="w-16 h-24 bg-amber-100 rounded-lg flex-shrink-0 overflow-hidden">
                    {novel.cover_image ? (
                      <img src={novel.cover_image} alt={novel.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">📖</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 truncate group-hover:text-amber-600 transition-colors">{novel.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{novel.author}</p>
                    <p className="text-xs text-gray-400 mt-2 line-clamp-2">{novel.description || 'Chưa có mô tả'}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-amber-600">Truyện đề cử sẽ hiển thị ở đây.</p>
          )}
        </div>
      </section>

      {/* ===== 6. TRUYỆN ĐANG HOT ===== */}
      <section>
        <SectionTitle icon="🔥" title="Truyện đang hot" linkTo="/search?sort=views" />
        {hotNovels.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {hotNovels.map((novel) => (
              <NovelCard key={`hot-${novel.id}`} novel={novel} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400 border border-gray-100">
            Dữ liệu sẽ hiển thị khi có đủ truyện.
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
