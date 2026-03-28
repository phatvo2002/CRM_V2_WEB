'use client';

import React from 'react';
import DataTable from '@/components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  value: string;
  createdAt: string;
}

// Sample data
const sampleData: Customer[] = [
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
  {
    id: '6',
    name: 'Công ty F',
    email: 'contact@companyf.com',
    phone: '0906789012',
    status: 'active',
    value: '$65,000',
    createdAt: '2026-02-25',
  },
  {
    id: '7',
    name: 'Công ty G',
    email: 'contact@companyg.com',
    phone: '0907890123',
    status: 'pending',
    value: '$40,000',
    createdAt: '2026-03-10',
  },
  {
    id: '8',
    name: 'Công ty H',
    email: 'contact@companyh.com',
    phone: '0908901234',
    status: 'inactive',
    value: '$20,000',
    createdAt: '2025-11-30',
  },
  {
    id: '9',
    name: 'Công ty I',
    email: 'contact@companyi.com',
    phone: '0909012345',
    status: 'active',
    value: '$55,000',
    createdAt: '2026-01-20',
  },
  {
    id: '10',
    name: 'Công ty J',
    email: 'contact@companyj.com',
    phone: '0900123456',
    status: 'active',
    value: '$85,000',
    createdAt: '2026-03-15',
  },
  {
    id: '11',
    name: 'Công ty K',
    email: 'contact@companyk.com',
    phone: '0901234560',
    status: 'pending',
    value: '$35,000',
    createdAt: '2026-03-12',
  },
  {
    id: '12',
    name: 'Công ty L',
    email: 'contact@companyl.com',
    phone: '0902234567',
    status: 'active',
    value: '$70,000',
    createdAt: '2026-02-28',
  },
];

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
        className="text-blue-600 hover:underline text-sm"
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
      const statusLabel = {
        active: 'Hoạt Động',
        inactive: 'Không Hoạt Động',
        pending: 'Đang Chờ',
      };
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
          {statusLabel[status as keyof typeof statusLabel]}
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
          className="px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-xs font-medium"
        >
          Sửa
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            console.log('Delete:', info.row.original);
          }}
          className="px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 text-xs font-medium"
        >
          Xóa
        </button>
      </div>
    ),
  },
];

export default function CustomersPage() {
  const handleRowClick = (customer: Customer) => {
    console.log('Clicked customer:', customer);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">👥 Quản Lý Khách Hàng</h1>
          <p className="text-gray-600 mt-2">Quản lý danh sách khách hàng của bạn</p>
        </div>
        <button className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
          + Thêm Khách Hàng
        </button>
      </div>

      <DataTable<Customer>
        data={sampleData}
        columns={columns}
        pageSize={10}
        enableSearch={true}
        enableSorting={true}
        enablePagination={true}
        searchPlaceholder="Tìm kiếm theo tên, email, điện thoại..."
        onRowClick={handleRowClick}
      />
    </div>
  );
}
