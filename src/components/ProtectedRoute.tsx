import React, { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  
  useEffect(() => {
    // محاكاة فحص التوثيق
    // في التطبيق الحقيقي، سيتم فحص JWT token أو session
    const checkAuth = () => {
      const adminToken = localStorage.getItem('admin_token')
      setIsAuthenticated(!!adminToken)
      setIsLoading(false)
    }
    
    checkAuth()
  }, [])
  
  if (isLoading) {
    return (
      <div className="container">
        <div className="section">
          <div className="text-center">
            <div className="loading"></div>
            <p className="mt-sm">جاري التحقق من الهوية...</p>
          </div>
        </div>
      </div>
    )
  }
  
  if (!isAuthenticated) {
    // في التطبيق الحقيقي، سنعرض صفحة تسجيل الدخول
    // هنا سنقوم بتمرير المستخدم للصفحة الرئيسية مؤقتاً
    return <Navigate to="/" replace />
  }
  
  return <>{children}</>
}