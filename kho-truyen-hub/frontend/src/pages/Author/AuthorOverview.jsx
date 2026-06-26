const AuthorOverview = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Tổng quan</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 font-medium">Tổng số truyện</h3>
          <p className="text-4xl font-bold text-indigo-600 mt-2">--</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 font-medium">Tổng lượt xem</h3>
          <p className="text-4xl font-bold text-green-600 mt-2">--</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 font-medium">Lượt yêu thích</h3>
          <p className="text-4xl font-bold text-pink-600 mt-2">--</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
        <h3 className="text-xl font-bold mb-4">Thông báo mới</h3>
        <p className="text-gray-500">Chào mừng bạn đến với khu vực quản lý truyện dành cho Tác giả.</p>
      </div>
    </div>
  );
};

export default AuthorOverview;
