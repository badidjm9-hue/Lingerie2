import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { User, Phone, MapPin, Package, CreditCard, CheckCircle } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'

export interface OrderFormData {
  fullName: string
  phone: string
  wilaya: string
  commune: string
  address: string
  notes: string
  productId: string
  productSize: string
  quantity: number
}

export const OrderForm: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { getProductById } = useProducts()
  
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    wilaya: '',
    commune: '',
    address: '',
    notes: '',
    productId: searchParams.get('product') || '',
    productSize: searchParams.get('size') || '',
    quantity: parseInt(searchParams.get('quantity') || '1')
  })
  
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Partial<OrderFormData>>({})
  
  // الولايات الجزائرية
  const algerianWilayas = [
    'أدرار', 'الشلف', 'الأغواط', 'أم البواقي', 'باتنة', 'بجاية', 'بسكرة', 'بشار', 'البليدة', 'البويرة',
    'تمنراست', 'تبسة', 'تلمسان', 'تيارت', 'تيزي وزو', 'الجزائر', 'الجلفة', 'جيجل', 'سطيف', 'سعيدة',
    'سكيكدة', 'سيدي بلعباس', 'عنابة', 'قالمة', 'قسنطينة', 'المدية', 'مستغانم', 'المسيلة', 'معسكر', 'ورقلة',
    'وهران', 'البيض', 'إليزي', 'برج بوعريريج', 'بومرداس', 'الطارف', 'تندوف', 'تيسمسيلت', 'الوادي', 'خنشلة',
    'سوق أهراس', 'تيبازة', 'ميلة', 'عين الدفلى', 'النعامة', 'عين تموشنت', 'غرداية', 'غليزان', 'تيميمون',
    'برج باجي مختار', 'أولاد جلال', 'بني عباس', 'عين صالح', 'عين قزام', 'تقرت', 'جانت', 'المغير', 'المنيعة'
  ]
  
  useEffect(() => {
    // تحميل المنتج المحدد إذا وُجد
    const productId = searchParams.get('product')
    if (productId) {
      const product = getProductById(productId)
      setSelectedProduct(product)
    }
  }, [searchParams, getProductById])
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // إزالة الخطأ عند كتابة قيمة صحيحة
    if (errors[name as keyof OrderFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  const validateForm = (): boolean => {
    const newErrors: Partial<OrderFormData> = {}
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'الاسم مطلوب'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب'
    } else if (!/^(\+213|0)[567]\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'رقم الهاتف غير صحيح'
    }
    
    if (!formData.wilaya) {
      newErrors.wilaya = 'الولاية مطلوبة'
    }
    
    if (!formData.commune.trim()) {
      newErrors.commune = 'البلدية مطلوبة'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // محاكاة إرسال الطلب
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // حفظ الطلب في localStorage
      const order = {
        ...formData,
        id: Date.now().toString(),
        date: new Date().toISOString(),
        status: 'جديد',
        total: selectedProduct ? selectedProduct.price * formData.quantity : 0
      }
      
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]')
      existingOrders.push(order)
      localStorage.setItem('orders', JSON.stringify(existingOrders))
      
      // إرسال للـ ZR Express (محاكاة)
      console.log('إرسال الطلب لـ ZR Express:', order)
      
      // الانتقال لصفحة الشكر
      navigate('/thank-you', { 
        state: { 
          orderId: order.id,
          fullName: formData.fullName,
          total: order.total
        }
      })
      
    } catch (error) {
      alert('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <div className="order-form-page">
      <div className="container">
        <div className="section">
          <div className="section-title">
            <h1>نموذج الطلب</h1>
            <p className="section-subtitle">
              املئي البيانات التالية وسيتم التواصل معك لتأكيد الطلب
            </p>
          </div>
        </div>
        
        <div className="order-form-layout">
          {/* نموذج الطلب */}
          <div className="order-form">
            <form onSubmit={handleSubmit} className="card">
              <h2>معلومات الطلب</h2>
              
              {/* بيانات شخصية */}
              <div className="form-section">
                <h3>البيانات الشخصية</h3>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">
                    الاسم الكامل *
                  </label>
                  <div className="input-with-icon">
                    <User size={20} />
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`form-input ${errors.fullName ? 'error' : ''}`}
                      placeholder="ادخلي اسمك الكامل"
                    />
                  </div>
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">
                    رقم الهاتف *
                  </label>
                  <div className="input-with-icon">
                    <Phone size={20} />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`form-input ${errors.phone ? 'error' : ''}`}
                      placeholder="مثال: 0555123456"
                    />
                  </div>
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
              
              {/* بيانات التوصيل */}
              <div className="form-section">
                <h3>عنوان التوصيل</h3>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="wilaya">
                    الولاية *
                  </label>
                  <div className="input-with-icon">
                    <MapPin size={20} />
                    <select
                      id="wilaya"
                      name="wilaya"
                      value={formData.wilaya}
                      onChange={handleInputChange}
                      className={`form-select ${errors.wilaya ? 'error' : ''}`}
                    >
                      <option value="">اختاري ولايتك</option>
                      {algerianWilayas.map(wilaya => (
                        <option key={wilaya} value={wilaya}>
                          {wilaya}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.wilaya && <span className="error-message">{errors.wilaya}</span>}
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="commune">
                    البلدية *
                  </label>
                  <div className="input-with-icon">
                    <MapPin size={20} />
                    <input
                      type="text"
                      id="commune"
                      name="commune"
                      value={formData.commune}
                      onChange={handleInputChange}
                      className={`form-input ${errors.commune ? 'error' : ''}`}
                      placeholder="ادخلي اسم البلدية"
                    />
                  </div>
                  {errors.commune && <span className="error-message">{errors.commune}</span>}
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="address">
                    العنوان (اختياري)
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="عنوان مفصل (اختياري)"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="notes">
                    ملاحظات (اختياري)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="أي ملاحظات خاصة بالطلب"
                    rows={3}
                  />
                </div>
              </div>
              
              {/* تفاصيل المنتج */}
              {selectedProduct && (
                <div className="form-section">
                  <h3>تفاصيل المنتج</h3>
                  
                  <div className="selected-product">
                    <img src={selectedProduct.image} alt={selectedProduct.name} />
                    <div className="product-details">
                      <h4>{selectedProduct.name}</h4>
                      <p>المقاس: {formData.productSize || 'غير محدد'}</p>
                      <p>العدد: {formData.quantity}</p>
                      <p className="total-price">
                        المجموع: {(selectedProduct.price * formData.quantity).toLocaleString()} د.ج
                      </p>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="productSize">
                      المقاس
                    </label>
                    <select
                      id="productSize"
                      name="productSize"
                      value={formData.productSize}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="">اختاري المقاس</option>
                      {selectedProduct.sizes.map((size: string) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="quantity">
                      العدد
                    </label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      min="1"
                      max="10"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>
                </div>
              )}
              
              {/* أزرار العمل */}
              <div className="form-actions">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-full"
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading"></div>
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={20} style={{ marginLeft: '8px' }} />
                      اطلب الآن
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="btn btn-secondary btn-full"
                >
                  متابعة التسوق
                </button>
              </div>
            </form>
          </div>
          
          {/* معلومات إضافية */}
          <div className="order-info">
            <div className="card">
              <h3>معلومات التوصيل</h3>
              
              <div className="delivery-info">
                <div className="info-item">
                  <CreditCard size={20} />
                  <div>
                    <h4>الدفع عند الاستلام</h4>
                    <p>ادفعي عند وصول الطلب</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <Package size={20} />
                  <div>
                    <h4>توصيل سريع</h4>
                    <p>24-48 ساعة عبر ZR Express</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <CheckCircle size={20} />
                  <div>
                    <h4>ضمان الجودة</h4>
                    <p>إمكانية الإرجاع خلال 7 أيام</p>
                  </div>
                </div>
              </div>
              
              <div className="pricing-info">
                <h4>معلومات الأسعار</h4>
                <ul>
                  <li>توصيل مجاني للطلبات فوق 5000 د.ج</li>
                  <li>رسوم التوصيل العادي: 800 د.ج</li>
                  <li>رسوم التوصيل السريع: 1200 د.ج</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}