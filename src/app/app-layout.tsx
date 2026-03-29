'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Tổng quan hoạt động kinh doanh' },
  '/customers': { title: 'Khách hàng', subtitle: 'Quản lý danh sách khách hàng' },
  '/deals': { title: 'Cơ hội bán hàng', subtitle: 'Theo dõi pipeline bán hàng' },
  '/tasks': { title: 'Nhiệm vụ', subtitle: 'Quản lý công việc và lịch làm việc' },
  '/reports': { title: 'Báo cáo', subtitle: 'Phân tích và thống kê kinh doanh' },
  '/settings': { title: 'Cài đặt', subtitle: 'Cấu hình hệ thống' },
  '/admin/users': { title: 'Quản lý user', subtitle: 'Danh sách tài khoản người dùng' },
  '/admin/permissions': { title: 'Phân quyền', subtitle: 'Cấu hình quyền truy cập' },
  '/admin/menu-settings': { title: 'Cài đặt menu', subtitle: 'Tùy chỉnh giao diện menu' },
};

function BellIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname() || '';
  const [isLoading, setIsLoading] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const pageInfo = pageTitles[pathname] || { title: 'CRM V2', subtitle: 'Hệ thống quản lý khách hàng' };

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else {
      setIsLoading(false);
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  };

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
        <div className="text-center animate-scaleIn">
          {/* Spinner */}
          <div style={{
            width: '44px', height: '44px', margin: '0 auto 16px',
            border: '3px solid var(--color-border)',
            borderTopColor: 'var(--color-primary)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }} />
          <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', fontWeight: 500 }}>Đang tải hệ thống...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--color-bg)', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Top header */}
        <header style={{
          height: '56px',
          background: '#fff',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          flexShrink: 0,
          boxShadow: 'var(--shadow-sm)',
          zIndex: 20,
        }}>
          {/* Left: page title */}
          <div>
            <h2 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
              {pageInfo.title}
            </h2>
            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 400 }}>
              {pageInfo.subtitle}
            </p>
          </div>

          {/* Right: actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Search bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '6px 12px',
              width: '220px',
              cursor: 'text',
            }}>
              <span style={{ color: 'var(--color-text-muted)' }}><SearchIcon /></span>
              <input
                placeholder="Tìm kiếm nhanh..."
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '12.5px',
                  color: 'var(--color-text-primary)',
                  width: '100%',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            {/* Bell */}
            <button
              style={{
                position: 'relative',
                width: '36px', height: '36px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                background: '#fff',
                cursor: 'pointer',
                color: 'var(--color-text-secondary)',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg)')}
              onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
            >
              <BellIcon />
              <span style={{
                position: 'absolute', top: '6px', right: '6px',
                width: '7px', height: '7px',
                background: 'var(--color-danger)',
                borderRadius: '50%',
                border: '1.5px solid #fff',
              }} />
            </button>

            {/* Divider */}
            <div style={{ width: '1px', height: '24px', background: 'var(--color-border)' }} />

            {/* User menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 8px 4px 4px',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border)',
                  background: '#fff',
                  cursor: 'pointer',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-bg)')}
                onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
              >
                {/* Avatar */}
                <div className="avatar avatar-md avatar-green" style={{
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
                  color: '#fff',
                }}>
                  {getInitials(user?.name)}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <p style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>{user?.name || 'Admin'}</p>
                  <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: 1.2 }}>{user?.role || 'Administrator'}</p>
                </div>
                <span style={{ color: 'var(--color-text-muted)', marginLeft: '2px' }}><ChevronDownIcon /></span>
              </button>

              {/* Dropdown */}
              {showUserMenu && (
                <div
                  className="animate-scaleIn"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    background: '#fff',
                    border: '1px solid var(--color-border)',
                    borderRadius: '10px',
                    boxShadow: 'var(--shadow-lg)',
                    padding: '8px',
                    minWidth: '180px',
                    zIndex: 99,
                  }}
                >
                  <div style={{ padding: '8px 12px 12px', borderBottom: '1px solid var(--color-border)', marginBottom: '8px' }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{user?.name}</p>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{user?.role}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      border: 'none',
                      background: 'transparent',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--color-danger)',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FEF2F2')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <LogoutIcon /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', background: 'var(--color-bg)' }}>
          <div style={{ padding: '24px', minHeight: '100%' }} className="animate-fadeInUp">
            {children}
          </div>
        </main>
      </div>

      {/* Click outside to close user menu */}
      {showUserMenu && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 50 }}
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </div>
  );
}
