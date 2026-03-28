'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebarStore } from '@/store/sidebarStore';
import { useState } from 'react';

interface MenuItem {
  label: string;
  href?: string;
  icon: string;
  submenu?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: '📊' },
  { label: 'Khách hàng', href: '/customers', icon: '👥' },
  { label: 'Cơ hội bán hàng', href: '/deals', icon: '💼' },
  { label: 'Nhiệm vụ', href: '/tasks', icon: '✓' },
  {
    label: 'Quản trị hệ thống',
    icon: '⚙️',
    submenu: [
      { label: 'Quản lý user', href: '/admin/users', icon: '👤' },
      { label: 'Phân quyền', href: '/admin/permissions', icon: '🔐' },
      { label: 'Cài đặt menu', href: '/admin/menu-settings', icon: '📋' },
    ],
  },
  { label: 'Báo cáo', href: '/reports', icon: '📈' },
  { label: 'Cài đặt', href: '/settings', icon: '⚙️' },
];

export default function Sidebar() {
  const pathname = usePathname() || '';
  const { isOpen, toggleSidebar, closeSidebar } = useSidebarStore();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const isActive = (href?: string) => {
    if (!href) return false;
    return pathname === href || pathname.startsWith(href + '/');
  };

  const toggleSubmenu = (label: string) => {
    setExpandedMenus((prev) =>
      prev.includes(label) ? prev.filter((m) => m !== label) : [...prev, label]
    );
  };

  const renderMenuItems = (items: MenuItem[], isSubmenu = false) => {
    return (
      <ul className={`space-y-2 ${isSubmenu ? 'pl-4 border-l border-blue-400' : ''}`}>
        {items.map((item) => {
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isExpanded = expandedMenus.includes(item.label);
          const isItemActive = isActive(item.href);

          return (
            <li key={item.label}>
              {hasSubmenu ? (
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  className={`w-full flex items-center gap-3 px-3 md:px-4 py-3 rounded-lg transition-all duration-200 justify-between ${
                    isExpanded
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                  title={!isOpen ? item.label : ''}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    {isOpen && (
                      <span className="font-medium truncate">{item.label}</span>
                    )}
                  </div>
                  {isOpen && (
                    <span
                      className={`text-lg transition-transform duration-200 flex-shrink-0 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                  )}
                </button>
              ) : (
                <Link
                  href={item.href || '#'}
                  onClick={() => {
                    if (window.innerWidth < 768) closeSidebar();
                  }}
                  title={!isOpen ? item.label : ''}
                  className={`flex items-center gap-3 px-3 md:px-4 py-3 rounded-lg transition-all duration-200 justify-center md:justify-start ${
                    isItemActive
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500 shadow-sm'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {isOpen && <span className="font-medium">{item.label}</span>}
                </Link>
              )}

              {/* Submenu */}
              {hasSubmenu && isOpen && (
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isExpanded ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="mt-2 space-y-1">
                    {renderMenuItems(item.submenu!, true)}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-gray-200 text-gray-900 shadow-sm transition-all duration-300 flex flex-col h-screen fixed md:static z-40`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          {isOpen && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900">CRM V2</h1>
              <p className="text-gray-600 text-xs mt-1">Quản lý CRM</p>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors flex-shrink-0"
            title={isOpen ? 'Ẩn sidebar' : 'Hiện sidebar'}
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto py-6 px-2 md:px-4">
          {renderMenuItems(menuItems)}
        </nav>

        {/* Footer Section */}
        <div className="p-2 md:p-4 border-t border-gray-200">
          <p className={`text-xs text-gray-500 text-center ${!isOpen && 'hidden'}`}>
            © 2026 CRM V2
          </p>
        </div>
      </aside>

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={closeSidebar}
        />
      )}
    </>
  );
}
