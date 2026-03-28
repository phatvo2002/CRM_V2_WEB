
'use client';

import { useState } from 'react';

export default function TasksPage() {
  const [filterStatus, setFilterStatus] = useState('all');

  const tasks = [
    { id: 1, title: 'Gọi cho khách hàng A', description: 'Theo dõi phản hồi từ Công ty A', dueDate: '2026-03-29', priority: 'high', status: 'pending', assignee: 'Bạn' },
    { id: 2, title: 'Gửi proposal cho Công ty B', description: 'Gửi bản proposal chi tiết', dueDate: '2026-03-30', priority: 'medium', status: 'pending', assignee: 'Bạn' },
    { id: 3, title: 'Họp với team bán hàng', description: 'Đánh giá KPI quý 1', dueDate: '2026-03-31', priority: 'high', status: 'in-progress', assignee: 'Bạn' },
    { id: 4, title: 'Review báo cáo tháng 3', description: 'Phân tích dữ liệu bán hàng', dueDate: '2026-04-01', priority: 'medium', status: 'pending', assignee: 'Bạn' },
    { id: 5, title: 'Gửi email follow-up', description: 'Liên hệ các khách hàng tiềm năng', dueDate: '2026-03-28', priority: 'low', status: 'completed', assignee: 'Bạn' },
  ];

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'in-progress':
        return '⟳';
      default:
        return '◯';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600';
      case 'in-progress':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  const filteredTasks = filterStatus === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === filterStatus);

  const stats = [
    { label: 'Tổng nhiệm vụ', value: tasks.length, color: 'from-blue-400 to-blue-600' },
    { label: 'Chưa làm', value: tasks.filter(t => t.status === 'pending').length, color: 'from-orange-400 to-orange-600' },
    { label: 'Đang làm', value: tasks.filter(t => t.status === 'in-progress').length, color: 'from-purple-400 to-purple-600' },
    { label: 'Hoàn thành', value: tasks.filter(t => t.status === 'completed').length, color: 'from-green-400 to-green-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">✓ Nhiệm vụ</h1>
          <p className="text-gray-600 mt-1">Quản lý danh sách công việc của bạn</p>
        </div>
        <button className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          + Thêm nhiệm vụ mới
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
            <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
            <p className={`text-4xl font-bold mt-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 p-4 flex gap-2 overflow-x-auto">
        {[
          { key: 'all', label: 'Tất cả', icon: '📋' },
          { key: 'pending', label: 'Chưa làm', icon: '◯' },
          { key: 'in-progress', label: 'Đang làm', icon: '⟳' },
          { key: 'completed', label: 'Hoàn thành', icon: '✓' },
        ].map((filter) => (
          <button
            key={filter.key}
            onClick={() => setFilterStatus(filter.key)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              filterStatus === filter.key
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            {filter.icon} {filter.label}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div key={task.id} className="bg-white rounded-lg shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <button className={`text-2xl ${getStatusColor(task.status)}`}>
                    {getStatusIcon(task.status)}
                  </button>
                  <div>
                    <h3 className={`font-semibold text-gray-900 ${task.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                      {task.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{task.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
                  {task.priority === 'high' ? 'Cao' : task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="text-gray-600">
                <span>📅 {new Date(task.dueDate).toLocaleDateString('vi-VN')}</span>
                <span className="ml-4">👤 {task.assignee}</span>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-blue-600 hover:text-blue-900 font-medium">✎ Sửa</button>
                <button className="px-3 py-1 text-red-600 hover:text-red-900 font-medium">✕ Xóa</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTasks.length === 0 && (
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-12 text-center">
          <p className="text-gray-500 text-lg">Không có nhiệm vụ nào</p>
        </div>
      )}
    </div>
  );
}
