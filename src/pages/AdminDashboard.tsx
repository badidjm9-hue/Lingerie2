import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Package, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Clock,
  CheckCircle,
  Plus,
  Eye
} from 'lucide-react'

interface DashboardStats {
  totalOrders: number
  pendingOrders: number
  completedOrders: number
  totalRevenue: number
  totalProducts: number
  todayOrders: number
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    todayOrders: 0
  })
  
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    loadDashboardData()
  }, [])
  
  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // تحميل الطلبات
      const orders = JSON.parse(localStorage.getItem('orders') || '[]')
      
      // تحميل المنتجات
      const products = JSON.parse(localStorage.getItem('products') || '[]')
      
      // حساب الإحصائيات
      const today = new Date().toDateString()
      const todayOrders = orders.filter((order: any) => 
        new Date(order.date).toDateString() === today
      )
      
      const pendingOrders = orders.filter((order: any) => 
        order.status === 'جديد' || order.status === 'قيد المعالجة'
      )
      
      const completedOrders = orders.filter((order: any) => 
        order.status === 'مكتمل'
      )
      
      const totalRevenue = orders
        .filter((order: any) => order.status === 'مكتمل')
        .reduce((sum: number, order: any) => sum + (order.total || 0), 0)
      
      setStats({
        totalOrders: orders.length,
        pendingOrders: pendingOrders.length,
        completedOrders: completedOrders.length,
        totalRevenue,
        totalProducts: products.length,
        todayOrders: todayOrders.length
      })
      
      // آخر 5 طلبات
      setRecentOrders(orders.slice(-5).reverse())
      
    } catch (error) {
      console.error('خطأ في تحميل البيانات:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'جديد':
        return 'var(--color-warning)'
      case 'قيد المعالجة':
        return 'var(--color-primary)'
      case 'تم الإرسال':
        return 'var(--color-success)'
      case 'مكتمل':
        return 'var(--color-success)'
      default:
        return 'var(--color-text-secondary)'
    }
  }
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-DZ', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  if (loading) {
    return (
      <div className="container">
        <div className="section">
          <div className="text-center">
            <div className="loading"></div>
            <p className="mt-sm">جاري تحميل لوحة التحكم...</p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="admin-dashboard">
      <div className="container">
        {/* هيدر لوحة التحكم */}
        <div className="admin-header">
          <div className="admin-title">
            <h1>لوحة التحكم</h1>
            <p>مرحباً بكِ في متجر سِر الأنوثة</p>
          </div>
          
          <div className="admin-actions">
            <Link to="/admin/products" className="btn btn-primary">
              <Plus size={20} style={{ marginLeft: '8px' }} />
              إضافة منتج
            </Link>
            <Link to="/admin/orders" className="btn btn-secondary">
              <Eye size={20} style={{ marginLeft: '8px' }} />
              عرض جميع الطلبات
            </Link>
          </div>
        </div>
        
        {/* الإحصائيات السريعة */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <ShoppingBag size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>إجمالي الطلبات</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon pending">
              <Clock size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.pendingOrders}</h3>
              <p>طلبات معلقة</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon completed">
              <CheckCircle size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.completedOrders}</h3>
              <p>طلبات مكتملة</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon revenue">
              <DollarSign size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.totalRevenue.toLocaleString()}</h3>
              <p>إجمالي الإيرادات (د.ج)</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon products">
              <Package size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.totalProducts}</h3>
              <p>عدد المنتجات</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon today">
              <TrendingUp size={32} />
            </div>
            <div className="stat-content">
              <h3>{stats.todayOrders}</h3>
              <p>طلبات اليوم</p>
            </div>
          </div>
        </div>
        
        {/* آخر الطلبات */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>آخر الطلبات</h2>
            <Link to="/admin/orders" className="btn btn-secondary">
              عرض جميع الطلبات
            </Link>
          </div>
          
          {recentOrders.length === 0 ? (
            <div className="no-data">
              <Package size={64} />
              <h3>لا توجد طلبات بعد</h3>
              <p>ستظهر الطلبات هنا عندما تبدأ في استقبالها</p>
              <Link to="/order" className="btn btn-primary">
                تجربة نموذج الطلب
              </Link>
            </div>
          ) : (
            <div className="recent-orders-table">
              <table>
                <thead>
                  <tr>
                    <th>رقم الطلب</th>
                    <th>الاسم</th>
                    <th>الهاتف</th>
                    <th>الولاية</th>
                    <th>المبلغ</th>
                    <th>الحالة</th>
                    <th>التاريخ</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order: any) => (
                    <tr key={order.id}>
                      <td className="order-id">#{order.id}</td>
                      <td>{order.fullName}</td>
                      <td>{order.phone}</td>
                      <td>{order.wilaya}</td>
                      <td className="amount">{(order.total || 0).toLocaleString()} د.ج</td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusColor(order.status) }}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="date">{formatDate(order.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        {/* روابط سريعة */}
        <div className="quick-links">
          <h2>روابط سريعة</h2>
          <div className="links-grid">
            <Link to="/admin/products" className="quick-link">
              <Package size={32} />
              <h3>إدارة المنتجات</h3>
              <p>إضافة، تعديل، وحذف المنتجات</p>
            </Link>
            
            <Link to="/admin/orders" className="quick-link">
              <ShoppingBag size={32} />
              <h3>إدارة الطلبات</h3>
              <p>متابعة حالة الطلبات وتحديثها</p>
            </Link>
            
            <Link to="/admin/settings" className="quick-link">
              <Users size={32} />
              <h3>الإعدادات</h3>
              <p>إدارة أسعار التوصيل والإعدادات</p>
            </Link>
            
            <div className="quick-link" onClick={() => window.open('/', '_blank')}>
              <Eye size={32} />
              <h3>عرض المتجر</h3>
              <p>زيارة المتجر من منظور العميلة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}