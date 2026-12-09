interface BlogProps {
  onBack: () => void;
  onArticle: (articleId: number) => void;
}

export function Blog({ onBack, onArticle }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'دليل شامل لبناء تطبيقات الجوال الحديثة باستخدام React Native',
      excerpt: 'تعرف على كيفية بناء تطبيقات جوال احترافية باستخدام React Native مع أفضل الممارسات والتقنيات الحديثة...',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
      date: '15 ديسمبر 2024',
      category: 'تطوير التطبيقات',
      readTime: '10 دقائق'
    },
    {
      id: 2,
      title: 'أفضل الممارسات في تصميم واجهات المستخدم للتطبيقات الحديثة',
      excerpt: 'استكشف أحدث الاتجاهات وأفضل الممارسات في تصميم واجهات المستخدم التي تقدم تجربة استخدام استثنائية...',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
      date: '10 ديسمبر 2024',
      category: 'تصميم UI/UX',
      readTime: '8 دقائق'
    },
    {
      id: 3,
      title: 'كيف تبني منصة خدمات رقمية ناجحة: من الفكرة إلى التنفيذ',
      excerpt: 'دليل كامل لبناء منصة خدمات رقمية من الصفر مع التركيز على التخطيط والتنفيذ والتسويق...',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      date: '5 ديسمبر 2024',
      category: 'ريادة الأعمال',
      readTime: '12 دقيقة'
    }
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
          <h1 className="text-5xl mb-4">مدونة صوف دور</h1>
          <p className="text-xl opacity-90">مقالات تقنية ونصائح احترافية في عالم البرمجة والتطوير</p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map(article => (
            <article 
              key={article.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onArticle(article.id)}
            >
              <img 
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-gray-500">{article.readTime}</span>
                </div>
                <h2 className="text-xl text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                  {article.title}
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{article.date}</span>
                  <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    <span>اقرأ المزيد</span>
                    <span>←</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* About Hoska Dev */}
        <div className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl text-gray-900 mb-4">من نحن؟</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                تطبيق صوف دور تم تطويره بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 underline font-semibold">Hoska Dev</a>، 
                شركة رائدة في مجال تطوير التطبيقات والحلول الرقمية. نحن متخصصون في بناء منصات مبتكرة تلبي احتياجات السوق المحلي والعالمي.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  زيارة موقع Hoska Dev
                </a>
                <a 
                  href="https://twitter.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-gray-800 px-6 py-3 rounded-xl border border-gray-200 hover:shadow-md transition-all"
                >
                  تابعنا على X
                </a>
              </div>
            </div>
            <div className="w-full md:w-64">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop"
                alt="Hoska Dev Team"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
