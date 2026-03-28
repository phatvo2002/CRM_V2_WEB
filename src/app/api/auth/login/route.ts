import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: 'Email và mật khẩu là bắt buộc',
        },
        { status: 400 }
      );
    }

    // Mock authentication - trong thực tế sẽ gọi backend
    // Demo: Chấp nhận bất kỳ email/password nào
    if (email && password.length >= 6) {
      const user = {
        id: '1',
        name: email.split('@')[0],
        email: email,
        role: 'user' as const,
        createdAt: new Date(),
      };

      const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString(
        'base64'
      );

      const response = NextResponse.json(
        {
          success: true,
          message: 'Đăng nhập thành công',
          data: {
            user,
            token,
          },
        },
        { status: 200 }
      );

      // Set token in cookie
      response.cookies.set({
        name: 'token',
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 hours
        path: '/',
      });

      return response;
    } else {
      return NextResponse.json(
        {
          success: false,
          error: 'Email hoặc mật khẩu không hợp lệ',
        },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Lỗi máy chủ',
      },
      { status: 500 }
    );
  }
}
