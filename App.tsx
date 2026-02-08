
import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { Layout } from './components/Layout';
import { AdminDashboard } from './components/AdminDashboard';
import { UserDashboard } from './components/UserDashboard';
import { UserProducts } from './components/UserProducts';
import { Auth } from './components/Auth';
import { Profile } from './components/Profile';
import { PublicStore } from './components/PublicStore';
import { LandingPage } from './components/LandingPage';
import { Presentation } from './components/Presentation';
import { AdminUsers } from './components/AdminUsers';
import { AdminProducts } from './components/AdminProducts';
import { Wifi, WifiOff, Loader2 } from 'lucide-react';
import { apiService } from './services/apiService';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'auth' | 'app' | 'presentation'>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isBackendOnline] = useState(true);
  const [isInitializing, setIsInitializing] = useState(true);
  
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchGlobalData = async () => {
      if (view === 'app' && currentUser) {
        try {
          if (currentUser.role === UserRole.ADMIN) {
            const [allUsers, allProducts] = await Promise.all([
              apiService.get('/admin/users'),
              apiService.get('/products')
            ]);
            setUsers(allUsers);
            setProducts(allProducts);
          } else {
            const myProducts = await apiService.get('/products');
            setProducts(myProducts);
          }
        } catch (err) {
          console.error("Data fetch failed");
        }
      }
    };
    fetchGlobalData();
  }, [view, currentUser]);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setView('app');
    setCurrentTab('dashboard');
  };

  const logout = () => {
    apiService.logout();
    setView('landing');
    setCurrentUser(null);
  };

  const renderContent = () => {
    if (!currentUser) return null;

    if (currentUser.role === UserRole.ADMIN) {
      switch (currentTab) {
        case 'dashboard': return <AdminDashboard users={users} products={products} />;
        case 'manage-users': return <AdminUsers users={users} setUsers={setUsers} />;
        case 'manage-products': return <AdminProducts products={products} setProducts={setProducts} users={users} />;
        default: return <AdminDashboard users={users} products={products} />;
      }
    } else {
      const myProducts = products.filter(p => p.userId === currentUser.id);
      switch (currentTab) {
        case 'dashboard': return <UserDashboard products={myProducts} />;
        case 'products': return (
          <UserProducts 
            products={myProducts}
            onAddProduct={async (prod) => {
              const newProd = await apiService.post('/products', prod);
              setProducts(prev => [newProd, ...prev]);
            }}
            onUpdateProduct={async (prod) => {
              const updated = await apiService.put(`/products/${prod.id}`, prod);
              setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
            }}
            onDeleteProduct={async (id) => {
              await apiService.delete(`/products/${id}`);
              setProducts(prev => prev.filter(p => p.id !== id));
            }}
          />
        );
        case 'profile': return <Profile user={currentUser} />;
        case 'public-view': return <PublicStore merchant={currentUser} products={myProducts} />;
        default: return <UserDashboard products={myProducts} />;
      }
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsInitializing(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-100 blur-3xl rounded-full opacity-50 scale-150"></div>
          <Loader2 className="w-16 h-16 text-indigo-600 animate-spin relative z-10" />
        </div>
        <p className="mt-8 text-slate-400 font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">Initializing Placio SaaS v1.0</p>
      </div>
    );
  }

  if (view === 'landing') return (
    <LandingPage 
      onGetStarted={() => setView('auth')} 
      onViewPresentation={() => setView('presentation')}
    />
  );
  if (view === 'presentation') return <Presentation onBack={() => setView('landing')} />;
  if (view === 'auth') return <Auth onLoginSuccess={handleLoginSuccess} onBack={() => setView('landing')} />;

  return (
    <div className="relative selection:bg-indigo-100 selection:text-indigo-700">
      <div className={`fixed top-6 right-10 z-[100] flex items-center gap-2 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl border backdrop-blur-md ${isBackendOnline ? 'bg-green-50/80 border-green-100 text-green-600' : 'bg-red-50/80 border-red-100 text-red-600'}`}>
        <div className={`w-2 h-2 rounded-full ${isBackendOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
        {isBackendOnline ? 'Placio Core Online' : 'Core Offline'}
      </div>
      <Layout 
        userRole={currentUser?.role || UserRole.USER} 
        currentTab={currentTab} 
        setTab={setCurrentTab} 
        onLogout={logout}
      >
        {renderContent()}
      </Layout>
    </div>
  );
};

export default App;
