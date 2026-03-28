'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { 
      label: 'Tổng khách hàng', 
      value: '124', 
      icon: '👥', 
      color: 'from-blue-400 to-blue-600',
      change: '+12 tuần này' 
    },
    { 
      label: 'Cơ hội kinh doanh', 
      value: '28', 
      icon: '💼', 
      color: 'from-green-400 to-green-600',
      change: '+5 tuần này' 
    },
    { 
      label: 'Nhiệm vụ hôm nay', 
      value: '12', 
      icon: '✓', 
      color: 'from-purple-400 to-purple-600',
      change: '3 hoàn thành' 
    },
    { 
      label: 'Tổng giá trị giao dịch', 
      value: '$2.5M', 
      icon: '💰', 
      color: 'from-orange-400 to-orange-600',
      change: '+18% tháng này' 
    },
  ];

  const recentCustomers = [
    { id: 1, name: 'Công ty A', email: 'contact@companya.com', status: 'active', value: '$50K' },
    { id: 2, name: 'Công ty B', email: 'contact@companyb.com', status: 'active', value: '$75K' },
    { id: 3, name: 'Công ty C', email: 'contact@companyc.com', status: 'potential', value: '$30K' },
    { id: 4, name: 'Công ty D', email: 'contact@companyd.com', status: 'active', value: '$120K' },
  ];

  const recentDeals = [
    { id: 1, title: 'Project A', customer: 'Công ty A', stage: 'negotiation', value: '$50K', dueDate: '2026-04-15' },
    { id: 2, title: 'Project B', customer: 'Công ty B', stage: 'proposal', value: '$75K', dueDate: '2026-04-20' },
    { id: 3, title: 'Project C', customer: 'Công ty C', stage: 'lead', value: '$30K', dueDate: '2026-04-10' },
  ];

  const upcomingTasks = [
    { id: 1, title: 'Gọi cho khách hàng A', dueDate: '2026-03-29', priority: 'high', status: 'pending' },
    { id: 2, title: 'Gửi proposal cho Công ty B', dueDate: '2026-03-30', priority: 'medium', status: 'pending' },
    { id: 3, title: 'Họp với team bán hàng', dueDate: '2026-03-31', priority: 'high', status: 'in-progress' },
    { id: 4, title: 'Review báo cáo tháng 3', dueDate: '2026-04-01', priority: 'medium', status: 'pending' },
  ];

  const getStageBadgeColor = (stage: string) => {
    switch (stage) {
      case 'lead':
        return 'bg-blue-100 text-blue-800';
      case 'proposal':
        return 'bg-orange-100 text-orange-800';
      case 'negotiation':
        return 'bg-purple-100 text-purple-800';
      case 'won':
        return 'bg-green-100 text-green-800';
      case 'lost':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 text-white rounded-lg p-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-2">
          Chào mừng, {user?.name}! 👋
        </h1>
        <p className="text-blue-100 text-lg">
          Hôm nay là {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center text-2xl`}
              >
                {stat.icon}
              </div>
              <span className="text-sm text-green-600 font-semibold">{stat.change}</span>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">⚡ Hành động nhanh</h3>
            <div className="space-y-3">
              <Link
                href="/customers"
                className="block bg-gradient-to-r from-blue-50 to-blue-100 text-blue-900 rounded-lg p-4 hover:from-blue-100 hover:to-blue-200 transition-all font-medium"
              >
                + Thêm khách hàng
              </Link>
              <Link
                href="/deals"
                className="block bg-gradient-to-r from-green-50 to-green-100 text-green-900 rounded-lg p-4 hover:from-green-100 hover:to-green-200 transition-all font-medium"
              >
                + Tạo cơ hội mới
              </Link>
              <Link
                href="/tasks"
                className="block bg-gradient-to-r from-purple-50 to-purple-100 text-purple-900 rounded-lg p-4 hover:from-purple-100 hover:to-purple-200 transition-all font-medium"
              >
                + Thêm nhiệm vụ
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Customers */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">👥 Khách hàng gần đây</h3>
              <Link href="/customers" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Xem tất cả →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-3 font-semibold text-gray-700">Tên</th>
                    <th className="text-left py-3 px-3 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-3 px-3 font-semibold text-gray-700">Trạng thái</th>
                    <th className="text-right py-3 px-3 font-semibold text-gray-700">Giá trị</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCustomers.map((customer) => (
                    <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-3 font-medium text-gray-900">{customer.name}</td>
                      <td className="py-3 px-3 text-gray-600">{customer.email}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                            customer.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {customer.status === 'active' ? 'Đang hoạt động' : 'Tiềm năng'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right font-semibold text-gray-900">{customer.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Deals and Tasks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Deals */}
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">💼 Cơ hội gần đây</h3>
            <Link href="/deals" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Xem tất cả →
            </Link>
          </div>
          <div className="space-y-3">
            {recentDeals.map((deal) => (
              <div key={deal.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:bg-blue-50 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{deal.title}</h4>
                    <p className="text-sm text-gray-600">{deal.customer}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStageBadgeColor(deal.stage)}`}>
                    {deal.stage}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-gray-900">{deal.value}</span>
                  <span className="text-gray-500">
                    Hạn: {new Date(deal.dueDate).toLocaleDateString('vi-VN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">✓ Nhiệm vụ sắp tới</h3>
            <Link href="/tasks" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Xem tất cả →
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-400 hover:bg-blue-50 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{task.title}</h4>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
                    {task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className={`text-xs font-medium ${task.status === 'completed' ? 'text-green-600' : task.status === 'in-progress' ? 'text-blue-600' : 'text-gray-600'}`}>
                    {task.status === 'completed' ? '✓ Hoàn thành' : task.status === 'in-progress' ? '⟳ Đang làm' : '◯ Chưa làm'}
                  </span>
                  <span className="text-gray-500">
                    {new Date(task.dueDate).toLocaleDateString('vi-VN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Chart Section */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">📊 Hiệu suất bán hàng</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Monthly Revenue */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Doanh thu theo tháng</h4>
            <div className="space-y-2">
              {[
                { month: 'Tháng 1', value: 65 },
                { month: 'Tháng 2', value: 78 },
                { month: 'Tháng 3', value: 84 },
              ].map((item) => (
                <div key={item.month} className="flex items-center">
                  <span className="w-24 text-sm text-gray-600">{item.month}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-sm font-semibold text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deal Pipeline */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Pipeline bán hàng</h4>
            <div className="space-y-2">
              {[
                { stage: 'Lead', count: 24, color: 'from-blue-400 to-blue-500' },
                { stage: 'Proposal', count: 16, color: 'from-orange-400 to-orange-500' },
                { stage: 'Negotiation', count: 12, color: 'from-purple-400 to-purple-500' },
                { stage: 'Won', count: 68, color: 'from-green-400 to-green-500' },
              ].map((item) => (
                <div key={item.stage} className="flex items-center">
                  <span className="w-24 text-sm text-gray-600">{item.stage}</span>
                  <div className={`flex-1 bg-gradient-to-r ${item.color} rounded-full h-3`} />
                  <span className="w-12 text-right text-sm font-semibold text-gray-900">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
