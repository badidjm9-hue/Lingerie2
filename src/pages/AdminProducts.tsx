import React, { useState } from 'react'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Package, 
  Eye, 
  EyeOff,
  X
} from 'lucide-react'
import { ProductCard, Product } from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

export const AdminProducts: React.FC = () => {
  const { 
    products, 
    loading, 
    addProduct, 
    updateProduct, 
    deleteProduct,
    getCategories,
    refreshProducts
  } = useProducts()
  
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    image: '',
    description: '',
    category: '',
    sizes: '',
    inStock: true,
    featured: false
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const categories = getCategories()
  
  // فلترة المنتجات
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })
  
  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      originalPrice: '',
      image: '',
      description: '',
      category: '',
      sizes: '',
      inStock: true,
      featured: false
    })
    setErrors({})
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // إزالة الخطأ عند كتابة قيمة صحيحة
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = 'اسم المنتج مطلوب'
    if (!formData.price.trim()) newErrors.price = 'السعر مطلوب'
    else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'السعر يجب أن يكون رقماً صحيحاً'
    }
    
    if (formData.originalPrice && (isNaN(Number(formData.originalPrice)) || Number(formData.originalPrice) <= 0)) {
      newErrors.originalPrice = 'السعر الأصلي يجب أن يكون رقماً صحيحاً'
    }
    
    if (!formData.description.trim()) newErrors.description = 'وصف المنتج مطلوب'
    if (!formData.category.trim()) newErrors.category = 'الفئة مطلوبة'
    if (!formData.sizes.trim()) newErrors.sizes = 'المقاسات مطلوبة'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    const productData = {
      name: formData.name,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
      image: formData.image || 'https://images.unsplash.com/photo-1544957992-20349e4a0b26?w=400&h=400&fit=crop',
      description: formData.description,
      category: formData.category,
      sizes: formData.sizes.split(',').map(s => s.trim()).filter(s => s),
      inStock: formData.inStock,
      featured: formData.featured
    }
    
    try {
      if (editingProduct) {
        updateProduct(editingProduct.id, productData)
        setEditingProduct(null)
      } else {
        addProduct(productData)
      }
      
      resetForm()
      setShowAddForm(false)
      refreshProducts()
    } catch (error) {
      alert('حدث خطأ أثناء حفظ المنتج')
    }
  }
  
  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      image: product.image,
      description: product.description,
      category: product.category,
      sizes: product.sizes.join(', '),
      inStock: product.inStock,
      featured: product.featured || false
    })
    setEditingProduct(product)
    setShowAddForm(true)
  }
  
  const handleDelete = (product: Product) => {
    if (window.confirm(`هل أنت متأكد من حذف المنتج "${product.name}"؟`)) {
      deleteProduct(product.id)
      refreshProducts()
    }
  }
  
  const toggleStockStatus = (product: Product) => {
    updateProduct(product.id, { inStock: !product.inStock })
    refreshProducts()
  }
  
  if (loading) {
    return (
      <div className="container">
        <div className="section">
          <div className="text-center">
            <div className="loading"></div>
            <p className="mt-sm">جاري تحميل المنتجات...</p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="admin-products">
      <div className="container">
        {/* هيدر الصفحة */}
        <div className="admin-header">
          <div className="admin-title">
            <h1>إدارة المنتجات</h1>
            <p>إدارة وتحديث منتجات متجر سِر الأنوثة</p>
          </div>
          
          <button 
            onClick={() => {
              resetForm()
              setShowAddForm(true)
              setEditingProduct(null)
            }}
            className="btn btn-primary"
          >
            <Plus size={20} style={{ marginLeft: '8px' }} />
            إضافة منتج
          </button>
        </div>
        
        {/* شريط البحث والفلترة */}
        <div className="products-filters">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="البحث في المنتجات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">جميع الفئات</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          
          <div className="results-count">
            عرض {filteredProducts.length} من أصل {products.length} منتج
          </div>
        </div>
        
        {/* نموذج إضافة/تعديل المنتج */}
        {showAddForm && (
          <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}</h2>
                <button onClick={() => setShowAddForm(false)} className="close-btn">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">اسم المنتج *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${errors.name ? 'error' : ''}`}
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">السعر (د.ج) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      className={`form-input ${errors.price ? 'error' : ''}`}
                    />
                    {errors.price && <span className="error-message">{errors.price}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">السعر الأصلي (د.ج)</label>
                    <input
                      type="number"
                      name="originalPrice"
                      value={formData.originalPrice}
                      onChange={handleInputChange}
                      className={`form-input ${errors.originalPrice ? 'error' : ''}`}
                    />
                    {errors.originalPrice && <span className="error-message">{errors.originalPrice}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">الفئة *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className={`form-select ${errors.category ? 'error' : ''}`}
                    >
                      <option value="">اختاري الفئة</option>
                      <option value="ست لINGERIE">ست لINGERIE</option>
                      <option value="باتي لINGERIE">باتي لINGERIE</option>
                      <option value="بودي سوست">بودي سوست</option>
                      <option value="قميص نوم">قميص نوم</option>
                      <option value="متجه">متجه</option>
                    </select>
                    {errors.category && <span className="error-message">{errors.category}</span>}
                  </div>
                  
                  <div className="form-group full-width">
                    <label className="form-label">المقاسات *</label>
                    <input
                      type="text"
                      name="sizes"
                      value={formData.sizes}
                      onChange={handleInputChange}
                      placeholder="مثال: S, M, L, XL"
                      className={`form-input ${errors.sizes ? 'error' : ''}`}
                    />
                    {errors.sizes && <span className="error-message">{errors.sizes}</span>}
                  </div>
                  
                  <div className="form-group full-width">
                    <label className="form-label">رابط الصورة</label>
                    <input
                      type="url"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://..."
                    />
                  </div>
                  
                  <div className="form-group full-width">
                    <label className="form-label">وصف المنتج *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className={`form-textarea ${errors.description ? 'error' : ''}`}
                    />
                    {errors.description && <span className="error-message">{errors.description}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="inStock"
                        checked={formData.inStock}
                        onChange={handleInputChange}
                      />
                      متوفر في المخزن
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                      />
                      منتج مميز
                    </label>
                  </div>
                </div>
                
                <div className="form-actions">
                  <button type="button" onClick={() => setShowAddForm(false)} className="btn btn-secondary">
                    إلغاء
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingProduct ? 'تحديث' : 'إضافة'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        
        {/* قائمة المنتجات */}
        {filteredProducts.length === 0 ? (
          <div className="no-data">
            <Package size={64} />
            <h3>لا توجد منتجات</h3>
            <p>
              {searchTerm || selectedCategory 
                ? 'لم نجد منتجات مطابقة لمعايير البحث'
                : 'لم تقومي بإضافة أي منتجات بعد'
              }
            </p>
            <button 
              onClick={() => {
                resetForm()
                setShowAddForm(true)
              }}
              className="btn btn-primary"
            >
              إضافة أول منتج
            </button>
          </div>
        ) : (
          <div className="products-admin-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-admin-card">
                <ProductCard product={product} />
                
                <div className="product-actions">
                  <button
                    onClick={() => handleEdit(product)}
                    className="action-btn edit"
                    title="تعديل"
                  >
                    <Edit size={16} />
                  </button>
                  
                  <button
                    onClick={() => toggleStockStatus(product)}
                    className={`action-btn ${product.inStock ? 'hide' : 'show'}`}
                    title={product.inStock ? 'إخفاء' : 'إظهار'}
                  >
                    {product.inStock ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  
                  <button
                    onClick={() => handleDelete(product)}
                    className="action-btn delete"
                    title="حذف"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}