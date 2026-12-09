import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'refrigerator': return 'صيانة ثلاجات';
      case 'washer': return 'صيانة غسالات';
      case 'ac': return 'صيانة مكيفات';
      case 'oven': return 'صيانة أفران';
      default: return 'صيانة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'refrigerator': return '❄️';
      case 'washer': return '🌀';
      case 'ac': return '🌬️';
      case 'oven': return '🔥';
      default: return '🔧';
    }
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Hero Section with Image */}
      <div className="mb-6 mt-2">
        <div className="relative rounded-3xl overflow-hidden shadow-lg mb-4">
          <img 
            src="https://images.unsplash.com/photo-1759434775823-40d8b9577a41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwYXBwbGlhbmNlJTIwcmVwYWlyfGVufDF8fHx8MTc2NjkyODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="صيانة أجهزة كهرومنزلية"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col justify-end p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center">
                <div className="text-white" style={{ fontSize: '1rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                  SD
                </div>
              </div>
              <h1 className="text-white">مرحباً بك في صوف دور</h1>
            </div>
            <p className="text-white/90">خدمات صيانة احترافية لجميع الأجهزة الكهرومنزلية</p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">خدماتنا</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">❄️</span>
            <span className="text-sm">صيانة ثلاجات</span>
            <p className="text-xs opacity-80 mt-1">فحص وإصلاح</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-cyan-400 to-teal-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🌀</span>
            <span className="text-sm">صيانة غسالات</span>
            <p className="text-xs opacity-80 mt-1">تنظيف وإصلاح</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-sky-400 to-blue-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🌬️</span>
            <span className="text-sm">صيانة مكيفات</span>
            <p className="text-xs opacity-80 mt-1">تنظيف وشحن</p>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🔥</span>
            <span className="text-sm">صيانة أفران</span>
            <p className="text-xs opacity-80 mt-1">فحص وتصليح</p>
          </button>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <h3 className="text-gray-800 mb-3">الطلبات الحالية</h3>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {getServiceIcon(order.serviceType)}
                    </span>
                    <div>
                      <p className="text-gray-800">
                        {getServiceName(order.serviceType)}
                      </p>
                      <p className="text-sm text-gray-600">{order.date} - {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    order.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status === 'in-progress' ? 'قيد الصيانة' : 'قيد الانتظار'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">عدد الأجهزة: {order.quantity}</p>
                {order.packageType && (
                  <p className="text-sm text-gray-600 mb-2">
                    النوع: {order.packageType}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <p className="text-blue-600">{order.price} ريال</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">إحصائياتك</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-blue-500 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الطلبات</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-green-600 mb-1">{orders.filter(o => o.status === 'completed').length}</p>
            <p className="text-xs text-gray-600">طلبات مكتملة</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-cyan-600 mb-1">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-gray-600">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100">
          <span className="text-2xl block mb-2">🚚</span>
          <p className="text-sm text-gray-700 mb-1">توصيل سريع</p>
          <p className="text-xs text-gray-600">خلال 24 ساعة</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100">
          <span className="text-2xl block mb-2">💯</span>
          <p className="text-sm text-gray-700 mb-1">جودة مضمونة</p>
          <p className="text-xs text-gray-600">منتجات أصلية</p>
        </div>
      </div>

      {/* Safety Badge */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-100">
        <div className="flex items-center gap-3">
          <span className="text-3xl">✨</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">منتجات صحية وآمنة</p>
            <p className="text-xs text-gray-600">
              جميع منتجاتنا معتمدة من هيئة الغذاء والدواء
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}