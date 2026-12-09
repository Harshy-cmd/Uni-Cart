import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/shared/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { AdminLayout } from './layouts/AdminLayout';
import { PublicLayout } from './layouts/PublicLayout';
import { StudentLayout } from './layouts/StudentLayout';
import { AdminLoginPage } from './pages/auth/AdminLoginPage';
import { StudentLoginPage } from './pages/auth/StudentLoginPage';
import { StudentRegisterPage } from './pages/auth/StudentRegisterPage';
import { ForbiddenPage } from './pages/public/ForbiddenPage';
import { LandingPage } from './pages/public/LandingPage';
import { NotFoundPage } from './pages/public/NotFoundPage';
import { PlaceholderPage } from './pages/public/PlaceholderPage';
import { ProductDetailsPage } from './pages/student/ProductDetailsPage';
import { ProductListingPage } from './pages/student/ProductListingPage';
import { StudentHomePage } from './pages/student/StudentHomePage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<StudentLoginPage />} />
            <Route path="/register" element={<StudentRegisterPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/403" element={<ForbiddenPage />} />
            <Route path="/404" element={<NotFoundPage />} />
          </Route>

          {/* Protected Student Routes */}
          <Route element={<ProtectedRoute allowedRoles={['student', 'admin']} redirectTo="/login" />}>
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<StudentHomePage />} />
              <Route path="products" element={<ProductListingPage />} />
              <Route path="products/:id" element={<ProductDetailsPage />} />
              <Route path="cart" element={<PlaceholderPage title="Shopping Cart" subtitle="Phase 5" backTo="/student" />} />
              <Route path="checkout" element={<PlaceholderPage title="Counter Pickup Checkout" subtitle="Phase 5" backTo="/student" />} />
              <Route path="orders" element={<PlaceholderPage title="My Orders" subtitle="Phase 6" backTo="/student" />} />
              <Route path="orders/:id" element={<PlaceholderPage title="Order Tracking" subtitle="Phase 6" backTo="/student/orders" />} />
              <Route path="notifications" element={<PlaceholderPage title="Notifications" subtitle="Phase 7" backTo="/student" />} />
              <Route path="profile" element={<PlaceholderPage title="Student Profile" subtitle="Phase 8" backTo="/student" />} />
            </Route>
          </Route>

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} redirectTo="/admin/login" />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<PlaceholderPage title="Warehouse Dashboard" subtitle="Phase 8" backTo="/admin" />} />
              <Route path="products" element={<PlaceholderPage title="Product Management" subtitle="Phase 4" backTo="/admin" />} />
              <Route path="categories" element={<PlaceholderPage title="Category Management" subtitle="Phase 4" backTo="/admin" />} />
              <Route path="inventory" element={<PlaceholderPage title="Inventory Management" subtitle="Phase 4" backTo="/admin" />} />
              <Route path="orders" element={<PlaceholderPage title="Order Management" subtitle="Phase 6" backTo="/admin" />} />
              <Route path="collection" element={<PlaceholderPage title="Collection Management" subtitle="Phase 7" backTo="/admin" />} />
              <Route path="users" element={<PlaceholderPage title="User Management" subtitle="Phase 8" backTo="/admin" />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
