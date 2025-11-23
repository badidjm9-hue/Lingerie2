import { useState, useEffect } from 'react'
import { Product } from '../components/ProductCard'

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  useEffect(() => {
    loadProducts()
  }, [])
  
  const loadProducts = async () => {
    try {
      setLoading(true)
      
      // محاولة تحميل المنتجات من localStorage أولاً
      const savedProducts = localStorage.getItem('products')
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts))
        setLoading(false)
        return
      }
      
      // إذا لم توجد منتجات محفوظة، استخدم المنتجات الافتراضية
      const defaultProducts: Product[] = [
        {
          id: '1',
          name: 'ست لINGERIE فاخر من الحرير',
          price: 4500,
          originalPrice: 5200,
          image: 'https://images.unsplash.com/photo-1544957992-20349e4a0b26?w=400&h=400&fit=crop',
          description: 'ست لingerie فاخر مصنوع من أجود أنواع الحرير الطبيعي، يجمع بين الراحة والأناقة',
          category: 'ست لingerie',
          sizes: ['S', 'M', 'L', 'XL'],
          inStock: true,
          featured: true
        },
        {
          id: '2',
          name: 'باتي لINGERIE قطني ناعم',
          price: 2800,
          image: 'https://images.unsplash.com/photo-1589466201950-d58c9324773b?w=400&h=400&fit=crop',
          description: 'باتي لingerie مريح من القطن العضوي الناعم، مثالي للاستخدام اليومي',
          category: 'باتي لingerie',
          sizes: ['S', 'M', 'L', 'XL'],
          inStock: true,
          featured: true
        },
        {
          id: '3',
          name: 'بودي سوست فاخر مطرز',
          price: 6500,
          originalPrice: 7500,
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
          description: 'بودي سوست أنيق مع تطريز يدوي فاخر، مصمم للمناسبات الخاصة',
          category: 'بودي سوست',
          sizes: ['S', 'M', 'L', 'XL'],
          inStock: true,
          featured: true
        },
        {
          id: '4',
          name: 'قميص نوم حريري فاخر',
          price: 5800,
          image: 'https://images.unsplash.com/photo-1571907480490-3b9f9f4a4f4e?w=400&h=400&fit=crop',
          description: 'قميص نوم من الحرير الطبيعي الناعم، يوفر الراحة الأناقة ليلاً',
          category: 'قميص نوم',
          sizes: ['S', 'M', 'L', 'XL'],
          inStock: true,
          featured: true
        },
        {
          id: '5',
          name: 'ست لINGERIE رياضي مريح',
          price: 3200,
          image: 'https://images.unsplash.com/photo-1589466201950-d58c9324773b?w=400&h=400&fit=crop',
          description: 'ست لingerie رياضي مريح مصمم للتمارين والأنشطة اليومية',
          category: 'ست لingerie',
          sizes: ['S', 'M', 'L', 'XL'],
          inStock: true,
          featured: false
        },
        {
          id: '6',
          name: 'باتي لINGERIE دانتيل فاخر',
          price: 4200,
          originalPrice: 4800,
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
          description: 'باتي لingerie من الدانتيل الفاخر، يجمع بين الأناقة والراحة',
          category: 'باتي لingerie',
          sizes: ['S', 'M', 'L', 'XL'],
          inStock: true,
          featured: false
        }
      ]
      
      setProducts(defaultProducts)
      localStorage.setItem('products', JSON.stringify(defaultProducts))
      setLoading(false)
      
    } catch (err) {
      setError('حدث خطأ في تحميل المنتجات')
      setLoading(false)
    }
  }
  
  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    }
    
    const updatedProducts = [...products, newProduct]
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))
  }
  
  const updateProduct = (id: string, updatedProduct: Partial<Product>) => {
    const updatedProducts = products.map(product =>
      product.id === id ? { ...product, ...updatedProduct } : product
    )
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))
  }
  
  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter(product => product.id !== id)
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))
  }
  
  const getProductById = (id: string) => {
    return products.find(product => product.id === id)
  }
  
  const getProductsByCategory = (category: string) => {
    return products.filter(product => product.category === category)
  }
  
  const getFeaturedProducts = () => {
    return products.filter(product => product.featured)
  }
  
  const getCategories = () => {
    const categories = [...new Set(products.map(product => product.category))]
    return categories
  }
  
  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getProductsByCategory,
    getFeaturedProducts,
    getCategories,
    refreshProducts: loadProducts
  }
}