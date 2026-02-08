
import React from 'react';
import { UserRole } from '../types';
import { LayoutDashboard, ShoppingBag, Users, LogOut, Package, Megaphone, Store, User as UserIcon, Eye, Settings, ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  userRole: UserRole;
  currentTab: string;
  setTab: (tab: string) => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, userRole, currentTab, setTab, onLogout }) => {
  const adminLinks = [
    { id: 'dashboard', label: 'Admin Home', icon: LayoutDashboard },
    { id: 'manage-users', label: 'Tenants Management', icon: Users },
    { id: 'manage-products', label: 'Global Products', icon: Package },
    { id: 'settings', label: 'Platform Settings', icon: Settings },
  ];

  const userLinks = [
    { id: 'dashboard', label: 'My Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Product Manager', icon: ShoppingBag },
    { id: 'profile', label: 'Profile Settings', icon: UserIcon },
    { id: 'public-view', label: 'View Public Store', icon: Eye },
  ];

  const links = userRole === UserRole.ADMIN ? adminLinks : userLinks;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-72 bg-white border-r border-slate-200 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-8">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-100 flex items-center justify-center">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Placio</h1>
          </div>

          <nav className="space-y-1">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => setTab(link.id)}
                className={`w-full flex items-center px-4 py-3.5 text-sm font-bold rounded-2xl transition-all ${
                  currentTab === link.id
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <link.icon className={`w-5 h-5 mr-3 ${currentTab === link.id ? 'text-white' : 'text-slate-400'}`} />
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center px-4 py-3.5 text-sm font-bold text-red-500 rounded-2xl hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-10">
          <div className="flex items-center space-x-2">
             <span className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
               SaaS Mode: {userRole}
             </span>
          </div>
          <div className="flex items-center space-x-4">
             <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-600">
               {userRole === UserRole.ADMIN ? 'A' : 'U'}
             </div>
          </div>
        </header>

        <div className="flex-1 p-10 bg-[#fbfcfd]">
          <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
