import React, { useState, useMemo } from 'react'
import { Search, Grid, List } from 'lucide-react'
import { ProductCard } from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

export const Products: React.FC = () => {
  const { products, loading, getCategories } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  // الحصول على الفئات المتاحة
  const categories = getCategories()
  
  // تصفية وترتيب المنتجات
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      
      return matchesSearch && matchesCategory && matchesPrice
    })
    
    // ترتيب المنتجات
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'name':
        default:
          return a.name.localeCompare(b.name, 'ar')
      }
    })
    
    return filtered
  }, [products, searchTerm, selectedCategory, priceRange, sortBy])
  
  const handleResetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('')
    setPriceRange([0, 10000])
    setSortBy('name')
  }
  
  return (
    <div className="products-page">
      {/* الهيدر */}
      <div className="section">
        <div className="container">
          <div className="section-title">
            <h1>منتجاتنا</h1>
            <p className="section-subtitle">
              اكتشفي تشكيلتنا الواسعة من أجمل قطع اللانجري
            </p>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="products-layout">
          {/* شريط الفلاتر */}
          <div className="filters-sidebar">
            <div className="card">
              <h3>البحث والفلترة</h3>
              
              {/* شريط البحث */}
              <div className="form-group">
                <label className="form-label">البحث</label>
                <div className="search-input">
                  <Search size={20} />
                  <input
                    type="text"
                    placeholder="ابحثي في المنتجات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>
              
              {/* الفئة */}
              <div className="form-group">
                <label className="form-label">الفئة</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="form-select"
                >
                  <option value="">جميع الفئات</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* نطاق السعر */}
              <div className="form-group">
                <label className="form-label">
                  نطاق السعر: {priceRange[0]} - {priceRange[1]} د.ج
                </label>
                <div className="price-range">
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                  />
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  />
                </div>
              </div>
              
              {/* الترتيب */}
              <div className="form-group">
                <label className="form-label">ترتيب حسب</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-select"
                >
                  <option value="name">الاسم</option>
                  <option value="price-low">السعر: من الأقل للأعلى</option>
                  <option value="price-high">السعر: من الأعلى للأقل</option>
                </select>
              </div>
              
              {/* زر إعادة تعيين الفلاتر */}
              <button onClick={handleResetFilters} className="btn btn-secondary btn-full">
                إعادة تعيين الفلاتر
              </button>
            </div>
          </div>
          
          {/* منطقة المنتجات */}
          <div className="products-main">
            {/* شريط الأدوات */}
            <div className="products-toolbar">
              <div className="results-info">
                <span>
                  عرض {filteredAndSortedProducts.length} من أصل {products.length} منتج
                </span>
              </div>
              
              <div className="view-controls">
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid size={20} />
                </button>
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
            
            {/* عرض المنتجات */}
            {loading ? (
              <div className="text-center">
                <div className="loading"></div>
                <p className="mt-sm">جاري تحميل المنتجات...</p>
              </div>
            ) : filteredAndSortedProducts.length === 0 ? (
              <div className="no-results">
                <h3>لم نجد أي منتجات</h3>
                <p>جربي تغيير معايير البحث أو الفلاتر</p>
                <button onClick={handleResetFilters} className="btn btn-primary">
                  عرض جميع المنتجات
                </button>
              </div>
            ) : (
              <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                {filteredAndSortedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}