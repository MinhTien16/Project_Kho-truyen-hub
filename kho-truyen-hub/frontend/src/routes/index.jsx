import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import AuthorLayout from '../layouts/AuthorLayout';
import AdminLayout from '../layouts/AdminLayout';

// Pages - Trang chủ
import HomePage from '../pages/Home/HomePage';

// Pages - Xác thực
import LoginPage from '../pages/Auth/LoginPage';
import RegisterPage from '../pages/Auth/RegisterPage';

// Pages - Truyện
import NovelDetailPage from '../pages/Novel/NovelDetailPage';

// Pages - Tìm kiếm
import SearchPage from '../pages/Search/SearchPage';

// Pages - Tác giả
import AuthorOverview from '../pages/Author/AuthorOverview';
import MyNovels from '../pages/Author/MyNovels';
import WriteNovel from '../pages/Author/WriteNovel';
import ManageChapters from '../pages/Author/ManageChapters';
import WriteChapter from '../pages/Author/WriteChapter';

// Pages - Quản trị viên (Admin)
import AdminDashboard from '../pages/Admin/AdminDashboard';
import ManageUsers from '../pages/Admin/ManageUsers';
import ManageNovels from '../pages/Admin/ManageNovels';
import ManageGenres from '../pages/Admin/ManageGenres';
import ReviewNovels from '../pages/Admin/ReviewNovels';
import Reports from '../pages/Admin/Reports';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'novel/:id',
        element: <NovelDetailPage />,
      },
      {
        path: 'search',
        element: <SearchPage />,
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: '/author',
    element: <AuthorLayout />,
    children: [
      {
        index: true,
        element: <AuthorOverview />,
      },
      {
        path: 'novels',
        element: <MyNovels />,
      },
      {
        path: 'write',
        element: <WriteNovel />,
      },
      {
        path: 'chapters',
        element: <ManageChapters />,
      },
      {
        path: 'chapters/write',
        element: <WriteChapter />,
      },
    ],
  },

  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
      {
        path: 'users',
        element: <ManageUsers />,
      },
      {
        path: 'novels',
        element: <ManageNovels />,
      },
      {
        path: 'genres',
        element: <ManageGenres />,
      },
      {
        path: 'review',
        element: <ReviewNovels />,
      },
      {
        path: 'reports',
        element: <Reports />,
      },
    ],
  },
]);

export default router;
