import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

/**
 * AuthorLayout - Layout cho giao diện quản lý của Tác giả
 * Bao gồm Sidebar bên trái để quản lý truyện
 */
const AuthorLayout = () => {
  const { user } = useAuthStore();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  const navItemClass = (path) => {
    const isActive = location.pathname === path;
    return `block px-4 py-2 rounded-lg transition-colors ${
      isActive ? 'bg-indigo-600 text-white font-bold' : 'hover:bg-gray-700 text-gray-300'
    }`;
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 sticky top-0 h-screen overflow-y-auto">
        <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
          <span>✍️</span> 
          <Link to="/">Trang chủ</Link>
        </h2>
        
        <div className="mb-6 px-4 py-3 bg-gray-800 rounded-lg text-sm text-gray-300">
          Tác giả: <span className="font-bold text-white">{user.username || user.email}</span>
        </div>

        <nav className="space-y-2">
          <Link to="/author" className={navItemClass('/author')}>
            📊 Tổng quan
          </Link>
          <Link to="/author/novels" className={navItemClass('/author/novels')}>
            📖 Truyện của tôi
          </Link>
          <Link to="/author/write" className={navItemClass('/author/write')}>
            ✏️ Viết truyện mới
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthorLayout;
