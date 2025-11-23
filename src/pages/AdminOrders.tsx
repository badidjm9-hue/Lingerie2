import React, { useState, useEffect } from 'react'
import { 
  Search, 
  Download, 
  Eye, 
  Phone, 
  MapPin, 
  Package,
  CheckCircle,
  Clock,
  X,
  RefreshCw
} from 'lucide-react'

interface Order {
  id: string
  fullName: string
  phone: string
  wilaya: string
  commune: string
  address: string
  notes: string
  productId: string
  productSize: string
  quantity: number
  status: string
  date: string
  total: number
  trackingNumber?: string
}

export const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showOrderModal, setShowOrderModal] = useState(false)
  
  const statusOptions = [
    { value: '', label: 'جميع الحالات' },
    { value: 'جديد', label: 'جديد' },
    { value: 'قيد المعالجة', label: 'قيد المعالجة' },
    { value: 'تم الإرسال', label: 'تم الإرسال' },
    { value: 'مكتمل', label: 'مكتمل' },
    { value: 'ملغي', label: 'ملغي' }
  ]
  
  useEffect(() => {
    loadOrders()
  }, [])
  
  useEffect(() => {
    filterOrders()
  }, [orders, searchTerm, statusFilter])
  
  const loadOrders = async () => {
    try {
      setLoading(true)
      const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
      setOrders(savedOrders)
    } catch (error) {
      console.error('خطأ في تحميل الطلبات:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const filterOrders = () => {
    let filtered = orders.filter(order => {
      const matchesSearch = 
        order.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.phone.includes(searchTerm) ||
        order.id.includes(searchTerm) ||
        order.wilaya.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = !statusFilter || order.status === statusFilter
      
      return matchesSearch && matchesStatus
    })
    
    // ترتيب حسب التاريخ (الأحدث أولاً)
    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    
    setFilteredOrders(filtered)
  }
  
  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    )
    
    setOrders(updatedOrders)
    localStorage.setItem('orders', JSON.stringify(updatedOrders))
    
    // محاكاة إرسال تحديث لـ ZR Express
    if (newStatus === 'تم الإرسال') {
      const trackingNumber = `ZR${Date.now()}`
      const ordersWithTracking = updatedOrders.map(order =>
        order.id === orderId ? { ...order, trackingNumber } : order
      )
      setOrders(ordersWithTracking)
      localStorage.setItem('orders', JSON.stringify(ordersWithTracking))
    }
  }
  
  const exportOrders = () => {
    const csvContent = [
      ['رقم الطلب', 'الاسم', 'الهاتف', 'الولاية', 'البلدية', 'المبلغ', 'الحالة', 'التاريخ'].join(','),
      ...filteredOrders.map(order => [
        order.id,
        order.fullName,
        order.phone,
        order.wilaya,
        order.commune,
        order.total,
        order.status,
        new Date(order.date).toLocaleDateString('ar-DZ')
      ].join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `orders_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'جديد': return '#ffc107'
      case 'قيد المعالجة': return '#007bff'
      case 'تم الإرسال': return '#17a2b8'
      case 'مكتمل': return '#28a745'
      case 'ملغي': return '#dc3545'
      default: return '#6c757d'
    }
  }
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'جديد': return <Clock size={16} />
      case 'قيد المعالجة': return <Package size={16} />
      case 'تم الإرسال': return <RefreshCw size={16} />
      case 'مكتمل': return <CheckCircle size={16} />
      case 'ملغي': return <X size={16} />
      default: return <Clock size={16} />
    }
  }
  
  const openOrderModal = (order: Order) => {
    setSelectedOrder(order)
    setShowOrderModal(true)
  }
  
  if (loading) {
    return (
      <div className="container">
        <div className="section">
          <div className="text-center">
            <div className="loading"></div>
            <p className="mt-sm">جاري تحميل الطلبات...</p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="admin-orders">
      <div className="container">
        {/* هيدر الصفحة */}
        <div className="admin-header">
          <div className="admin-title">
            <h1>إدارة الطلبات</h1>
            <p>متابعة وإدارة جميع طلبات العملاء</p>
          </div>
          
          <button onClick={exportOrders} className="btn btn-secondary">
            <Download size={20} style={{ marginLeft: '8px' }} />
            تصدير Excel
          </button>
        </div>
        
        {/* فلاتر البحث */}
        <div className="orders-filters">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="البحث بالاسم، الهاتف، رقم الطلب، أو الولاية..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          
          <div className="results-count">
            عرض {filteredOrders.length} من أصل {orders.length} طلب
          </div>
        </div>
        
        {/* جدول الطلبات */}
        <div className="orders-table-container">
          {filteredOrders.length === 0 ? (
            <div className="no-data">
              <Package size={64} />
              <h3>لا توجد طلبات</h3>
              <p>
                {searchTerm || statusFilter
                  ? 'لم نجد طلبات مطابقة لمعايير البحث'
                  : 'لم تتلق أي طلبات بعد'
                }
              </p>
            </div>
          ) : (
            <div className="orders-table">
              <table>
                <thead>
                  <tr>
                    <th>رقم الطلب</th>
                    <th>العميلة</th>
                    <th>معلومات التواصل</th>
                    <th>العنوان</th>
                    <th>المبلغ</th>
                    <th>الحالة</th>
                    <th>التاريخ</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td className="order-id">#{order.id}</td>
                      <td>
                        <div className="customer-info">
                          <strong>{order.fullName}</strong>
                          {order.trackingNumber && (
                            <div className="tracking-number">
                              تتبع: {order.trackingNumber}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="contact-info">
                          <div className="phone">
                            <Phone size={14} />
                            {order.phone}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="address-info">
                          <div className="wilaya">
                            <MapPin size={14} />
                            {order.wilaya}
                          </div>
                          <div className="commune">{order.commune}</div>
                          {order.address && (
                            <div className="full-address">{order.address}</div>
                          )}
                        </div>
                      </td>
                      <td className="amount">{order.total.toLocaleString()} د.ج</td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="status-select"
                          style={{ backgroundColor: getStatusColor(order.status) }}
                        >
                          {statusOptions.slice(1).map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="date">{formatDate(order.date)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => openOrderModal(order)}
                            className="action-btn view"
                            title="عرض التفاصيل"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      
      {/* نافذة تفاصيل الطلب */}
      {showOrderModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowOrderModal(false)}>
          <div className="modal-content order-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>تفاصيل الطلب #{selectedOrder.id}</h2>
              <button onClick={() => setShowOrderModal(false)} className="close-btn">
                <X size={24} />
              </button>
            </div>
            
            <div className="order-details">
              <div className="detail-section">
                <h3>معلومات العميلة</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>الاسم:</label>
                    <span>{selectedOrder.fullName}</span>
                  </div>
                  <div className="detail-item">
                    <label>الهاتف:</label>
                    <span>{selectedOrder.phone}</span>
                  </div>
                </div>
              </div>
              
              <div className="detail-section">
                <h3>عنوان التوصيل</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>الولاية:</label>
                    <span>{selectedOrder.wilaya}</span>
                  </div>
                  <div className="detail-item">
                    <label>البلدية:</label>
                    <span>{selectedOrder.commune}</span>
                  </div>
                  {selectedOrder.address && (
                    <div className="detail-item full-width">
                      <label>العنوان:</label>
                      <span>{selectedOrder.address}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="detail-section">
                <h3>تفاصيل الطلب</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>العدد:</label>
                    <span>{selectedOrder.quantity}</span>
                  </div>
                  <div className="detail-item">
                    <label>المقاس:</label>
                    <span>{selectedOrder.productSize}</span>
                  </div>
                  <div className="detail-item">
                    <label>المبلغ:</label>
                    <span className="amount">{selectedOrder.total.toLocaleString()} د.ج</span>
                  </div>
                  <div className="detail-item">
                    <label>الحالة:</label>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(selectedOrder.status) }}
                    >
                      {getStatusIcon(selectedOrder.status)}
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
              </div>
              
              {selectedOrder.notes && (
                <div className="detail-section">
                  <h3>ملاحظات</h3>
                  <p>{selectedOrder.notes}</p>
                </div>
              )}
              
              {selectedOrder.trackingNumber && (
                <div className="detail-section">
                  <h3>رقم التتبع</h3>
                  <div className="tracking-info">
                    <strong>{selectedOrder.trackingNumber}</strong>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(selectedOrder.trackingNumber!)
                        alert('تم نسخ رقم التتبع')
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      نسخ
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="modal-footer">
              <button onClick={() => setShowOrderModal(false)} className="btn btn-secondary">
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}