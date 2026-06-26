import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

/**
 * AdminLayout - Layout cho giao diện quản trị hệ thống
 * Chỉ cho phép user có role 'admin' truy cập
 * Bao gồm Sidebar tối màu bên trái + Main content bên phải
 */
const AdminLayout = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  // Chưa đăng nhập → về login
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  // Không phải admin → về trang chủ
  if (user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const menuItems = [
    { path: '/admin', label: '📊 Tổng quan', exact: true },
    { path: '/admin/users', label: '👥 Quản lý người dùng' },
    { path: '/admin/novels', label: '📚 Quản lý truyện' },
    { path: '/admin/genres', label: '🏷️ Quản lý thể loại' },
    { path: '/admin/review', label: '✅ Kiểm duyệt truyện' },
    { path: '/admin/reports', label: '📈 Báo cáo & Thống kê' },
  ];

  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col sticky top-0 h-screen overflow-y-auto">
        {/* Logo / Branding */}
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
              Admin Panel
            </span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">Kho Truyện Hub</p>
        </div>

        {/* Admin Info */}
        <div className="mx-4 mt-4 px-4 py-3 bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-400">Quản trị viên</p>
          <p className="font-bold text-white text-sm truncate mt-0.5">
            {user.username || user.email}
          </p>
          <span className="inline-block mt-1 px-2 py-0.5 bg-rose-600 text-white text-xs rounded-full font-medium">
            ADMIN
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 mt-6 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-2.5 rounded-lg transition-all duration-200 text-sm ${
                isActive(item)
                  ? 'bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold shadow-lg shadow-rose-600/20'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-700 space-y-2">
          <Link
            to="/"
            className="block w-full text-center px-4 py-2 bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors text-sm font-medium"
          >
            🏠 Quay về Trang chủ
          </Link>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition-colors text-sm font-medium"
          >
            🚪 Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
