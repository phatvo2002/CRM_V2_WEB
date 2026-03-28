
'use client';

export default function MenuSettingsPage() {
  const menus = [
    { id: 1, name: 'Dashboard', order: 1, status: 'visible' },
    { id: 2, name: 'Khách hàng', order: 2, status: 'visible' },
    { id: 3, name: 'Cơ hội bán hàng', order: 3, status: 'visible' },
    { id: 4, name: 'Nhiệm vụ', order: 4, status: 'visible' },
    { id: 5, name: 'Quản trị hệ thống', order: 5, status: 'visible' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">📋 Cài đặt Menu</h1>
          <p className="text-gray-600 mt-1">Quản lý hiển thị và thứ tự menu</p>
        </div>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          + Thêm menu
        </button>
      </div>

      {/* Menu Settings Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tên Menu</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Thứ tự</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Trạng thái</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {menus.map((menu) => (
                <tr key={menu.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{menu.name}</td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      defaultValue={menu.order}
                      className="w-16 px-2 py-1 border border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {menu.status === 'visible' ? 'Hiển thị' : 'Ẩn'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button className="px-3 py-1 text-blue-600 hover:text-blue-900 font-medium text-sm">✎ Sửa</button>
                      <button className="px-3 py-1 text-red-600 hover:text-red-900 font-medium text-sm">✕ Xóa</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
