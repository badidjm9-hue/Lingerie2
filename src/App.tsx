
import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { ProductDetails } from './pages/ProductDetails'
import { OrderForm } from './pages/OrderForm'
import { ThankYou } from './pages/ThankYou'
import { AdminDashboard } from './pages/AdminDashboard'
import { AdminProducts } from './pages/AdminProducts'
import { AdminOrders } from './pages/AdminOrders'
import { AdminSettings } from './pages/AdminSettings'
import { ProtectedRoute } from './components/ProtectedRoute'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          {/* الصفحات العامة */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/order" element={<OrderForm />} />
          <Route path="/thank-you" element={<ThankYou />} />
          
          {/* صفحات الإدارة */}
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/products" element={<ProtectedRoute><AdminProducts /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute><AdminOrders /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App