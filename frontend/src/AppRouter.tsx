import { Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import LoginPage from './pages/LoginPage';
import { AuthProvider, useAuth } from './admin/context/AuthContext';
import DashboardLayout from './admin/components/DashboardLayout';
import Dashboard from './admin/pages/Dashboard';
import Products from './admin/pages/Products';
import ProductForm from './admin/pages/ProductForm';
import Orders from './admin/pages/Orders';
import Inventory from './admin/pages/Inventory';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { admin, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen text-[#2C1810]/40 text-sm tracking-widest uppercase">Loading…</div>;
  return admin ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function AppRouter() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public store */}
        <Route path="/*" element={<App />} />

        {/* Login — for everyone, admins get redirected to dashboard */}
        <Route path="/login" element={<LoginPage />} />

        {/* Admin dashboard — protected */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/add" element={<ProductForm />} />
          <Route path="products/edit/:id" element={<ProductForm />} />
          <Route path="orders" element={<Orders />} />
          <Route path="inventory" element={<Inventory />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
