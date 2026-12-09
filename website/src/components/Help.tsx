interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 rounded-2xl p-5 text-white shadow-lg">
          <h3 className="text-white mb-3">هل تحتاج مساعدة؟</h3>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555999888" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555999888" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أطلب خدمة صيانة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب الصيانة من خلال الضغط على زر "طلب صيانة" في الشريط السفلي، ثم اختيار نوع الجهاز وتحديد موعد الزيارة وملء بيانات العنوان.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي الأجهزة التي نقوم بصيانتها؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نقدم خدمات صيانة لأربعة أنواع رئيسية: الثلاجات، الغسالات، المكيفات، والأفران (الكهربائية والغاز).
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل يمكنني إلغاء أو تغيير الموعد؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء أو تغيير الموعد قبل 6 ساعات من الموعد المحدد دون أي رسوم. التغيير بعد ذلك قد يخضع لرسوم.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي بعد إكمال الصيانة. قريباً سنضيف طرق دفع إلكترونية متنوعة.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كم تستغرق الزيارة والصيانة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                الفني سيحضر في الموعد المحدد. مدة الصيانة تعتمد على نوع العطل، وعادة تستغرق من 30 دقيقة إلى ساعتين.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل هناك ضمان على الصيانة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، نوفر ضمان 30 يوماً على العمل المنجز وضمان من 3 إلى 6 أشهر على قطع الغيار المستبدلة.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@soufdor.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 999 888</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="https://soufdor.shop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  soufdor.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h3 className="text-gray-800 mb-3">ساعات العمل</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-800">8:00 ص - 10:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-800">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* Special Note */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-100">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
              <div className="text-white" style={{ fontSize: '0.875rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                SD
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-700 mb-1">خدمة احترافية معتمدة</p>
              <p className="text-xs text-gray-600">
                نفخر بتقديم أفضل خدمات الصيانة بأسعار منافسة. جميع فنيينا معتمدون ومدربون على أعلى مستوى لضمان جودة الخدمة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
