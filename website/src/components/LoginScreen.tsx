import { User } from '../App';
import { useState } from 'react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
  onBackToWebsite?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms, onBackToWebsite }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@soufdor.shop';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'أحمد عبدالله',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        onLogin(demoUser);
      }, 500);
    } else {
      setError('بيانات الدخول غير صحيحة. الرجاء استخدام إنشاء حساب جديد.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-600 to-blue-700 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl flex flex-col items-center justify-center shadow-xl p-4">
              <div className="text-white mb-1" style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                SD
              </div>
              <div className="text-white/90 text-xs tracking-wider">SOUF DOR</div>
            </div>
          </div>
          <h2 className="text-gray-800 mb-2">صوف دور</h2>
          <p className="text-gray-600">خدمات صيانة الأجهزة الكهرومنزلية</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-blue-500 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded" />
              <span className="text-gray-600">تذكرني</span>
            </label>
            <button type="button" className="text-blue-600 hover:text-blue-700" onClick={onForgotPassword}>
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl py-4 px-6 transition-all shadow-md hover:shadow-lg"
          >
            تسجيل الدخول
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          ليس لديك حساب؟{' '}
          <button className="text-blue-600 hover:text-blue-700" onClick={onSignUp}>
            إنشاء حساب جديد
          </button>
        </p>

        {/* Privacy & Terms */}
        <div className="mt-4 text-center text-xs text-gray-500">
          <p>
            باستخدامك للتطبيق، فإنك توافق على{' '}
            <button onClick={onPrivacy} className="text-blue-600 hover:underline">
              سياسة الخصوصية
            </button>
            {' '}و{' '}
            <button onClick={onTerms} className="text-blue-600 hover:underline">
              شروط الاستخدام
            </button>
          </p>
        </div>

        {/* Back to Website */}
        {onBackToWebsite && (
          <div className="mt-4 text-center text-sm text-gray-500">
            <button className="text-blue-600 hover:underline" onClick={onBackToWebsite}>
              العودة إلى الموقع الإلكتروني
            </button>
          </div>
        )}
      </div>
    </div>
  );
}