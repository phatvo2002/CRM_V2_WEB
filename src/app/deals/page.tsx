
'use client';

import { useState } from 'react';

export default function DealsPage() {
  const [selectedStage, setSelectedStage] = useState('all');

  const deals = [
    { id: 1, title: 'Project Alpha', customer: 'Công ty A', stage: 'negotiation', value: '$50K', dueDate: '2026-04-15', probability: 75 },
    { id: 2, title: 'Project Beta', customer: 'Công ty B', stage: 'proposal', value: '$75K', dueDate: '2026-04-20', probability: 50 },
    { id: 3, title: 'Project Gamma', customer: 'Công ty C', stage: 'lead', value: '$30K', dueDate: '2026-04-10', probability: 25 },
    { id: 4, title: 'Project Delta', customer: 'Công ty D', stage: 'won', value: '$120K', dueDate: '2026-03-28', probability: 100 },
  ];

  const stages = [
    { key: 'all', label: 'Tất cả', count: deals.length, icon: '📋' },
    { key: 'lead', label: 'Lead', count: deals.filter(d => d.stage === 'lead').length, icon: '🎯' },
    { key: 'proposal', label: 'Đề xuất', count: deals.filter(d => d.stage === 'proposal').length, icon: '📄' },
    { key: 'negotiation', label: 'Đàm phán', count: deals.filter(d => d.stage === 'negotiation').length, icon: '🤝' },
    { key: 'won', label: 'Thắng', count: deals.filter(d => d.stage === 'won').length, icon: '✓' },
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

  const filteredDeals = selectedStage === 'all' 
    ? deals 
    : deals.filter(deal => deal.stage === selectedStage);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">💼 Cơ hội bán hàng</h1>
          <p className="text-gray-600 mt-1">Theo dõi pipeline bán hàng của bạn</p>
        </div>
        <button className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          + Tạo cơ hội mới
        </button>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stages.map((s) => (
          <button
            key={s.key}
            onClick={() => setSelectedStage(s.key)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedStage === s.key
                ? 'bg-blue-50 border-blue-500'
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="font-semibold text-gray-900">{s.label}</div>
            <div className="text-2xl font-bold text-blue-600">{s.count}</div>
          </button>
        ))}
      </div>

      {/* Deals Table */}
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tên đề xuất</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Khách hàng</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Giai đoạn</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Giá trị</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Xác suất</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Hạn</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeals.map((deal) => (
                <tr key={deal.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{deal.title}</td>
                  <td className="px-6 py-4 text-gray-600">{deal.customer}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStageBadgeColor(deal.stage)}`}>
                      {deal.stage === 'lead' && 'Lead'}
                      {deal.stage === 'proposal' && 'Đề xuất'}
                      {deal.stage === 'negotiation' && 'Đàm phán'}
                      {deal.stage === 'won' && 'Thắng'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{deal.value}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                          style={{ width: `${deal.probability}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{deal.probability}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(deal.dueDate).toLocaleDateString('vi-VN')}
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

      {/* Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">💰 Tổng giá trị giao dịch</h3>
          <div className="text-4xl font-bold text-blue-600">$275K</div>
          <p className="text-gray-600 text-sm mt-2">Trên tất cả các giai đoạn</p>
        </div>
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📊 Tỷ lệ thắng trung bình</h3>
          <div className="text-4xl font-bold text-green-600">62.5%</div>
          <p className="text-gray-600 text-sm mt-2">Xác suất thắng trung bình</p>
        </div>
      </div>
    </div>
  );
}
