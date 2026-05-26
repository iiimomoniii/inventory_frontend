import { LangProvider } from './context/LangContext';
import { logoutService } from './services/auth';
import useAuthStore from './store/authStore';
import { isAdmin } from './auth/auth';
import Sidebar        from './components/Sidebar';
import LoginPage      from './pages/LoginPage';
import ProductsPage   from './pages/ProductsPage';
import CategoriesPage from './pages/CategoriesPage';
import UsersPage      from './pages/UsersPage';
import { useState } from 'react';

function Layout() {
  const { refreshToken, clearAuth } = useAuthStore();
  const [page, setPage] = useState('products');

  const handleLogout = async () => {
    if (refreshToken) await logoutService(refreshToken).catch(() => {});
    clearAuth();
  };

  const safePage = page === 'users' && !isAdmin() ? 'products' : page;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar page={safePage} setPage={setPage} onLogout={handleLogout} />
      <div className="main">
        {safePage === 'products'   && <ProductsPage />}
        {safePage === 'categories' && <CategoriesPage />}
        {safePage === 'users'      && <UsersPage />}
      </div>
    </div>
  );
}

export default function App() {
  const { accessToken } = useAuthStore();
   console.log('accessToken:', accessToken) // ← เพิ่ม

  return (
    <LangProvider>
      {accessToken
        ? <Layout />
        : <LoginPage onLogin={() => {}} />
      }
    </LangProvider>
  );
}
