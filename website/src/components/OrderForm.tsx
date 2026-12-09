import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    quantity: 1,
    address: '',
    details: '',
    packageType: '',
    recipientName: '',
    recipientPhone: '',
    price: serviceType === 'refrigerator' ? 100 : serviceType === 'washer' ? 120 : serviceType === 'ac' ? 150 : 90
  });

  const serviceName = 
    serviceType === 'refrigerator' ? 'صيانة ثلاجات' : 
    serviceType === 'washer' ? 'صيانة غسالات' : 
    serviceType === 'ac' ? 'صيانة مكيفات' :
    'صيانة أفران';

  const serviceIcon = 
    serviceType === 'refrigerator' ? '❄️' : 
    serviceType === 'washer' ? '🌀' : 
    serviceType === 'ac' ? '🌬️' :
    '🔥';

  const handleQuantityChange = (quantity: number) => {
    setSelectedQuantity(quantity);
    
    // حساب السعر حسب عدد الأجهزة
    let pricePerUnit = serviceType === 'refrigerator' ? 100 : serviceType === 'washer' ? 120 : serviceType === 'ac' ? 150 : 90;
    let totalPrice = quantity * pricePerUnit;
    
    // خصم للأجهزة المتعددة
    if (quantity >= 3) {
      totalPrice = totalPrice * 0.85; // خصم 15%
    } else if (quantity >= 2) {
      totalPrice = totalPrice * 0.9; // خصم 10%
    }
    
    setFormData({ ...formData, quantity: quantity, price: Math.round(totalPrice) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  const deviceBrands = 
    serviceType === 'refrigerator' ? [
      'ثلاجة سامسونج',
      'ثلاجة إل جي',
      'ثلاجة دايو',
      'ثلاجة وايت ويل',
      'ثلاجة هيتاشي',
      'ثلاجة توشيبا',
      'ثلاجة شارب',
      'أخرى'
    ] :
    serviceType === 'washer' ? [
      'غسالة سامسونج',
      'غسالة إل جي',
      'غسالة دايو',
      'غسالة وايت ويل',
      'غسالة بوش',
      'غسالة هيتاشي',
      'غسالة أريستون',
      'أخرى'
    ] :
    serviceType === 'ac' ? [
      'مكيف سامسونج',
      'مكيف إل جي',
      'مكيف غري',
      'مكيف ميديا',
      'مكيف كاريير',
      'مكيف يورك',
      'مكيف جنرال',
      'أخرى'
    ] :
    [
      'فرن سامسونج',
      'فرن إل جي',
      'فرن بوش',
      'فرن أريستون',
      'فرن فريش',
      'فرن وايت ويل',
      'أخرى'
    ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{serviceIcon}</span>
          <h2 className="text-gray-800">{serviceName}</h2>
        </div>
        <p className="text-gray-600">املأ البيانات لحجز موعد الصيانة</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">تاريخ الزيارة المطلوب</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Time */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">وقت الزيارة المفضل</label>
          <select
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="">اختر الوقت</option>
            <option value="08:00">8:00 صباحاً</option>
            <option value="10:00">10:00 صباحاً</option>
            <option value="12:00">12:00 ظهراً</option>
            <option value="14:00">2:00 مساءً</option>
            <option value="16:00">4:00 مساءً</option>
            <option value="18:00">6:00 مساءً</option>
            <option value="20:00">8:00 مساءً</option>
          </select>
        </div>

        {/* Quantity Selection */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">عدد الأجهزة</label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((quantity) => (
              <button
                key={quantity}
                type="button"
                onClick={() => handleQuantityChange(quantity)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedQuantity === quantity
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="text-center">
                  <div className="font-medium">{quantity}</div>
                  <div className="text-xs text-gray-600">جهاز</div>
                </div>
              </button>
            ))}
          </div>
          {selectedQuantity >= 2 && (
            <p className="text-xs text-green-600 mt-2 text-center">
              {selectedQuantity >= 3 ? '🎉 خصم 15% لصيانة 3 أجهزة أو أكثر' : '🎉 خصم 10% لصيانة جهازين'}
            </p>
          )}
        </div>

        {/* Device Brand/Type */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">نوع/ماركة الجهاز</label>
          <select
            required
            value={formData.packageType}
            onChange={(e) => setFormData({ ...formData, packageType: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          >
            <option value="">اختر النوع</option>
            {deviceBrands.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Problem Description */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">
            وصف المشكلة أو العطل <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            required
            placeholder="اشرح المشكلة بالتفصيل (مثال: الثلاجة لا تبرد، المكيف يصدر صوت عالي، إلخ...)"
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none resize-none"
          />
        </div>

        {/* Address */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">عنوان المنزل</label>
          <input
            type="text"
            required
            placeholder="أدخل العنوان بالتفصيل (الحي، الشارع، رقم المنزل)"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Contact Name */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">
            اسم جهة الاتصال <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="الاسم الكامل"
            value={formData.recipientName}
            onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Contact Phone */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">
            رقم الجوال <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="05xxxxxxxx"
            value={formData.recipientPhone}
            onChange={(e) => setFormData({ ...formData, recipientPhone: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">سعر الخدمة</span>
            <span className="text-gray-800">{formData.price} ريال</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">ضريبة القيمة المضافة (15%)</span>
            <span className="text-gray-800">{(formData.price * 0.15).toFixed(2)} ريال</span>
          </div>
          <div className="border-t border-gray-300 pt-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-800">المجموع</span>
              <span className="text-blue-600">{(formData.price * 1.15).toFixed(2)} ريال</span>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            * سعر الكشف 50 ريال يُخصم من المبلغ النهائي
          </p>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">طريقة الدفع</label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
              <input type="radio" name="payment" defaultChecked className="text-blue-600" />
              <span className="text-sm">نقداً بعد إكمال الصيانة</span>
              <span className="mr-auto">💵</span>
            </label>
          </div>
        </div>

        {/* Safety Note */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-start gap-3">
            <span className="text-xl">✨</span>
            <div>
              <p className="text-sm text-gray-700 mb-1">ملاحظة مهمة</p>
              <p className="text-xs text-gray-600">
                سيتواصل معك الفني قبل الوصول بـ 30 دقيقة. ضمان 30 يوماً على العمل المنجز.
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl py-4 shadow-lg hover:shadow-xl transition-all"
          >
            تأكيد الطلب
          </button>
        </div>
      </form>
    </div>
  );
}
