'use client';

import React from 'react';
import DataTable from '@/components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

// Định nghĩa kiểu dữ liệu
interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  value: string;
  createdAt: string;
}

// Sample dữ liệu (thay thế bằng API call nếu cần)
const sampleCustomers: Customer[] = [
  {
    id: '1',
    name: 'Công ty A',
    email: 'contact@companya.com',
    phone: '0901234567',
    status: 'active',
    value: '$50,000',
    createdAt: '2026-01-15',
  },
  {
    id: '2',
    name: 'Công ty B',
    email: 'contact@companyb.com',
    phone: '0902345678',
    status: 'active',
    value: '$75,000',
    createdAt: '2026-02-10',
  },
  {
    id: '3',
    name: 'Công ty C',
    email: 'contact@companyc.com',
    phone: '0903456789',
    status: 'pending',
    value: '$30,000',
    createdAt: '2026-03-01',
  },
  {
    id: '4',
    name: 'Công ty D',
    email: 'contact@companyd.com',
    phone: '0904567890',
    status: 'inactive',
    value: '$120,000',
    createdAt: '2025-12-20',
  },
  {
    id: '5',
    name: 'Công ty E',
    email: 'contact@companye.com',
    phone: '0905678901',
    status: 'active',
    value: '$45,000',
    createdAt: '2026-03-05',
  },
];

// Định nghĩa columns
const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: 'name',
    header: 'Tên Công Ty',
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
        className="text-blue-600 hover:underline"
      >
        {String(info.getValue())}
      </a>
    ),
  },
  {
    accessorKey: 'phone',
    header: 'Điện Thoại',
    cell: (info) => (
      <a
        href={`tel:${String(info.getValue())}`}
        className="text-blue-600 hover:underline"
      >
        {String(info.getValue())}
      </a>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Trạng Thái',
    cell: (info) => {
      const status = String(info.getValue());
      const statusColors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-red-100 text-red-800',
        pending: 'bg-yellow-100 text-yellow-800',
      };
      return (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            statusColors[status as keyof typeof statusColors]
          }`}
        >
          {status === 'active'
            ? 'Hoạt Động'
            : status === 'inactive'
              ? 'Không Hoạt Động'
              : 'Đang Chờ'}
        </span>
      );
    },
  },
  {
    accessorKey: 'value',
    header: 'Giá Trị',
    cell: (info) => (
      <div className="font-semibold text-gray-900">{String(info.getValue())}</div>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: 'Ngày Tạo',
    cell: (info) => {
      const date = new Date(info.getValue() as string);
      return date.toLocaleDateString('vi-VN');
    },
  },
  {
    id: 'actions',
    header: 'Hành Động',
    cell: (info) => (
      <div className="flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            console.log('Edit:', info.row.original);
          }}
          className="px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
        >
          Sửa
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            console.log('Delete:', info.row.original);
          }}
          className="px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm"
        >
          Xóa
        </button>
      </div>
    ),
  },
];

export default function CustomersDataTableExample() {
  const handleRowClick = (customer: Customer) => {
    console.log('Row clicked:', customer);
    // Redirect hoặc mở modal
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">👥 Quản Lý Khách Hàng</h1>
        <p className="text-gray-600 mt-2">
          Sử dụng DataTable reusable component
        </p>
      </div>

      <DataTable<Customer>
        data={sampleCustomers}
        columns={columns}
        title="Danh Sách Khách Hàng"
        searchPlaceholder="Tìm kiếm theo tên, email..."
        pageSize={10}
        enableSearch={true}
        enableSorting={true}
        enablePagination={true}
        onRowClick={handleRowClick}
      />
    </div>
  );
}
