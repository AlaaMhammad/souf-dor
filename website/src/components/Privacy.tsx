interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>آخر تحديث:</strong> 29 ديسمبر 2024
            </p>
            <p className="text-sm text-blue-800 mt-2">
              نحن في صوف دور نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. البيانات التي نجمعها</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>عنوان المنزل</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والخدمات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات طلبات الصيانة:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>نوع الجهاز المراد صيانته (ثلاجة، غسالة، مكيف، فرن)</li>
                <li>عدد الأجهزة</li>
                <li>التاريخ والوقت المحدد للزيارة</li>
                <li>عنوان المنزل بالتفصيل</li>
                <li>وصف المشكلة أو العطل</li>
                <li>المبالغ المدفوعة وطريقة الدفع</li>
                <li>رقم الطلب ومعلومات التتبع</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. كيفية استخدام البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم المعلومات المجمعة للأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تنفيذ طلبات الصيانة وإرسال الفنيين</li>
              <li>التواصل معك بشأن طلباتك وحالة الصيانة</li>
              <li>تنسيق مواعيد زيارة الفنيين</li>
              <li>تحسين جودة خدماتنا الفنية</li>
              <li>إرسال إشعارات حول الطلبات والعروض الخاصة (بموافقتك)</li>
              <li>معالجة المدفوعات والفواتير</li>
              <li>تحليل تفضيلات العملاء لتحسين الخدمة</li>
              <li>حماية حقوقنا وحقوق مستخدمينا</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. مشاركة المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong>لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.</strong> قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>الفنيين:</strong> لتنفيذ خدمات الصيانة في منزلك</li>
              <li><strong>موردي قطع الغيار:</strong> لتوفير القطع المطلوبة للإصلاح</li>
              <li><strong>معالجات الدفع:</strong> لإتمام المعاملات المالية بشكل آمن</li>
              <li><strong>الامتثال القانوني:</strong> عند الطلب من الجهات الحكومية</li>
              <li><strong>حماية الحقوق:</strong> لحماية حقوقنا القانونية أو سلامة المستخدمين</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. مدة تخزين البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بمعلوماتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات. يتم الاحتفاظ ببيانات الطلبات والفواتير لمدة <strong>5 سنوات</strong> للامتثال للمتطلبات الضريبية والقانونية في المملكة العربية السعودية. بعد ذلك، يتم حذف البيانات أو إخفاء هويتها بشكل آمن.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نطبق إجراءات أمنية متقدمة لحماية معلوماتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تشفير البيانات أثناء النقل والتخزين (SSL/TLS)</li>
              <li>أنظمة مصادقة قوية وآمنة</li>
              <li>مراقبة مستمرة للوصول غير المصرح به</li>
              <li>تحديثات أمنية منتظمة</li>
              <li>تدريب الموظفين والفنيين على حماية البيانات</li>
              <li>تخزين آمن للبيانات في خوادم محمية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحقوق التالية بخصوص بياناتك الشخصية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>حق الوصول:</strong> طلب نسخة من بياناتك الشخصية</li>
              <li><strong>حق التصحيح:</strong> تحديث أو تصحيح معلوماتك غير الدقيقة</li>
              <li><strong>حق الحذف:</strong> طلب حذف حسابك وجميع بياناتك (عبر الإعدادات)</li>
              <li><strong>حق الاعتراض:</strong> الاعتراض على معالجة بياناتك لأغراض معينة</li>
              <li><strong>حق نقل البيانات:</strong> الحصول على بياناتك بصيغة قابلة للاستخدام</li>
              <li><strong>حق سحب الموافقة:</strong> سحب موافقتك على معالجة بياناتك في أي وقت</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              لممارسة أي من هذه الحقوق، يرجى التواصل معنا على البريد الإلكتروني أدناه.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. الكوكيز والتقنيات المشابهة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم الكوكيز (Cookies) وتقنيات تتبع مشابهة لـ:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>تذكر تفضيلاتك وإعداداتك</li>
              <li>تتبع طلباتك وإظهار حالتها الحالية</li>
              <li>تحليل كيفية استخدامك للتطبيق</li>
              <li>تحسين أداء وسرعة التطبيق</li>
              <li>عرض خدمات ذات صلة باهتماماتك</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              يمكنك التحكم في الكوكيز من خلال إعدادات المتصفح أو التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. خصوصية الأطفال</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تطبيقنا غير موجه للأطفال دون سن 18 عاماً. لا نجمع عن عمد معلومات شخصية من الأطفال. إذا علمنا أننا جمعنا بيانات من طفل، سنقوم بحذفها فوراً.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. التحديثات على السياسة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث هذه السياسة من وقت لآخر لتعكس التغييرات في ممارساتنا أو المتطلبات القانونية. سنخطرك بأي تغييرات جوهرية عبر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 mt-2 space-y-1">
              <li>إشعار داخل التطبيق</li>
              <li>البريد الإلكتروني المسجل</li>
              <li>رسالة نصية (للتغييرات المهمة)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. القانون الحاكم</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              هذه السياسة تخضع لقوانين المملكة العربية السعودية وأنظمة حماية البيانات الشخصية المعمول بها، بما في ذلك اللوائح المتعلقة بالتجارة الإلكترونية وخدمات الصيانة.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للتواصل بخصوص الخصوصية</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>البريد الإلكتروني:</strong>{' '}
                <a href="mailto:privacy@soufdor.shop" className="text-blue-600 hover:text-blue-700 underline">
                  privacy@soufdor.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الهاتف:</strong>{' '}
                <a href="tel:+966555999888" className="text-blue-600 hover:text-blue-700">
                  +966 555 999 888
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الموقع الإلكتروني:</strong>{' '}
                <a href="https://soufdor.shop" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">
                  https://soufdor.shop
                </a>
              </p>
              <p className="text-gray-700 mt-3">
                <strong>سياسة الخصوصية متاحة دائماً على:</strong>{' '}
                <a href="https://soufdor.shop/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">
                  https://soufdor.shop/privacy
                </a>
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              ⚠️ <strong>ملاحظة مهمة:</strong> جميع فنيينا معتمدون ومدربون على أعلى مستوى. نحن نلتزم بتقديم خدمات صيانة احترافية وآمنة. الضمان يشمل العمل المنجز وقطع الغيار المستبدلة.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
