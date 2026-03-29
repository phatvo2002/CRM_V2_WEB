'use client';

import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#F0F4F8' }}>
      {/* Left panel — brand */}
      <div
        style={{
          width: '45%',
          background: 'linear-gradient(160deg, #00823C 0%, #00A84F 45%, #059669 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
        className="hidden md:flex"
      >
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-80px', left: '-80px', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: '-100px', right: '-60px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', top: '40%', left: '60%', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '320px' }}>
          {/* Logo */}
          <div style={{
            width: '72px', height: '72px',
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            border: '1px solid rgba(255,255,255,0.25)',
          }}>
            <span style={{ fontSize: '32px', fontWeight: 800, color: '#fff', letterSpacing: '-1px' }}>C</span>
          </div>

          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '12px', lineHeight: 1.2 }}>
            CRM V2
          </h1>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.8)', marginBottom: '40px', lineHeight: 1.6 }}>
            Hệ thống quản lý quan hệ khách hàng toàn diện
          </p>

          {/* Feature highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
            {[
              { icon: '📊', title: 'Dashboard thông minh', desc: 'Theo dõi KPI theo thời gian thực' },
              { icon: '🤝', title: 'Quản lý khách hàng', desc: '360° view về mỗi khách hàng' },
              { icon: '🚀', title: 'Pipeline bán hàng', desc: 'Tối ưu hoá quy trình chốt deal' },
            ].map((f, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  background: 'rgba(255,255,255,0.10)',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <span style={{ fontSize: '20px', flexShrink: 0 }}>{f.icon}</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#fff' }}>{f.title}</p>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        background: '#F0F4F8',
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }} className="animate-scaleIn">
          {/* Mobile logo */}
          <div className="md:hidden" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              width: '56px', height: '56px',
              background: 'linear-gradient(135deg, #00823C, #00A84F)',
              borderRadius: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
            }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: '#fff' }}>C</span>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--color-text-primary)' }}>CRM V2</h1>
          </div>

          {/* Card */}
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '36px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)',
            border: '1px solid var(--color-border)',
          }}>
            <div style={{ marginBottom: '28px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '6px' }}>
                Đăng nhập
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                Nhập thông tin tài khoản để tiếp tục
              </p>
            </div>

            <LoginForm />

            {/* Demo info */}
            <div style={{
              marginTop: '24px',
              paddingTop: '20px',
              borderTop: '1px solid var(--color-border)',
            }}>
              <div style={{
                background: 'var(--color-primary-50)',
                border: '1px solid var(--color-primary-100)',
                borderRadius: '8px',
                padding: '12px 14px',
              }}>
                <p style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '6px' }}>
                  🔑 Tài khoản Demo
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <p style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                    Email: <span style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--color-text-primary)' }}>admin@crm.com</span>
                  </p>
                  <p style={{ fontSize: '11.5px', color: 'var(--color-text-secondary)' }}>
                    Mật khẩu: <span style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--color-text-primary)' }}>Admin@123</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '20px' }}>
            © 2026 CRM V2. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </div>
    </div>
  );
}
