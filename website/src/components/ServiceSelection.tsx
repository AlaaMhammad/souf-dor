import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'refrigerator' as ServiceType,
      name: 'صيانة ثلاجات',
      description: 'فحص وإصلاح جميع أنواع الثلاجات',
      icon: '❄️',
      price: 'من 100 ريال',
      color: 'from-blue-400 to-blue-600',
      features: ['فحص شامل', 'تغيير قطع', 'ضمان الخدمة', 'فنيون مهرة']
    },
    {
      id: 'washer' as ServiceType,
      name: 'صيانة غسالات',
      icon: '🌀',
      description: 'تنظيف وإصلاح الغسالات الأتوماتيك والعادية',
      price: 'من 120 ريال',
      color: 'from-cyan-400 to-teal-500',
      features: ['تنظيف شامل', 'إصلاح الأعطال', 'تبديل قطع', 'ضمان الجودة']
    },
    {
      id: 'ac' as ServiceType,
      name: 'صيانة مكيفات',
      icon: '🌬️',
      description: 'تنظيف وشحن فريون لجميع أنواع المكيفات',
      price: 'من 150 ريال',
      color: 'from-sky-400 to-blue-500',
      features: ['تنظيف فلاتر', 'شحن فريون', 'فحص التبريد', 'صيانة دورية']
    },
    {
      id: 'oven' as ServiceType,
      name: 'صيانة أفران',
      icon: '🔥',
      description: 'إصلاح وتنظيف الأفران الكهربائية والغاز',
      price: 'من 90 ريال',
      color: 'from-orange-400 to-red-500',
      features: ['فحص عناصر التسخين', 'تنظيف الشعلات', 'إصلاح الأعطال', 'ضمان الأمان']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الخدمة</h2>
        <p className="text-gray-600">اختر الجهاز الذي تحتاج لصيانته</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white mb-1">{service.name}</h3>
                    <p className="text-sm text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white/90">{service.price}</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white">
                  اطلب الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">✨</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">خدمة احترافية</p>
            <p className="text-xs text-gray-600">
              فنيون معتمدون ومدربون على أعلى مستوى
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}