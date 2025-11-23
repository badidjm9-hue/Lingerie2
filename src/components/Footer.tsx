import React from 'react'
import { Phone, Mail, MapPin, Truck, Shield, Clock } from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* قسم المعلومات الأساسية */}
        <div className="footer-content">
          <div className="footer-section">
            <h3>سِر الأنوثة</h3>
            <p>
              متجركِ المفضل لللانجري الأنيق والفاخر. 
              نوفر لكِ أفضل التشكيلات بأعلى جودة وأسعار مناسبة.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>خدماتنا</h4>
            <ul className="footer-links">
              <li>توصيل سريع وآمن</li>
              <li>ضمان الجودة</li>
              <li>خدمة عملاء ممتازة</li>
              <li>أسعار تنافسية</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>معلومات التواصل</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={16} />
                <span>+213 555 123 456</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@sirr-alonoutha.dz</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>الجزائر العاصمة، الجزائر</span>
              </div>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>مزايا التوصيل</h4>
            <div className="features">
              <div className="feature">
                <Truck size={16} />
                <span>توصيل عبر ZR Express</span>
              </div>
              <div className="feature">
                <Shield size={16} />
                <span>تغليف آمن ومحمي</span>
              </div>
              <div className="feature">
                <Clock size={16} />
                <span>توصيل خلال 24-48 ساعة</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* خط الفصل */}
        <hr className="footer-divider" />
        
        {/* معلومات حقوق الطبع */}
        <div className="footer-bottom">
          <p>&copy; 2024 سِر الأنوثة. جميع الحقوق محفوظة.</p>
          <p>تم التطوير بواسطة MiniMax Agent</p>
        </div>
      </div>
    </footer>
  )
}