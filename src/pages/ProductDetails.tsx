import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Heart, ShoppingBag, Star, Check, X } from 'lucide-react'
import { Product, ProductCard } from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getProductById, getFeaturedProducts } = useProducts()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  
  const relatedProducts = getFeaturedProducts().filter(p => p.id !== product?.id).slice(0, 4)
  
  useEffect(() => {
    if (id) {
      const foundProduct = getProductById(id)
      setProduct(foundProduct || null)
      if (foundProduct && foundProduct.sizes.length > 0) {
        setSelectedSize(foundProduct.sizes[0])
      }
    }
  }, [id, getProductById])
  
  if (!product) {
    return (
      <div className="container">
        <div className="section">
          <div className="text-center">
            <h2>لم نجد المنتج</h2>
            <p>المنتج المطلوب غير متوفر</p>
            <Link to="/products" className="btn btn-primary">
              العودة للمنتجات
            </Link>
          </div>
        </div>
      </div>
    )
  }
  
  // صور المنتج (في التطبيق الحقيقي ستكون من API)
  const productImages = [
    product.image,
    product.image, // مؤقتاً نفس الصورة
    product.image  // مؤقتاً نفس الصورة
  ]
  
  const handleOrderNow = () => {
    if (!selectedSize) {
      alert('يرجى اختيار المقاس')
      return
    }
    
    // الانتقال لصفحة الطلب مع تفاصيل المنتج
    navigate(`/order?product=${product.id}&size=${selectedSize}&quantity=${quantity}`)
  }
  
  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
  }
  
  return (
    <div className="product-details-page">
      {/* مسار التنقل */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">الرئيسية</Link>
          <span>/</span>
          <Link to="/products">المنتجات</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>
      </div>
      
      {/* تفاصيل المنتج */}
      <section className="section">
        <div className="container">
          <div className="product-details">
            {/* منطقة الصور */}
            <div className="product-images">
              <div className="main-image">
                <img
                  src={productImages[activeImageIndex]}
                  alt={product.name}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2Y0ZjRmNCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM3NTc1NzUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7YrNit2K8g2K3ZiNmEINmE2YjYsPC90ZXh0Pjwvc3ZnPg=='
                  }}
                />
              </div>
              
              <div className="thumbnail-images">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${activeImageIndex === index ? 'active' : ''}`}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>
            
            {/* معلومات المنتج */}
            <div className="product-info">
              <h1>{product.name}</h1>
              
              <div className="product-price-details">
                <div className="price">
                  <span className="current-price">{product.price.toLocaleString()} د.ج</span>
                  {product.originalPrice && (
                    <span className="original-price">
                      {product.originalPrice.toLocaleString()} د.ج
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <div className="discount-badge">
                    خصم {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </div>
                )}
              </div>
              
              <div className="product-rating">
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={20} fill="currentColor" className="star" />
                  ))}
                </div>
                <span>(4.8) 25 مراجعة</span>
              </div>
              
              <div className="product-description">
                <h3>وصف المنتج</h3>
                <p>{product.description}</p>
              </div>
              
              <div className="product-availability">
                <div className="stock-info">
                  {product.inStock ? (
                    <>
                      <Check size={20} className="in-stock-icon" />
                      <span className="in-stock">متوفر في المخزن</span>
                    </>
                  ) : (
                    <>
                      <X size={20} className="out-of-stock-icon" />
                      <span className="out-of-stock">نفد المخزون</span>
                    </>
                  )}
                </div>
              </div>
              
              {/* اختيار المقاس */}
              <div className="product-options">
                <div className="size-selection">
                  <h3>اختاري المقاس</h3>
                  <div className="size-options">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                        onClick={() => handleSizeSelect(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* الكمية */}
                <div className="quantity-selection">
                  <h3>العدد</h3>
                  <div className="quantity-controls">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      disabled={quantity >= 10}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              
              {/* أزرار العمل */}
              <div className="product-actions">
                <button
                  onClick={handleOrderNow}
                  disabled={!product.inStock}
                  className="btn btn-primary btn-full"
                >
                  <ShoppingBag size={20} style={{ marginLeft: '8px' }} />
                  اطلبي الآن
                </button>
                
                <button className="btn btn-secondary btn-full">
                  <Heart size={20} style={{ marginLeft: '8px' }} />
                  أضيفي للمفضلة
                </button>
              </div>
              
              {/* مزايا المنتج */}
              <div className="product-benefits">
                <div className="benefit">
                  <Check size={16} />
                  <span>توصيل مجاني للطلبات فوق 5000 د.ج</span>
                </div>
                <div className="benefit">
                  <Check size={16} />
                  <span>إمكانية الإرجاع خلال 7 أيام</span>
                </div>
                <div className="benefit">
                  <Check size={16} />
                  <span>ضمان الجودة 6 أشهر</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* منتجات مشابهة */}
      {relatedProducts.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--color-primary-light)' }}>
          <div className="container">
            <div className="section-title">
              <h2>منتجات قد تعجبك</h2>
            </div>
            
            <div className="grid grid-products">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}