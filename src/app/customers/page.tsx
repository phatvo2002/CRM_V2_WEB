'use client';

import { useState } from 'react';

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const customers = [
    { id: 1, name: 'Công ty A', email: 'contact@companya.com', phone: '(123) 456-7890', status: 'active', revenue: '$50K' },
    { id: 2, name: 'Công ty B', email: 'contact@companyb.com', phone: '(123) 456-7891', status: 'active', revenue: '$75K' },
    { id: 3, name: 'Công ty C', email: 'contact@companyc.com', phone: '(123) 456-7892', status: 'potential', revenue: '$30K' },
    { id: 4, name: 'Công ty D', email: 'contact@companyd.com', phone: '(123) 456-7893', status: 'active', revenue: '$120K' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">👥 Khách hàng</h1>
          <p className="text-gray-600 mt-1">Quản lý tất cả khách hàng của bạn</p>
        </div>
        <button className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          + Thêm khách hàng
        </button>
      </div>

      {/* Filters Card */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Tìm kiếm khách hàng..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
            <option>Tất cả trạng thái</option>
            <option>Đang hoạt động</option>
            <option>Tiềm năng</option>
            <option>Không hoạt động</option>
          </select>
          <input
            type="text"
            placeholder="Tìm kiếm theo email..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium">
            🔍 Tìm kiếm
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tên khách hàng</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Điện thoại</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Trạng thái</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Doanh thu</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{customer.name}</td>
                  <td className="px-6 py-4 text-gray-600">{customer.email}</td>
                  <td className="px-6 py-4 text-gray-600">{customer.phone}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        customer.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {customer.status === 'active' ? 'Đang hoạt động' : 'Tiềm năng'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{customer.revenue}</td>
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

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">Hiển thị 1 đến 4 của 4 kết quả</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50">← Trước</button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50">Sau →</button>
        </div>
      </div>
    </div>
  );
}
