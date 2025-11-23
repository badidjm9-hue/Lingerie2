import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Star, Truck, Shield, Heart } from 'lucide-react'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

export const Home: React.FC = () => {
  const { products, loading } = useProducts()
  
  // المنتجات المميزة (أول 4 منتجات)
  const featuredProducts = products.slice(0, 4)
  
  return (
    <div className="home">
      {/* قسم الهيرو */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              أناقة تليق بجمالكِ
            </h1>
            <p className="hero-subtitle">
              اكتشفي تشكيلتنا الحصرية من اللانجري الفاخر المصمم خصيصاً لكِ
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                تسوقي الآن
                <ArrowLeft size={20} style={{ marginRight: '8px' }} />
              </Link>
              <Link to="/order" className="btn btn-secondary">
                اطلبي مباشرة
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* قسم المزايا */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-3">
            <div className="card text-center">
              <div className="feature-icon">
                <Truck size={48} className="text-primary" />
              </div>
              <h3>توصيل سريع</h3>
              <p>توصيل خلال 24-48 ساعة عبر ZR Express في جميع أنحاء الجزائر</p>
            </div>
            
            <div className="card text-center">
              <div className="feature-icon">
                <Shield size={48} className="text-primary" />
              </div>
              <h3>جودة مضمونة</h3>
              <p>منتجات عالية الجودة من أجود الخامات مع ضمان الجودة</p>
            </div>
            
            <div className="card text-center">
              <div className="feature-icon">
                <Heart size={48} className="text-primary" />
              </div>
              <h3>خدمة ممتازة</h3>
              <p>فريق خدمة عملاء متخصص للإجابة على جميع استفساراتك</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* المنتجات المميزة */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>أحدث التشكيلات</h2>
            <p className="section-subtitle">
              اكتشفي مجموعتنا المختارة بعناية من أجمل قطع اللانجري
            </p>
          </div>
          
          {loading ? (
            <div className="text-center">
              <div className="loading"></div>
              <p className="mt-sm">جاري تحميل المنتجات...</p>
            </div>
          ) : (
            <div className="grid grid-products">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-lg">
            <Link to="/products" className="btn btn-primary">
              عرض جميع المنتجات
              <ArrowLeft size={20} style={{ marginRight: '8px' }} />
            </Link>
          </div>
        </div>
      </section>
      
      {/* قسم عن المتجر */}
      <section className="section" style={{ backgroundColor: 'var(--color-primary-light)' }}>
        <div className="container">
          <div className="grid grid-cols-2">
            <div>
              <h2>عن متجر سِر الأنوثة</h2>
              <p>
                نحن متخصصون في تقديم أجمل قطع اللانجري النسائي بجودة عالية وأسعار مناسبة. 
                نؤمن بأن كل امرأة تستحق أن تشعر بالجمال والأناقة في ملابسها الداخلية.
              </p>
              <p>
                تشكليلتنا متنوعة وتشمل قطع كلاسيكية وعصرية، جميعها مصنوعة من أجود الخامات 
                لضمان الراحة والأناقة معاً.
              </p>
              <div className="features">
                <div className="feature">
                  <Star size={16} />
                  <span>منتجات عالية الجودة</span>
                </div>
                <div className="feature">
                  <Star size={16} />
                  <span>أسعار منافسة</span>
                </div>
                <div className="feature">
                  <Star size={16} />
                  <span>خدمة عملاء ممتازة</span>
                </div>
              </div>
            </div>
            <div>
              <div className="card">
                <h3>لماذا تختارين سِر الأنوثة؟</h3>
                <ul className="benefits-list">
                  <li>تشكيلة واسعة ومتنوعة</li>
                  <li>جودة عالية وحرفية متقنة</li>
                  <li>توصيل سريع وآمن</li>
                  <li>أسعار مناسبة للجميع</li>
                  <li>خدمة ما بعد البيع</li>
                  <li>خصوصية تامة في الطلب والتوصيل</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* دعوة للعمل */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <h2>ابدئي رحلتكِ مع الأناقة</h2>
            <p className="section-subtitle">
              اطلبي الآن واستمتري بأجمل قطع اللانجري
            </p>
            <div className="hero-actions">
              <Link to="/order" className="btn btn-primary">
                اطلبي الآن
                <Heart size={20} style={{ marginRight: '8px' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}