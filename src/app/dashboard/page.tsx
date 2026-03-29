'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

/* ── Tiny icon helpers ── */
function TrendUpIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function BriefcaseIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
function CheckSquareIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}
function DollarSignIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}
function ArrowRightIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Tổng khách hàng',
      value: '124',
      icon: <UsersIcon />,
      iconBg: 'rgba(0,130,60,0.10)',
      iconColor: '#00823C',
      change: '+12',
      changeLabel: 'tuần này',
      positive: true,
      border: 'stat-card-primary',
    },
    {
      label: 'Cơ hội kinh doanh',
      value: '28',
      icon: <BriefcaseIcon />,
      iconBg: 'rgba(59,130,246,0.10)',
      iconColor: '#2563EB',
      change: '+5',
      changeLabel: 'tuần này',
      positive: true,
      border: 'stat-card-blue',
    },
    {
      label: 'Nhiệm vụ hôm nay',
      value: '12',
      icon: <CheckSquareIcon />,
      iconBg: 'rgba(139,92,246,0.10)',
      iconColor: '#7C3AED',
      change: '3',
      changeLabel: 'hoàn thành',
      positive: true,
      border: 'stat-card-purple',
    },
    {
      label: 'Tổng giá trị giao dịch',
      value: '2.5 tỷ',
      icon: <DollarSignIcon />,
      iconBg: 'rgba(245,158,11,0.10)',
      iconColor: '#D97706',
      change: '+18%',
      changeLabel: 'tháng này',
      positive: true,
      border: 'stat-card-orange',
    },
  ];

  const recentCustomers = [
    { id: 1, name: 'Công ty TNHH A', email: 'contact@companya.com', status: 'active', value: '50 triệu', initials: 'CA', color: 'avatar-green' },
    { id: 2, name: 'Công ty CP B', email: 'contact@companyb.com', status: 'active', value: '75 triệu', initials: 'CB', color: 'avatar-blue' },
    { id: 3, name: 'Công ty TNHH C', email: 'contact@companyc.com', status: 'potential', value: '30 triệu', initials: 'CC', color: 'avatar-orange' },
    { id: 4, name: 'Tập đoàn D', email: 'contact@companyd.com', status: 'active', value: '120 triệu', initials: 'TD', color: 'avatar-purple' },
  ];

  const recentDeals = [
    { id: 1, title: 'Dự án phần mềm A', customer: 'Công ty TNHH A', stage: 'negotiation', stageLabel: 'Thương lượng', value: '50 triệu', dueDate: '2026-04-15' },
    { id: 2, title: 'Gói tư vấn B', customer: 'Công ty CP B', stage: 'proposal', stageLabel: 'Báo giá', value: '75 triệu', dueDate: '2026-04-20' },
    { id: 3, title: 'Hợp đồng dịch vụ C', customer: 'Công ty TNHH C', stage: 'lead', stageLabel: 'Tiếp cận', value: '30 triệu', dueDate: '2026-04-10' },
  ];

  const upcomingTasks = [
    { id: 1, title: 'Gọi điện khách hàng A', dueDate: '29/03/2026', priority: 'high', priorityLabel: 'Quan trọng', status: 'pending' },
    { id: 2, title: 'Gửi báo giá Công ty B', dueDate: '30/03/2026', priority: 'medium', priorityLabel: 'Bình thường', status: 'pending' },
    { id: 3, title: 'Họp team bán hàng', dueDate: '31/03/2026', priority: 'high', priorityLabel: 'Quan trọng', status: 'in-progress' },
    { id: 4, title: 'Review báo cáo tháng 3', dueDate: '01/04/2026', priority: 'medium', priorityLabel: 'Bình thường', status: 'pending' },
  ];

  const getStageBadge = (stage: string) => {
    const map: Record<string, string> = {
      lead: 'badge-info',
      proposal: 'badge-warning',
      negotiation: 'badge-purple',
      won: 'badge-success',
      lost: 'badge-danger',
    };
    return map[stage] || 'badge-neutral';
  };

  const getPriorityBadge = (p: string) => p === 'high' ? 'badge-danger' : p === 'medium' ? 'badge-warning' : 'badge-success';

  const getStatusStyle = (s: string) => {
    if (s === 'in-progress') return { color: '#2563EB', label: '⟳ Đang làm' };
    if (s === 'completed') return { color: '#15803D', label: '✓ Hoàn thành' };
    return { color: 'var(--color-text-muted)', label: '○ Chờ xử lý' };
  };

  const monthlyData = [
    { month: 'Tháng 1', value: 65, formatted: '650 triệu' },
    { month: 'Tháng 2', value: 78, formatted: '780 triệu' },
    { month: 'Tháng 3', value: 84, formatted: '840 triệu' },
  ];

  const pipelineData = [
    { stage: 'Lead', count: 24, pct: 35, color: '#3B82F6' },
    { stage: 'Báo giá', count: 16, pct: 24, color: '#F59E0B' },
    { stage: 'Thương lượng', count: 12, pct: 18, color: '#8B5CF6' },
    { stage: 'Thắng', count: 68, pct: 100, color: '#00823C' },
  ];

  const today = new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Welcome Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #00823C 0%, #00A84F 50%, #059669 100%)',
          borderRadius: '12px',
          padding: '24px 28px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="animate-fadeInUp"
      >
        {/* decorative circles */}
        <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '160px', height: '160px', background: 'rgba(255,255,255,0.07)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-20px', right: '120px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        <div>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 500, marginBottom: '4px' }}>{today}</p>
          <h1 style={{ color: '#fff', fontSize: '22px', fontWeight: 700, lineHeight: 1.3 }}>
            Xin chào, <span style={{ color: '#A7F3D0' }}>{user?.name || 'Admin'}</span>! 👋
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '6px' }}>
            Bạn có <strong style={{ color: '#fff' }}>3 nhiệm vụ</strong> cần hoàn thành hôm nay và <strong style={{ color: '#fff' }}>2 cơ hội</strong> đang chờ phản hồi.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }} className="stagger">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`misa-card misa-card-hover animate-fadeInUp ${stat.border}`}
            style={{ padding: '18px 20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{
                width: '40px', height: '40px',
                borderRadius: '10px',
                background: stat.iconBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: stat.iconColor,
              }}>
                {stat.icon}
              </div>
              <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '12px', fontWeight: 600, color: '#16A34A' }}>
                <TrendUpIcon /> {stat.change}
              </span>
            </div>
            <p style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', fontWeight: 500, marginBottom: '4px' }}>{stat.label}</p>
            <p style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-text-primary)', lineHeight: 1 }}>{stat.value}</p>
            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>{stat.changeLabel}</p>
          </div>
        ))}
      </div>

      {/* Row 2: Quick actions + Customers table */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '16px', alignItems: 'start' }}>
        {/* Quick actions */}
        <div className="misa-card animate-fadeInUp" style={{ padding: '16px' }}>
          <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '12px' }}>Hành động nhanh</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { href: '/customers', label: 'Thêm khách hàng', color: '#00823C', bg: '#E8F5ED' },
              { href: '/deals', label: 'Tạo cơ hội mới', color: '#2563EB', bg: '#EFF6FF' },
              { href: '/tasks', label: 'Thêm nhiệm vụ', color: '#7C3AED', bg: '#F5F3FF' },
            ].map(action => (
              <Link
                key={action.href}
                href={action.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: action.bg,
                  color: action.color,
                  fontSize: '12.5px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'opacity 0.15s ease, transform 0.15s ease',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.85'; (e.currentTarget as HTMLElement).style.transform = 'translateX(3px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.transform = 'translateX(0)'; }}
              >
                <PlusIcon /> {action.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent customers */}
        <div className="misa-card animate-fadeInUp" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>Khách hàng gần đây</p>
            <Link href="/customers" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)', textDecoration: 'none' }}>
              Xem tất cả <ArrowRightIcon />
            </Link>
          </div>
          <table className="misa-table">
            <thead>
              <tr>
                <th>Khách hàng</th>
                <th>Email</th>
                <th>Trạng thái</th>
                <th style={{ textAlign: 'right' }}>Giá trị</th>
              </tr>
            </thead>
            <tbody>
              {recentCustomers.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className={`avatar avatar-sm ${c.color}`}>{c.initials}</div>
                      <span style={{ fontWeight: 600 }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{c.email}</td>
                  <td>
                    <span className={`badge-misa ${c.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                      {c.status === 'active' ? 'Đang hoạt động' : 'Tiềm năng'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--color-text-primary)' }}>{c.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 3: Deals + Tasks */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Deals */}
        <div className="misa-card animate-fadeInUp" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>Cơ hội gần đây</p>
            <Link href="/deals" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)', textDecoration: 'none' }}>
              Xem tất cả <ArrowRightIcon />
            </Link>
          </div>
          <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentDeals.map(deal => (
              <div
                key={deal.id}
                style={{
                  padding: '12px 14px',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  transition: 'border-color 0.15s, background 0.15s',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)'; (e.currentTarget as HTMLElement).style.background = 'var(--color-primary-50)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.background = '#fff'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '13px', color: 'var(--color-text-primary)' }}>{deal.title}</p>
                    <p style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>{deal.customer}</p>
                  </div>
                  <span className={`badge-misa ${getStageBadge(deal.stage)}`}>{deal.stageLabel}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{deal.value}</span>
                  <span style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Hạn: {new Date(deal.dueDate).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div className="misa-card animate-fadeInUp" style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)' }}>Nhiệm vụ sắp tới</p>
            <Link href="/tasks" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)', textDecoration: 'none' }}>
              Xem tất cả <ArrowRightIcon />
            </Link>
          </div>
          <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {upcomingTasks.map(task => {
              const st = getStatusStyle(task.status);
              return (
                <div
                  key={task.id}
                  style={{
                    padding: '12px 14px',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    transition: 'border-color 0.15s, background 0.15s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)'; (e.currentTarget as HTMLElement).style.background = 'var(--color-primary-50)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLElement).style.background = '#fff'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <p style={{ fontWeight: 600, fontSize: '13px', color: 'var(--color-text-primary)' }}>{task.title}</p>
                    <span className={`badge-misa ${getPriorityBadge(task.priority)}`}>{task.priorityLabel}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: 500, color: st.color }}>{st.label}</span>
                    <span style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>{task.dueDate}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 4: Performance */}
      <div className="misa-card animate-fadeInUp" style={{ padding: '20px 24px' }}>
        <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '20px' }}>📊 Hiệu suất bán hàng</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {/* Monthly revenue bars */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Doanh thu theo tháng</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {monthlyData.map(item => (
                <div key={item.month}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{item.month}</span>
                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{item.formatted}</span>
                  </div>
                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${item.value}%`, background: 'linear-gradient(90deg, var(--color-primary), var(--color-primary-light))' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pipeline bán hàng</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {pipelineData.map(item => (
                <div key={item.stage}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                      <span style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{item.stage}</span>
                    </div>
                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{item.count} deals</span>
                  </div>
                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: `${item.pct}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
