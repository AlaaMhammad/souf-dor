interface TestimonialsPageProps {
  onBack: () => void;
}

export function TestimonialsPage({ onBack }: TestimonialsPageProps) {
  const testimonials = [
    {
      id: 1,
      name: 'أحمد المالكي',
      role: 'عميل منذ 6 أشهر',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تطبيق رائع! تمكنت من طلب صيانة لثلاجتي في دقائق معدودة. الفني وصل في الموعد المحدد وأصلح العطل بسرعة واحترافية. أنصح بالتطبيق بشدة.',
      service: 'صيانة ثلاجات',
      date: '10 ديسمبر 2024'
    },
    {
      id: 2,
      name: 'سارة العتيبي',
      role: 'عميلة منذ 4 أشهر',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'كنت متخوفة في البداية لكن الخدمة فاقت توقعاتي. الفني كان محترفاً جداً وشرح لي المشكلة بالتفصيل. الأسعار معقولة والضمان يعطي راحة بال.',
      service: 'صيانة غسالات',
      date: '5 ديسمبر 2024'
    },
    {
      id: 3,
      name: 'عبدالله القحطاني',
      role: 'عميل منذ 8 أشهر',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'استخدمت التطبيق أكثر من مرة لصيانة مكيفات منزلي. الخدمة دائماً ممتازة والفنيون مدربون جيداً. نظام التقييم والضمان يعطي ثقة كبيرة.',
      service: 'صيانة مكيفات',
      date: '1 ديسمبر 2024'
    },
    {
      id: 4,
      name: 'فاطمة الدوسري',
      role: 'عميلة منذ 3 أشهر',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تجربة رائعة من البداية للنهاية. التطبيق سهل الاستخدام وخدمة العملاء متعاونة جداً. صلحوا فرني بسرعة والسعر كان منافس جداً.',
      service: 'صيانة أفران',
      date: '28 نوفمبر 2024'
    },
    {
      id: 5,
      name: 'محمد الشهري',
      role: 'عميل منذ 10 أشهر',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل تطبيق للصيانة المنزلية في السعودية. استخدمته لصيانة ثلاجتي وغسالتي. الفنيون ملتزمون بالمواعيد ومعهم قطع غيار أصلية. خدمة 10/10',
      service: 'صيانة متعددة',
      date: '20 نوفمبر 2024'
    },
    {
      id: 6,
      name: 'نورة الغامدي',
      role: 'عميلة منذ 5 أشهر',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      rating: 5,
      text: 'الدعم الفني ممتاز! كان عندي استفسار عن الضمان وردوا علي بسرعة وبوضوح. التطبيق بسيط وسهل حتى لغير المتخصصين في التكنولوجيا.',
      service: 'صيانة مكيفات',
      date: '15 نوفمبر 2024'
    },
    {
      id: 7,
      name: 'خالد الحربي',
      role: 'عميل منذ سنة',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'عميل دائم للتطبيق. استخدمته أكثر من 10 مرات ودائماً الخدمة ممتازة. نظام الحجز سهل والأسعار شفافة. برنامج الولاء للعملاء الدائمين ميزة رائعة.',
      service: 'جميع الخدمات',
      date: '10 نوفمبر 2024'
    },
    {
      id: 8,
      name: 'ريم العمري',
      role: 'عميلة منذ 7 أشهر',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      rating: 5,
      text: 'كنت محتاجة صيانة عاجلة للثلاجة وصل الفني خلال ساعتين فقط! سرعة الاستجابة والاحترافية تستحق التقدير. شكراً لفريق صوف دور.',
      service: 'صيانة ثلاجات',
      date: '5 نوفمبر 2024'
    },
    {
      id: 9,
      name: 'عمر الزهراني',
      role: 'عميل منذ 2 أشهر',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
      rating: 5,
      text: 'التطبيق سهّل علي حياتي كثير. بدل ما أدور على فني وأنتظر ساعات، الآن أطلب الخدمة من الجوال ويجيني الفني في نفس اليوم. مريح جداً!',
      service: 'صيانة غسالات',
      date: '1 نوفمبر 2024'
    }
  ];

  const stats = [
    { number: '+5000', label: 'عميل راضٍ', icon: '👥' },
    { number: '98%', label: 'معدل الرضا', icon: '⭐' },
    { number: '+10000', label: 'طلب منجز', icon: '✅' },
    { number: '4.9', label: 'التقييم', icon: '🌟' }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <button 
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <span>→</span>
            <span>العودة للرئيسية</span>
          </button>
          <h1 className="text-5xl mb-4">آراء عملائنا</h1>
          <p className="text-xl opacity-90">اقرأ تجارب عملائنا الحقيقية</p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl text-blue-600 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 leading-relaxed mb-4">
                "{testimonial.text}"
              </p>

              {/* Footer */}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-blue-600">{testimonial.service}</span>
                  <span className="text-gray-500">{testimonial.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 text-center border border-blue-100">
          <h2 className="text-3xl text-gray-900 mb-4">جرّب الخدمة بنفسك!</h2>
          <p className="text-xl text-gray-700 mb-8">
            انضم إلى آلاف العملاء الراضين واطلب خدمة الصيانة الآن
          </p>
          <button 
            onClick={onBack}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-lg"
          >
            احجز الآن
          </button>
        </div>

        {/* Powered by */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">تطبيق صوف دور طوّر بواسطة</p>
          <a 
            href="https://hoskadev.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">HD</span>
            </div>
            <div className="text-left">
              <div className="text-lg font-semibold text-gray-900">Hoska Dev</div>
              <div className="text-sm text-gray-600">شريكك في التحول الرقمي</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
