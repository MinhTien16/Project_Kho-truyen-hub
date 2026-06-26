import { Outlet, Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

/**
 * MainLayout - Layout chính cho độc giả
 * Bao gồm Navbar ở trên và Footer ở dưới
 * Navbar thông minh: phân biệt Admin / Tác giả / Độc giả
 */
const MainLayout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-2">
            <span>📚</span> Kho Truyện Hub
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-3">
            <Link to="/" className="px-3 py-2 text-gray-600 hover:text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-all">
              Trang chủ
            </Link>
            <Link to="/search" className="px-3 py-2 text-gray-600 hover:text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-all">
              🔍 Tìm kiếm
            </Link>

            {user ? (
              <>
                {/* Nút Khu vực Tác giả (mọi user đều có thể viết) */}
                <Link to="/author" className="px-3 py-2 text-gray-600 hover:text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-all border-l border-gray-200 ml-1 pl-4">
                  ✍️ Viết truyện
                </Link>

                {/* Nút Admin (chỉ hiện nếu role === admin) */}
                {user.role === 'admin' && (
                  <Link to="/admin" className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all shadow-md shadow-red-600/10 hover:scale-105 ml-2 text-sm">
                    🛡️ Trang Quản Trị (Admin)
                  </Link>
                )}

                {/* User dropdown */}
                <div className="relative group ml-2">
                  <button className="flex items-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition-colors">
                    <span className="w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {(user.username || user.email || '?')[0].toUpperCase()}
                    </span>
                    <span className="hidden sm:inline">{user.username || user.email}</span>
                    <span className="text-xs">▼</span>
                  </button>
                  <div className="absolute right-0 mt-1 w-52 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs text-gray-400">Đang đăng nhập với</p>
                      <p className="text-sm font-semibold text-gray-700 truncate">{user.email}</p>
                      <p className="text-xs text-indigo-600 font-medium mt-0.5">
                        {user.role === 'admin' ? '🛡️ Quản trị viên' : '👤 Thành viên'}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 text-sm font-medium transition-colors"
                    >
                      🚪 Đăng xuất
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex gap-2 ml-4">
                <Link to="/auth/login" className="px-4 py-2 text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors">
                  Đăng nhập
                </Link>
                <Link to="/auth/register" className="px-4 py-2 bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg transition-colors shadow-sm">
                  Đăng ký
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold text-white text-lg mb-3">📚 Kho Truyện Hub</h4>
              <p className="text-sm text-gray-400 leading-relaxed">Website đọc truyện trực tuyến hàng đầu. Đọc miễn phí, viết truyện, chia sẻ đam mê.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Liên kết</h4>
              <div className="flex flex-col gap-2 text-sm">
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">Trang chủ</Link>
                <Link to="/search" className="text-gray-400 hover:text-white transition-colors">Tìm kiếm truyện</Link>
                <Link to="/author" className="text-gray-400 hover:text-white transition-colors">Viết truyện</Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Thể loại phổ biến</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                {['Tiên Hiệp', 'Kiếm Hiệp', 'Ngôn Tình', 'Đô Thị', 'Khoa Huyễn'].map(g => (
                  <Link key={g} to={`/search?category=${g}`} className="px-2.5 py-1 bg-gray-700 rounded-full text-gray-300 hover:bg-indigo-600 hover:text-white transition-colors">
                    {g}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 pt-6 text-center text-sm text-gray-500">
            &copy; 2026 Kho Truyện Hub. Nơi chia sẻ đam mê đọc truyện.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
