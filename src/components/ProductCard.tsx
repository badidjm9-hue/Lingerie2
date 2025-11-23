import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  description: string
  category: string
  sizes: string[]
  inStock: boolean
  featured?: boolean
}

interface ProductCardProps {
  product: Product
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="card card-product">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={(e) => {
            // صورة احتياطية في حالة فشل تحميل الصورة
            const target = e.target as HTMLImageElement
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2Y0ZjRmNCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM3NTc1NzUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7YrNit2K8g2K3ZiNmEINmE2YjYsDwvdGV4dD48L3N2Zz4='
          }}
        />
      </Link>
      
      <div className="product-info">
        <h3 className="product-title">
          <Link to={`/product/${product.id}`}>
            {product.name}
          </Link>
        </h3>
        
        <div className="product-price">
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
        
        <div className="product-sizes">
          المقاسات المتاحة: {product.sizes.join(', ')}
        </div>
        
        <div className="stock-status">
          {product.inStock ? (
            <span className="in-stock">متوفر</span>
          ) : (
            <span className="out-of-stock">نفد المخزون</span>
          )}
        </div>
        
        <Link to={`/order?product=${product.id}`} className="btn btn-primary btn-full">
          <ShoppingBag size={18} style={{ marginLeft: '8px' }} />
          اطلبي الآن
        </Link>
      </div>
    </div>
  )
}