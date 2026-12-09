interface LandingPageProps {
  onLogin: () => void;
  onBlog: () => void;
  onContact: () => void;
  onTestimonials: () => void;
}

export function LandingPage({ onLogin, onBlog, onContact, onTestimonials }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex flex-col items-center justify-center shadow-lg">
                <div className="text-white" style={{ fontSize: '1rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                  SD
                </div>
              </div>
              <span className="text-xl text-gray-800">صوف دور</span>
            </div>
            <div className="hidden md:flex gap-6">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">المزايا</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">الخدمات</a>
              <button onClick={onTestimonials} className="text-gray-700 hover:text-blue-600 transition-colors">آراء العملاء</button>
              <button onClick={onBlog} className="text-gray-700 hover:text-blue-600 transition-colors">المدونة</button>
              <button onClick={onContact} className="text-gray-700 hover:text-blue-600 transition-colors">اتصل بنا</button>
            </div>
            <button 
              onClick={onLogin}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                <span className="text-sm">الحل الأمثل لصيانة أجهزتك</span>
              </div>
              <h1 className="text-5xl mb-6 text-gray-900">
                صيانة احترافية لجميع<br/>
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">الأجهزة الكهرومنزلية</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احصل على خدمات صيانة موثوقة وسريعة لثلاجاتك، غسالاتك، مكيفاتك وأفرانك. فنيون معتمدون وضمان على جميع الخدمات.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onLogin}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <span>ابدأ الآن</span>
                  <span>←</span>
                </button>
                <button 
                  onClick={onContact}
                  className="bg-white text-gray-800 px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-200"
                >
                  تواصل معنا
                </button>
              </div>
              <div className="mt-8 flex items-center gap-8">
                <div>
                  <div className="text-3xl text-blue-600 mb-1">+5000</div>
                  <div className="text-sm text-gray-600">عميل راضٍ</div>
                </div>
                <div>
                  <div className="text-3xl text-blue-600 mb-1">98%</div>
                  <div className="text-sm text-gray-600">معدل الرضا</div>
                </div>
                <div>
                  <div className="text-3xl text-blue-600 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">دعم فني</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=600&fit=crop"
                  alt="صيانة الأجهزة"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-200 rounded-3xl -z-0"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-cyan-200 rounded-3xl -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">لماذا تختار صوف دور؟</h2>
            <p className="text-xl text-gray-600">نقدم أفضل الخدمات بأعلى معايير الجودة</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl text-gray-800 mb-3">فنيون معتمدون</h3>
              <p className="text-gray-600 leading-relaxed">
                جميع فنيينا حاصلون على شهادات معتمدة ولديهم خبرة واسعة في صيانة جميع أنواع الأجهزة الكهرومنزلية
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl text-gray-800 mb-3">خدمة سريعة</h3>
              <p className="text-gray-600 leading-relaxed">
                نلتزم بالوصول إليك في الموعد المحدد ونقدم خدمة سريعة وفعّالة لحل جميع مشاكل أجهزتك
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl text-gray-800 mb-3">ضمان شامل</h3>
              <p className="text-gray-600 leading-relaxed">
                نقدم ضمان 30 يوماً على جميع أعمال الصيانة مع قطع غيار أصلية ومعتمدة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">نغطي جميع احتياجات الصيانة المنزلية</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="text-6xl mb-4">❄️</div>
              <h3 className="text-xl text-gray-800 mb-2">صيانة ثلاجات</h3>
              <p className="text-gray-600 mb-4">إصلاح جميع أعطال الثلاجات والفريزرات</p>
              <div className="text-blue-600">من 100 ريال</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="text-6xl mb-4">🌀</div>
              <h3 className="text-xl text-gray-800 mb-2">صيانة غسالات</h3>
              <p className="text-gray-600 mb-4">إصلاح الغسالات الأوتوماتيك ونصف الأوتوماتيك</p>
              <div className="text-blue-600">من 120 ريال</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="text-6xl mb-4">🌬️</div>
              <h3 className="text-xl text-gray-800 mb-2">صيانة مكيفات</h3>
              <p className="text-gray-600 mb-4">صيانة وتنظيف جميع أنواع المكيفات</p>
              <div className="text-blue-600">من 150 ريال</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center">
              <div className="text-6xl mb-4">🔥</div>
              <h3 className="text-xl text-gray-800 mb-2">صيانة أفران</h3>
              <p className="text-gray-600 mb-4">إصلاح الأفران الكهربائية والغاز</p>
              <div className="text-blue-600">من 90 ريال</div>
            </div>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-4xl mb-6">حمّل التطبيق الآن</h2>
          <p className="text-xl mb-8 opacity-90">احصل على خدمات الصيانة بضغطة زر واحدة</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="bg-black text-white px-8 py-4 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <div className="text-right">
                <div className="text-xs opacity-80">متوفر على</div>
                <div className="text-lg">App Store</div>
              </div>
            </a>
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="bg-black text-white px-8 py-4 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              <div className="text-right">
                <div className="text-xs opacity-80">متوفر على</div>
                <div className="text-lg">Google Play</div>
              </div>
            </a>
          </div>
          <p className="mt-8 opacity-80">
            طوّر بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-100">Hoska Dev</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex flex-col items-center justify-center">
                  <div className="text-white" style={{ fontSize: '1rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                    SD
                  </div>
                </div>
                <span className="text-xl">صوف دور</span>
              </div>
              <p className="text-gray-400 text-sm">
                خدمات صيانة احترافية لجميع الأجهزة الكهرومنزلية
              </p>
            </div>
            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <div className="space-y-2 text-sm">
                <button onClick={onBlog} className="block text-gray-400 hover:text-white transition-colors">المدونة</button>
                <button onClick={onTestimonials} className="block text-gray-400 hover:text-white transition-colors">آراء العملاء</button>
                <button onClick={onContact} className="block text-gray-400 hover:text-white transition-colors">اتصل بنا</button>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">الخدمات</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>صيانة ثلاجات</p>
                <p>صيانة غسالات</p>
                <p>صيانة مكيفات</p>
                <p>صيانة أفران</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>📧 info@soufdor.shop</p>
                <p>📱 +966 50 123 4567</p>
                <p>🌐 https://soufdor.shop</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 صوف دور. جميع الحقوق محفوظة.</p>
            <p className="mt-2">
              طوّر بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
