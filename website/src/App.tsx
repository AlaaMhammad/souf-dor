import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogArticle1 } from './components/BlogArticle1';
import { BlogArticle2 } from './components/BlogArticle2';
import { BlogArticle3 } from './components/BlogArticle3';
import { ContactPage } from './components/ContactPage';
import { TestimonialsPage } from './components/TestimonialsPage';

export type ServiceType = 'refrigerator' | 'washer' | 'ac' | 'oven';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  quantity: number;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  packageType?: string;
  recipientName?: string;
  recipientPhone?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'refrigerator',
    date: '2024-12-05',
    time: '10:00',
    quantity: 1,
    address: 'شارع الملك فهد، الرياض',
    status: 'completed',
    price: 150,
    details: 'صيانة ثلاجة سامسونج - تغيير ثرموستات',
    packageType: 'ثلاجة سامسونج',
    recipientName: 'أحمد محمد',
    recipientPhone: '0501234567'
  },
  {
    id: '2',
    serviceType: 'washer',
    date: '2024-12-01',
    time: '08:00',
    quantity: 1,
    address: 'شارع العليا، الدمام',
    status: 'completed',
    price: 180,
    details: 'صيانة غسالة LG - تنظيف وصيانة دورية',
    packageType: 'غسالة LG',
    recipientName: 'فاطمة علي',
    recipientPhone: '0557654321'
  },
  {
    id: '3',
    serviceType: 'ac',
    date: '2024-12-07',
    time: '18:00',
    quantity: 2,
    address: 'حي النعيم، جدة',
    status: 'in-progress',
    price: 300,
    details: 'صيانة مكيفين - تنظيف وشحن فريون',
    packageType: 'مكيف سبليت',
    recipientName: 'خالد عبدالله',
    recipientPhone: '0503456789'
  }
];

const DEMO_EMAIL = 'demo@soufdor.shop';

type ScreenType = 'landing' | 'login' | 'home' | 'service' | 'order' | 'history' | 'profile' | 
                  'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 
                  'terms' | 'blog' | 'blog-article-1' | 'blog-article-2' | 'blog-article-3' | 
                  'contact' | 'testimonials';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [previousScreen, setPreviousScreen] = useState<ScreenType>('landing');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentScreen('home');
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
    
    setCurrentScreen('home');
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    setOrders([]);
    localStorage.removeItem('orders');
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('landing');
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    setIsLoggedIn(false);
    setCurrentScreen('landing');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  // Landing Page and Public Pages
  if (currentScreen === 'landing') {
    return (
      <LandingPage
        onLogin={() => setCurrentScreen('login')}
        onBlog={() => setCurrentScreen('blog')}
        onContact={() => setCurrentScreen('contact')}
        onTestimonials={() => setCurrentScreen('testimonials')}
      />
    );
  }

  if (currentScreen === 'blog') {
    return (
      <Blog
        onBack={() => setCurrentScreen('landing')}
        onArticle={(articleId) => {
          if (articleId === 1) setCurrentScreen('blog-article-1');
          else if (articleId === 2) setCurrentScreen('blog-article-2');
          else if (articleId === 3) setCurrentScreen('blog-article-3');
        }}
      />
    );
  }

  if (currentScreen === 'blog-article-1') {
    return <BlogArticle1 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'blog-article-2') {
    return <BlogArticle2 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'blog-article-3') {
    return <BlogArticle3 onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'contact') {
    return <ContactPage onBack={() => setCurrentScreen('landing')} />;
  }

  if (currentScreen === 'testimonials') {
    return <TestimonialsPage onBack={() => setCurrentScreen('landing')} />;
  }

  // Auth Pages
  if (!isLoggedIn) {
    if (currentScreen === 'login') {
      return (
        <LoginScreen
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => {
            setPreviousScreen('login');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('login');
            setCurrentScreen('terms');
          }}
          onBackToWebsite={() => setCurrentScreen('landing')}
        />
      );
    }

    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }

    if (currentScreen === 'signup') {
      return (
        <SignUp
          onSignUp={handleSignUp}
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }

    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen)} />;
    }

    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen)} />;
    }
  }

  // App Pages (when logged in)
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex flex-col items-center justify-center shadow-md">
              <div className="text-white" style={{ fontSize: '0.75rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                SD
              </div>
            </div>
            {user && (
              <>
                <img 
                  src={user.photoURL} 
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-gray-800">{user?.name}</span>
              </>
            )}
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-blue-600 hover:text-blue-700"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}

        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}

        {currentScreen === 'order' && selectedService && (
          <OrderForm
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}

        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}

        {currentScreen === 'profile' && user && (
          <Profile
            user={user}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}

        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}

        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}

        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}

        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}

        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'home'
                ? 'text-blue-600 scale-110'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">🏠</span>
            <span className="text-xs">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'service' || currentScreen === 'order'
                ? 'text-blue-600 scale-110'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              currentScreen === 'service' || currentScreen === 'order'
                ? 'bg-blue-600'
                : 'bg-gray-400'
            }`}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-xs">طلب صيانة</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'history'
                ? 'text-blue-600 scale-110'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">📋</span>
            <span className="text-xs">طلباتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${
              currentScreen === 'profile'
                ? 'text-blue-600 scale-110'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="text-2xl">👤</span>
            <span className="text-xs">حسابي</span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
