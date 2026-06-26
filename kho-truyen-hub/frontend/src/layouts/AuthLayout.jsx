import { Outlet } from 'react-router-dom';

/**
 * AuthLayout - Layout cho trang Đăng nhập / Đăng ký
 * Giao diện tối giản, không có Navbar/Footer
 */
const AuthLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md p-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
