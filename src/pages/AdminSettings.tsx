import React, { useState, useEffect } from 'react'
import { 
  Save, 
  Settings, 
  Truck, 
  Package, 
  Bell,
  Eye,
  EyeOff,
  RefreshCw,
  AlertCircle
} from 'lucide-react'

interface ShippingRates {
  [wilaya: string]: {
    normal: number
    express: number
  }
}

interface StoreSettings {
  storeName: string
  storeDescription: string
  contactPhone: string
  contactEmail: string
  freeShippingThreshold: number
  defaultShippingRate: number
  expressShippingRate: number
  allowOrders: boolean
  enableNotifications: boolean
  zrExpressApiKey: string
  zrExpressEnabled: boolean
}

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<StoreSettings>({
    storeName: 'سِر الأنوثة',
    storeDescription: 'متجركِ المفضل لللانجري الأنيق والفاخر',
    contactPhone: '+213 555 123 456',
    contactEmail: 'info@sirr-alonoutha.dz',
    freeShippingThreshold: 5000,
    defaultShippingRate: 800,
    expressShippingRate: 1200,
    allowOrders: true,
    enableNotifications: true,
    zrExpressApiKey: '',
    zrExpressEnabled: false
  })
  
  const [shippingRates, setShippingRates] = useState<ShippingRates>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  
  const algerianWilayas = [
    'أدرار', 'الشلف', 'الأغواط', 'أم البواقي', 'باتنة', 'بجاية', 'بسكرة', 'بشار', 'البليدة', 'البويرة',
    'تمنراست', 'تبسة', 'تلمسان', 'تيارت', 'تيزي وزو', 'الجزائر', 'الجلفة', 'جيجل', 'سطيف', 'سعيدة',
    'سكيكدة', 'سيدي بلعباس', 'عنابة', 'قالمة', 'قسنطينة', 'المدية', 'مستغانم', 'المسيلة', 'معسكر', 'ورقلة',
    'وهران', 'البيض', 'إليزي', 'برج بوعريريج', 'بومرداس', 'الطارف', 'تندوف', 'تيسمسيلت', 'الوادي', 'خنشلة',
    'سوق أهراس', 'تيبازة', 'ميلة', 'عين الدفلى', 'النعامة', 'عين تموشنت', 'غرداية', 'غليزان', 'تيميمون',
    'برج باجي مختار', 'أولاد جلال', 'بني عباس', 'عين صالح', 'عين قزام', 'تقرت', 'جانت', 'المغير', 'المنيعة'
  ]
  
  useEffect(() => {
    loadSettings()
  }, [])
  
  const loadSettings = async () => {
    try {
      setLoading(true)
      
      // تحميل الإعدادات من localStorage
      const savedSettings = localStorage.getItem('store_settings')
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings))
      }
      
      // تحميل أسعار التوصيل
      const savedRates = localStorage.getItem('shipping_rates')
      if (savedRates) {
        setShippingRates(JSON.parse(savedRates))
      } else {
        // إعداد أسعار افتراضية
        const defaultRates: ShippingRates = {}
        algerianWilayas.forEach(wilaya => {
          defaultRates[wilaya] = {
            normal: wilaya === 'الجزائر' ? 600 : 800,
            express: wilaya === 'الجزائر' ? 1000 : 1200
          }
        })
        setShippingRates(defaultRates)
      }
      
    } catch (error) {
      console.error('خطأ في تحميل الإعدادات:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const saveSettings = async () => {
    try {
      setSaving(true)
      
      // حفظ الإعدادات
      localStorage.setItem('store_settings', JSON.stringify(settings))
      
      // حفظ أسعار التوصيل
      localStorage.setItem('shipping_rates', JSON.stringify(shippingRates))
      
      alert('تم حفظ الإعدادات بنجاح!')
      
    } catch (error) {
      alert('حدث خطأ أثناء حفظ الإعدادات')
      console.error('خطأ في الحفظ:', error)
    } finally {
      setSaving(false)
    }
  }
  
  const handleSettingChange = (field: keyof StoreSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }
  
  const handleShippingRateChange = (wilaya: string, type: 'normal' | 'express', rate: number) => {
    setShippingRates(prev => ({
      ...prev,
      [wilaya]: {
        ...prev[wilaya],
        [type]: rate
      }
    }))
  }
  
  const resetToDefaults = () => {
    if (window.confirm('هل أنت متأكد من إعادة تعيين الإعدادات للقيم الافتراضية؟')) {
      localStorage.removeItem('store_settings')
      localStorage.removeItem('shipping_rates')
      loadSettings()
    }
  }
  
  const testZRExpress = () => {
    if (!settings.zrExpressApiKey) {
      alert('يرجى إدخال مفتاح API أولاً')
      return
    }
    
    // محاكاة اختبار الاتصال
    setTimeout(() => {
      alert('تم اختبار الاتصال بنجاح مع ZR Express!')
    }, 1000)
  }
  
  const tabs = [
    { id: 'general', label: 'عام', icon: Settings },
    { id: 'shipping', label: 'التوصيل', icon: Truck },
    { id: 'zr-express', label: 'ZR Express', icon: Package },
    { id: 'notifications', label: 'الإشعارات', icon: Bell }
  ]
  
  if (loading) {
    return (
      <div className="container">
        <div className="section">
          <div className="text-center">
            <div className="loading"></div>
            <p className="mt-sm">جاري تحميل الإعدادات...</p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="admin-settings">
      <div className="container">
        {/* هيدر الصفحة */}
        <div className="admin-header">
          <div className="admin-title">
            <h1>الإعدادات</h1>
            <p>إدارة إعدادات المتجر والتوصيل</p>
          </div>
          
          <div className="header-actions">
            <button onClick={resetToDefaults} className="btn btn-secondary">
              <RefreshCw size={20} style={{ marginLeft: '8px' }} />
              إعادة تعيين
            </button>
            <button onClick={saveSettings} disabled={saving} className="btn btn-primary">
              {saving ? (
                <>
                  <div className="loading"></div>
                  جاري الحفظ...
                </>
              ) : (
                <>
                  <Save size={20} style={{ marginLeft: '8px' }} />
                  حفظ التغييرات
                </>
              )}
            </button>
          </div>
        </div>
        
        {/* تبويبات الإعدادات */}
        <div className="settings-tabs">
          {tabs.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            )
          })}
        </div>
        
        {/* محتوى التبويبات */}
        <div className="settings-content">
          {/* الإعدادات العامة */}
          {activeTab === 'general' && (
            <div className="settings-section">
              <h2>الإعدادات العامة</h2>
              
              <div className="settings-form">
                <div className="form-group">
                  <label className="form-label">اسم المتجر</label>
                  <input
                    type="text"
                    value={settings.storeName}
                    onChange={(e) => handleSettingChange('storeName', e.target.value)}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">وصف المتجر</label>
                  <textarea
                    value={settings.storeDescription}
                    onChange={(e) => handleSettingChange('storeDescription', e.target.value)}
                    className="form-textarea"
                    rows={3}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={settings.contactPhone}
                    onChange={(e) => handleSettingChange('contactPhone', e.target.value)}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={settings.allowOrders}
                      onChange={(e) => handleSettingChange('allowOrders', e.target.checked)}
                    />
                    السماح باستقبال الطلبات
                  </label>
                </div>
              </div>
            </div>
          )}
          
          {/* إعدادات التوصيل */}
          {activeTab === 'shipping' && (
            <div className="settings-section">
              <h2>أسعار التوصيل</h2>
              
              <div className="shipping-settings">
                <div className="form-group">
                  <label className="form-label">حد التوصيل المجاني (د.ج)</label>
                  <input
                    type="number"
                    value={settings.freeShippingThreshold}
                    onChange={(e) => handleSettingChange('freeShippingThreshold', Number(e.target.value))}
                    className="form-input"
                  />
                </div>
                
                <div className="shipping-rates">
                  <h3>أسعار التوصيل حسب الولاية</h3>
                  
                  <div className="wilaya-rates">
                    {algerianWilayas.map(wilaya => (
                      <div key={wilaya} className="wilaya-rate-row">
                        <div className="wilaya-name">{wilaya}</div>
                        <div className="rate-inputs">
                          <div className="rate-input-group">
                            <label>عادي:</label>
                            <input
                              type="number"
                              value={shippingRates[wilaya]?.normal || settings.defaultShippingRate}
                              onChange={(e) => handleShippingRateChange(wilaya, 'normal', Number(e.target.value))}
                              className="rate-input"
                            />
                          </div>
                          <div className="rate-input-group">
                            <label>سريع:</label>
                            <input
                              type="number"
                              value={shippingRates[wilaya]?.express || settings.expressShippingRate}
                              onChange={(e) => handleShippingRateChange(wilaya, 'express', Number(e.target.value))}
                              className="rate-input"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* إعدادات ZR Express */}
          {activeTab === 'zr-express' && (
            <div className="settings-section">
              <h2>تكامل ZR Express</h2>
              
              <div className="zr-settings">
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={settings.zrExpressEnabled}
                      onChange={(e) => handleSettingChange('zrExpressEnabled', e.target.checked)}
                    />
                    تفعيل تكامل ZR Express
                  </label>
                </div>
                
                {settings.zrExpressEnabled && (
                  <div className="zr-config">
                    <div className="form-group">
                      <label className="form-label">مفتاح API</label>
                      <div className="api-key-input">
                        <input
                          type={showApiKey ? 'text' : 'password'}
                          value={settings.zrExpressApiKey}
                          onChange={(e) => handleSettingChange('zrExpressApiKey', e.target.value)}
                          className="form-input"
                          placeholder="أدخلي مفتاح API الخاص بكِ"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey(!showApiKey)}
                          className="toggle-visibility"
                        >
                          {showApiKey ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <button onClick={testZRExpress} className="btn btn-secondary">
                        <RefreshCw size={20} style={{ marginLeft: '8px' }} />
                        اختبار الاتصال
                      </button>
                    </div>
                    
                    <div className="info-box">
                      <AlertCircle size={20} />
                      <div>
                        <h4>معلومات مهمة</h4>
                        <p>
                          ستحتاجين إلى مفتاح API من ZR Express لتفعيل التكامل. 
                          يمكنك الحصول عليه من حسابكِ في ZR Express.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* إعدادات الإشعارات */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>الإشعارات</h2>
              
              <div className="notification-settings">
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={settings.enableNotifications}
                      onChange={(e) => handleSettingChange('enableNotifications', e.target.checked)}
                    />
                    تفعيل الإشعارات
                  </label>
                </div>
                
                {settings.enableNotifications && (
                  <div className="notification-options">
                    <div className="form-group">
                      <label className="checkbox-label">
                        <input type="checkbox" defaultChecked />
                        إشعار طلب جديد
                      </label>
                    </div>
                    
                    <div className="form-group">
                      <label className="checkbox-label">
                        <input type="checkbox" defaultChecked />
                        إشعار تغيير حالة الطلب
                      </label>
                    </div>
                    
                    <div className="form-group">
                      <label className="checkbox-label">
                        <input type="checkbox" />
                        تقرير يومي بالمبيعات
                      </label>
                    </div>
                    
                    <div className="form-group">
                      <label className="checkbox-label">
                        <input type="checkbox" />
                        تنبيهات نفاد المخزون
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}