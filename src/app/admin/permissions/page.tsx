
'use client';

export default function PermissionsPage() {
  const permissions = [
    { id: 1, name: 'Xem Dashboard', group: 'Dashboard', status: 'enabled' },
    { id: 2, name: 'Quản lý Khách hàng', group: 'Khách hàng', status: 'enabled' },
    { id: 3, name: 'Quản lý Cơ hội', group: 'Cơ hội bán hàng', status: 'enabled' },
    { id: 4, name: 'Xóa Dữ liệu', group: 'Hệ thống', status: 'disabled' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">🔐 Phân quyền</h1>
          <p className="text-gray-600 mt-1">Quản lý quyền hạn cho các vai trò</p>
        </div>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          + Thêm quyền mới
        </button>
      </div>

      {/* Permissions Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tên quyền</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Nhóm</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Trạng thái</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((perm) => (
                <tr key={perm.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{perm.name}</td>
                  <td className="px-6 py-4 text-gray-600">{perm.group}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        perm.status === 'enabled'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {perm.status === 'enabled' ? 'Bật' : 'Tắt'}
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
