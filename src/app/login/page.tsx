'use client';

import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8 md:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              CRM V2
            </h1>
            <p className="text-gray-600">
              Hệ thống quản lý quan hệ khách hàng
            </p>
          </div>

          <LoginForm />

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              Thông tin đăng nhập demo:
              <br />
              Email: <strong>admin@crm.com</strong>
              <br />
              Mật khẩu: <strong>Admin@123</strong>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center text-white text-sm">
          <p>© 2026 CRM V2. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
