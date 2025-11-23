import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Settings } from 'lucide-react'

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  
  const isAdminRoute = location.pathname.startsWith('/admin')
  
  const navItems = [
    { path: '/', label: 'الرئيسية' },
    { path: '/products', label: 'المنتجات' },
    { path: '/order', label: 'اطلبي الآن' }
  ]
  
  const adminNavItems = [
    { path: '/admin', label: 'لوحة التحكم' },
    { path: '/admin/products', label: 'إدارة المنتجات' },
    { path: '/admin/orders', label: 'إدارة الطلبات' },
    { path: '/admin/settings', label: 'الإعدادات' }
  ]
  
  const currentNavItems = isAdminRoute ? adminNavItems : navItems
  
  const isActiveLink = (path: string) => {
    return location.pathname === path
  }
  
  return (
    <header className="header">
      <div className="container">
        <nav className="header-nav">
          {/* اللوجو */}
          <Link to="/" className="logo">
            سِر الأنوثة
          </Link>
          
          {/* قائمة التنقل - سطح المكتب */}
          <ul className="nav-menu">
            {currentNavItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            
            {/* روابط إضافية للوحة التحكم */}
            {!isAdminRoute && (
              <li>
                <Link to="/admin" className="nav-link" title="لوحة التحكم">
                  <Settings size={20} />
                </Link>
              </li>
            )}
          </ul>
          
          {/* زر القائمة - للهواتف */}
          <button
            className="btn btn-secondary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="القائمة"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        
        {/* القائمة المنسدلة - للهواتف */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <ul className="nav-menu">
              {currentNavItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              
              {!isAdminRoute && (
                <li>
                  <Link
                    to="/admin"
                    className="nav-link"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    لوحة التحكم
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}