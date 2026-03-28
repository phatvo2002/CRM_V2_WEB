
'use client';

import React from 'react';
import DataTable from '@/components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'User';
  status: 'active' | 'inactive';
}

// Sample data
const sampleUsers: User[] = [
  { id: '1', name: 'Nguyễn Văn A', email: 'nguyena@crm.com', role: 'Admin', status: 'active' },
  { id: '2', name: 'Trần Thị B', email: 'tranb@crm.com', role: 'Manager', status: 'active' },
  { id: '3', name: 'Hoàng Văn C', email: 'hoangc@crm.com', role: 'User', status: 'inactive' },
  { id: '4', name: 'Phạm Thị D', email: 'phamd@crm.com', role: 'Manager', status: 'active' },
  { id: '5', name: 'Lê Văn E', email: 'leve@crm.com', role: 'User', status: 'active' },
  { id: '6', name: 'Vũ Thị F', email: 'vuf@crm.com', role: 'Admin', status: 'active' },
  { id: '7', name: 'Đặng Văn G', email: 'dangg@crm.com', role: 'User', status: 'inactive' },
  { id: '8', name: 'Bùi Thị H', email: 'buih@crm.com', role: 'Manager', status: 'active' },
  { id: '9', name: 'Tô Văn I', email: 'toi@crm.com', role: 'User', status: 'active' },
  { id: '10', name: 'Đinh Thị J', email: 'dinhj@crm.com', role: 'Manager', status: 'active' },
];

const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Tên User',
    cell: (info) => (
      <div className="font-medium text-gray-900">{String(info.getValue())}</div>
    ),
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: (info) => (
      <a
        href={`mailto:${String(info.getValue())}`}
        className="text-blue-600 hover:underline text-sm"
      >
        {String(info.getValue())}
      </a>
    ),
  },
  {
    accessorKey: 'role',
    header: 'Vai Trò',
    cell: (info) => {
      const role = String(info.getValue());
      const roleColors = {
        Admin: 'bg-purple-100 text-purple-800',
        Manager: 'bg-blue-100 text-blue-800',
        User: 'bg-gray-100 text-gray-800',
      };
      return (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            roleColors[role as keyof typeof roleColors]
          }`}
        >
          {role}
        </span>
      );
    },
  },
  {
    accessorKey: 'status',
    header: 'Trạng Thái',
    cell: (info) => {
      const status = String(info.getValue());
      const statusColors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-red-100 text-red-800',
      };
      return (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            statusColors[status as keyof typeof statusColors]
          }`}
        >
          {status === 'active' ? 'Hoạt Động' : 'Không Hoạt Động'}
        </span>
      );
    },
  },
  {
    id: 'actions',
    header: 'Hành Động',
    cell: (info) => (
      <div className="flex gap-2 justify-center">
        <button
          onClick={(e) => {
            e.stopPropagation();
            console.log('Edit:', info.row.original);
          }}
          className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-xs font-medium"
        >
          ✎ Sửa
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            console.log('Delete:', info.row.original);
          }}
          className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-xs font-medium"
        >
          ✕ Xóa
        </button>
      </div>
    ),
  },
];

export default function UsersPage() {
  const handleRowClick = (user: User) => {
    console.log('Clicked user:', user);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">👤 Quản Lý User</h1>
          <p className="text-gray-600 mt-2">Quản lý tài khoản người dùng hệ thống</p>
        </div>
        <button className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
          + Thêm User Mới
        </button>
      </div>

      <DataTable<User>
        data={sampleUsers}
        columns={columns}
        pageSize={10}
        enableSearch={true}
        enableSorting={true}
        enablePagination={true}
        searchPlaceholder="Tìm kiếm user..."
        onRowClick={handleRowClick}
      />
    </div>
  );
}
