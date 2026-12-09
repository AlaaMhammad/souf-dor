interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>آخر تحديث:</strong> 29 ديسمبر 2024
            </p>
            <p className="text-sm text-blue-800 mt-2">
              مرحباً بك في تطبيق صوف دور لخدمات صيانة الأجهزة الكهرومنزلية. باستخدامك للتطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق صوف دور، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              صوف دور منصة تقنية لطلب خدمات صيانة الأجهزة الكهرومنزلية في المملكة العربية السعودية. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>صيانة ثلاجات:</strong> فحص شامل وإصلاح جميع الأعطال</li>
              <li><strong>صيانة غسالات:</strong> تنظيف وإصلاح الغسالات الأتوماتيك والعادية</li>
              <li><strong>صيانة مكيفات:</strong> تنظيف وشحن فريون وصيانة دورية</li>
              <li><strong>صيانة أفران:</strong> إصلاح الأفران الكهربائية والغاز</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> جميع فنيينا معتمدون ومدربون على أعلى مستوى.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
                <li>الموافقة على سياسة الخصوصية وشروط الاستخدام</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. طلب الصيانة والزيارات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تقديم الطلب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر نوع الجهاز والخدمة المطلوبة</li>
                <li>حدد موعداً مناسباً لزيارة الفني</li>
                <li>وفر عنواناً دقيقاً ورقم جوال صحيح للتواصل</li>
                <li>صف العطل أو المشكلة بوضوح</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الطلب مجاناً قبل 6 ساعات من الموعد</li>
                <li>الإلغاء خلال 6 ساعات يخضع لرسوم 50 ريال</li>
                <li>تعديل الموعد متاح حتى 12 ساعة قبل الزيارة</li>
                <li>تواصل مع خدمة العملاء مباشرة لأي تعديلات</li>
              </ul>

              <p className="leading-relaxed mt-3">
                <strong>ج. الزيارة والصيانة:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الفني سيتواصل معك قبل الوصول بـ 30 دقيقة</li>
                <li>سيتم فحص الجهاز وتحديد العطل والتكلفة</li>
                <li>الموافقة على التكلفة مطلوبة قبل بدء الإصلاح</li>
                <li>يجب التوقيع على تقرير العمل عند الانتهاء</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأسعار المعروضة <strong>شاملة ضريبة القيمة المضافة (15%)</strong></li>
                <li>الدفع حالياً <strong>نقداً فقط</strong> عند إكمال الصيانة</li>
                <li>سعر الزيارة والكشف: 50 ريال (يُخصم من التكلفة النهائية)</li>
                <li>قطع الغيار بسعر السوق + أجور الفني</li>
                <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
                <li>الأسعار قد تختلف بناءً على نوع العطل والمنطقة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. الضمان وجودة الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. ضمان العمل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>ضمان 30 يوماً على العمل المنجز</li>
                <li>ضمان من 3 إلى 6 أشهر على قطع الغيار المستبدلة</li>
                <li>الضمان لا يشمل الأعطال الناتجة عن سوء الاستخدام</li>
                <li>يجب الإبلاغ عن أي مشكلة خلال فترة الضمان</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. معايير الجودة:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>فنيون مدربون ومعتمدون</li>
                <li>قطع غيار أصلية أو بديلة معتمدة</li>
                <li>التزام بمواعيد الزيارة</li>
                <li>نظافة وترتيب مكان العمل</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. المسؤولية</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. مسؤوليتنا:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>توفير فنيين مؤهلين ومعتمدين</li>
                <li>الالتزام بمواعيد الزيارة المحددة</li>
                <li>خدمة عملاء متاحة لحل المشكلات</li>
                <li>التعامل مع الشكاوى بشكل احترافي</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. حدود المسؤولية:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>لا نتحمل مسؤولية الأضرار الموجودة مسبقاً</li>
                <li>العميل مسؤول عن توفير الوصول الآمن للجهاز</li>
                <li>يجب الإبلاغ عن أي مشكلة خلال 24 ساعة</li>
                <li>مسؤوليتنا محدودة بقيمة الخدمة المقدمة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. الاستخدام المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يحظر استخدام التطبيق لأي من الأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>أي نشاط غير قانوني أو احتيالي</li>
              <li>تقديم معلومات خاطئة عن العطل</li>
              <li>محاولة اختراق أو تعطيل التطبيق</li>
              <li>انتحال شخصية الآخرين</li>
              <li>إساءة استخدام خدمة العملاء أو الفنيين</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              نحتفظ بالحق في تعليق أو إنهاء حسابك فوراً في حالة انتهاك هذه الشروط.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. التتبع والإشعارات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>سيتم إرسال تأكيد الطلب عبر الرسائل النصية</li>
                <li>يمكنك تتبع حالة طلبك من خلال التطبيق</li>
                <li>ستتلقى إشعار قبل وصول الفني بـ 30 دقيقة</li>
                <li>يجب تأكيد إكمال العمل عبر التوقيع</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات والعلامات التجارية والشعارات والتصاميم الموجودة في التطبيق هي ملكية حصرية لـ صوف دور أو مرخصة لنا. لا يجوز نسخها أو توزيعها أو استخدامها تجارياً دون إذن كتابي مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">11. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بحماية بياناتك الشخصية ومعلومات طلباتك وفقاً لسياسة الخصوصية الخاصة بنا. باستخدامك للتطبيق، فإنك توافق على جمع واستخدام معلوماتك كما هو موضح في سياسة الخصوصية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار داخل التطبيق. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">13. إنهاء الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                يمكنك إنهاء حسابك في أي وقت من خلال:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الذهاب إلى الإعدادات {'>'} حذف الحساب</li>
                <li>التواصل مع خدمة العملاء</li>
              </ul>
              <p className="leading-relaxed mt-2">
                نحتفظ بالحق في تعليق أو إنهاء حسابك إذا:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>انتهكت هذه الشروط</li>
                <li>قدمت معلومات خاطئة أو مضللة</li>
                <li>أسأت استخدام التطبيق أو الخدمات</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">14. القانون الحاكم وحل النزاعات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين <strong>المملكة العربية السعودية</strong>. أي نزاع ينشأ عن استخدام التطبيق يُحل بالطرق الودية أولاً، وإذا تعذر ذلك، تُحال النزاعات إلى المحاكم المختصة في المملكة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">15. أحكام عامة</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>إذا تبين أن أي بند من هذه الشروط غير قابل للتنفيذ، تبقى البنود الأخرى سارية</li>
              <li>عدم ممارستنا لأي حق لا يعني التنازل عنه</li>
              <li>هذه الشروط تمثل الاتفاق الكامل بيننا وبينك</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للاستفسارات والدعم</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>خدمة العملاء:</strong>{' '}
                <a href="mailto:support@soufdor.shop" className="text-blue-600 hover:text-blue-700 underline">
                  support@soufdor.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الاستفسارات القانونية:</strong>{' '}
                <a href="mailto:legal@soufdor.shop" className="text-blue-600 hover:text-blue-700 underline">
                  legal@soufdor.shop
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
                <strong>شروط الاستخدام متاحة دائماً على:</strong>{' '}
                <a href="https://soufdor.shop/terms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline">
                  https://soufdor.shop/terms
                </a>
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <div className="text-white" style={{ fontSize: '0.7rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                  SD
                </div>
              </div>
            </div>
            <p className="text-sm text-blue-900">
              شكراً لاستخدامك صوف دور ✨<br/>
              نسعى دائماً لتقديم أفضل الخدمات الفنية
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
