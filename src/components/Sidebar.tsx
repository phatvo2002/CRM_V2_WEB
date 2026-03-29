'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebarStore } from '@/store/sidebarStore';
import { useState } from 'react';

interface MenuItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  submenu?: MenuItem[];
  badge?: string | number;
}

/* ── Icon helpers ── */
const icons = {
  dashboard: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  customers: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  deals: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  tasks: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  reports: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  settings: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  admin: (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  users: (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  permissions: (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  menu: (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  chevronDown: (
    <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  hamburger: (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
};

const menuItems: MenuItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: icons.dashboard },
  { label: 'Khách hàng', href: '/customers', icon: icons.customers, badge: 124 },
  { label: 'Cơ hội bán hàng', href: '/deals', icon: icons.deals, badge: 28 },
  { label: 'Nhiệm vụ', href: '/tasks', icon: icons.tasks, badge: 12 },
  {
    label: 'Quản trị hệ thống',
    icon: icons.admin,
    submenu: [
      { label: 'Quản lý user', href: '/admin/users', icon: icons.users },
      { label: 'Phân quyền', href: '/admin/permissions', icon: icons.permissions },
      { label: 'Cài đặt menu', href: '/admin/menu-settings', icon: icons.menu },
    ],
  },
  { label: 'Báo cáo', href: '/reports', icon: icons.reports },
  { label: 'Cài đặt', href: '/settings', icon: icons.settings },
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

  const renderMenuItems = (items: MenuItem[], isSubmenu = false) => (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '2px' }}>
      {items.map((item) => {
        const hasSubmenu = item.submenu && item.submenu.length > 0;
        const isExpanded = expandedMenus.includes(item.label);
        const isItemActive = isActive(item.href);

        return (
          <li key={item.label}>
            {hasSubmenu ? (
              <button
                onClick={() => toggleSubmenu(item.label)}
                className={`nav-item${isExpanded ? ' active' : ''}`}
                style={{
                  width: '100%',
                  justifyContent: isOpen ? 'space-between' : 'center',
                  padding: isOpen ? '8px 10px' : '8px',
                }}
                title={!isOpen ? item.label : ''}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                  <span style={{ color: isExpanded ? 'var(--color-primary)' : 'var(--color-text-muted)', flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  {isOpen && <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>}
                </div>
                {isOpen && (
                  <span style={{
                    color: 'var(--color-text-muted)',
                    flexShrink: 0,
                    transition: 'transform 0.2s ease',
                    display: 'inline-flex',
                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}>
                    {icons.chevronDown}
                  </span>
                )}
              </button>
            ) : isSubmenu ? (
              <Link
                href={item.href || '#'}
                onClick={() => { if (typeof window !== 'undefined' && window.innerWidth < 768) closeSidebar(); }}
                className={`submenu-item${isItemActive ? ' active' : ''}`}
              >
                <span style={{ color: isItemActive ? 'var(--color-primary)' : 'var(--color-text-muted)', flexShrink: 0 }}>
                  {item.icon}
                </span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
              </Link>
            ) : (
              <Link
                href={item.href || '#'}
                onClick={() => { if (typeof window !== 'undefined' && window.innerWidth < 768) closeSidebar(); }}
                className={`nav-item${isItemActive ? ' active' : ''}`}
                style={{ padding: isOpen ? '8px 10px' : '8px', justifyContent: isOpen ? 'flex-start' : 'center' }}
                title={!isOpen ? item.label : ''}
              >
                <span style={{ color: isItemActive ? 'var(--color-primary)' : 'var(--color-text-muted)', flexShrink: 0 }}>
                  {item.icon}
                </span>
                {isOpen && (
                  <>
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
                    {item.badge !== undefined && (
                      <span style={{
                        background: isItemActive ? 'rgba(0,130,60,0.15)' : '#F1F5F9',
                        color: isItemActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '1px 7px',
                        borderRadius: '100px',
                        flexShrink: 0,
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            )}

            {/* Submenu */}
            {hasSubmenu && isOpen && (
              <div style={{
                overflow: 'hidden',
                maxHeight: isExpanded ? '300px' : '0px',
                transition: 'max-height 0.3s ease',
              }}>
                <div style={{ paddingBottom: '4px' }}>
                  {renderMenuItems(item.submenu!, true)}
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Desktop: sidebar is in flex flow (static). Mobile: fixed overlay */}
      <aside
        className="sidebar-aside"
        style={{
          width: isOpen ? 'var(--sidebar-width)' : 'var(--sidebar-collapsed)',
          background: 'var(--sidebar-bg)',
          borderRight: '1px solid var(--color-border)',
          transition: 'width 0.25s cubic-bezier(0.4,0,0.2,1)',
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)',
          flexShrink: 0,
          zIndex: 40,
        }}
      >
        {/* Logo header */}
        <div style={{
          height: '56px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: isOpen ? 'space-between' : 'center',
          padding: isOpen ? '0 14px' : '0 12px',
          flexShrink: 0,
        }}>
          {isOpen && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="animate-fadeIn">
              <div style={{
                width: '30px', height: '30px',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: '13px' }}>C</span>
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '14px', color: 'var(--color-text-primary)', lineHeight: 1.2 }}>CRM V2</p>
                <p style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontWeight: 500 }}>Quản lý khách hàng</p>
              </div>
            </div>
          )}
          {!isOpen && (
            <div style={{
              width: '30px', height: '30px',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '13px' }}>C</span>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            style={{
              padding: '6px',
              borderRadius: '6px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.15s ease',
              flexShrink: 0,
              marginLeft: isOpen ? '4px' : '0',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--color-primary-50)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            title={isOpen ? 'Thu gọn' : 'Mở rộng'}
          >
            {icons.hamburger}
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }} className="sidebar-nav">
          {isOpen && (
            <p className="nav-section-label animate-fadeIn">CHÍNH</p>
          )}
          {renderMenuItems(menuItems.slice(0, 4))}

          <div style={{ height: '8px' }} />
          {isOpen && (
            <p className="nav-section-label animate-fadeIn">HỆ THỐNG</p>
          )}
          {renderMenuItems(menuItems.slice(4))}
        </nav>

        {/* Footer */}
        {isOpen && (
          <div style={{ borderTop: '1px solid var(--color-border)', padding: '10px 16px' }} className="animate-fadeIn">
            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
              © 2026 CRM V2 · v2.0.0
            </p>
          </div>
        )}
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)', zIndex: 30 }}
          className="md:hidden animate-fadeIn"
          onClick={closeSidebar}
        />
      )}
    </>
  );
}
