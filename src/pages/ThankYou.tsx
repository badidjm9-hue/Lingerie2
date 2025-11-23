import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle, Package, Phone, Clock } from 'lucide-react'

export const ThankYou: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  
  // استخراج البيانات من state
  const { orderId, fullName, total } = location.state || {}
  
  useEffect(() => {
    // إذا لم توجد بيانات الطلب، إعادة التوجيه للصفحة الرئيسية
    if (!orderId) {
      navigate('/', { replace: true })
    }
  }, [orderId, navigate])
  
  if (!orderId) {
    return null
  }
  
  const handleGoHome = () => {
    navigate('/')
  }
  
  const handleViewOrders = () => {
    // في التطبيق الحقيقي، سيكون هناك صفحة لعرض الطلبات
    alert('سيتم توجيهكِ لصفحة طلباتكِ قريباً')
  }
  
  return (
    <div className="thank-you-page">
      <div className="container">
        <div className="section">
          <div className="thank-you-content">
            {/* رسالة النجاح */}
            <div className="success-message">
              <div className="success-icon">
                <CheckCircle size={80} className="success-check" />
              </div>
              
              <h1>شكراً لطلبكِ!</h1>
              <h2>تم استلام طلبكِ بنجاح</h2>
              
              <div className="order-summary">
                <p>عزيزتي {fullName || 'عميلتي العزيزة'}</p>
                <p>
                  شكراً لاختياركِ متجر <strong>سِر الأنوثة</strong>. 
                  تم استلام طلبكِ رقم <strong>{orderId}</strong> بنجاح.
                </p>
                {total && (
                  <p>
                    قيمة الطلب: <strong>{total.toLocaleString()} د.ج</strong>
                  </p>
                )}
              </div>
            </div>
            
            {/* الخطوات التالية */}
            <div className="next-steps">
              <h3>ما الذي سيحدث الآن؟</h3>
              
              <div className="steps-grid">
                <div className="step-card">
                  <div className="step-icon">
                    <Phone size={32} />
                  </div>
                  <h4>1. تأكيد الطلب</h4>
                  <p>سنتصل بكِ خلال 24 ساعة لتأكيد تفاصيل الطلب</p>
                  <div className="step-time">
                    <Clock size={16} />
                    <span>خلال 24 ساعة</span>
                  </div>
                </div>
                
                <div className="step-card">
                  <div className="step-icon">
                    <Package size={32} />
                  </div>
                  <h4>2. تحضير الطلب</h4>
                  <p>سنقوم بتحضير طلبكِ بعناية وتغليفه بأمان</p>
                  <div className="step-time">
                    <Clock size={16} />
                    <span>1-2 يوم عمل</span>
                  </div>
                </div>
                
                <div className="step-card">
                  <div className="step-icon">
                    <CheckCircle size={32} />
                  </div>
                  <h4>3. التوصيل</h4>
                  <p>سيتم توصيل طلبكِ عبر ZR Express في الموعد المحدد</p>
                  <div className="step-time">
                    <Clock size={16} />
                    <span>24-48 ساعة</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* معلومات مهمة */}
            <div className="important-info">
              <div className="card">
                <h3>معلومات مهمة</h3>
                
                <div className="info-grid">
                  <div className="info-item">
                    <h4>متابعة الطلب</h4>
                    <p>ستحصلين على رقم تتبع عبر SMS لتتبعي طلبكِ</p>
                  </div>
                  
                  <div className="info-item">
                    <h4>طريقة الدفع</h4>
                    <p>الدفع عند الاستلام - ادفعي عند وصول الطلب</p>
                  </div>
                  
                  <div className="info-item">
                    <h4>خدمة العملاء</h4>
                    <p>لأي استفسار، اتصلي على: <strong>+213 555 123 456</strong></p>
                  </div>
                  
                  <div className="info-item">
                    <h4>الإرجاع والاستبدال</h4>
                    <p>إمكانية الإرجاع خلال 7 أيام من الاستلام</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* أزرار العمل */}
            <div className="action-buttons">
              <button onClick={handleGoHome} className="btn btn-primary">
                العودة للرئيسية
              </button>
              
              <button onClick={handleViewOrders} className="btn btn-secondary">
                تتبع طلباتي
              </button>
            </div>
            
            {/* رسالة وداع */}
            <div className="farewell-message">
              <p>
                نتمنى أن تحبين منتجاتنا وتجربتكِ معنا مميزة. 
                نتطلع لخدمتكِ مرة أخرى قريباً!
              </p>
              <div className="signature">
                <p><strong>فريق سِر الأنوثة</strong></p>
                <p>أناقة تليق بجمالكِ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}