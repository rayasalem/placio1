
import React from 'react';
import { Product } from '../types';
import { ShoppingCart, Eye, Star, TrendingUp } from 'lucide-react';

interface UserDashboardProps {
  products: Product[];
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ products }) => {
  const stats = [
    { label: 'Store Views', value: products.reduce((acc, p) => acc + (p.views || 0), 0), icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Sales Count', value: products.reduce((acc, p) => acc + (p.sales || 0), 0), icon: ShoppingCart, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Inventory', value: products.length, icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Estimated Rev', value: `$${products.reduce((acc, p) => acc + ((p.sales || 0) * p.price), 0)}`, icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-black text-slate-900">Your Store Stats</h2>
        <p className="text-slate-500">Essential metrics for your digital marketplace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-5`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-indigo-600 p-10 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-100">
        <div>
          <h3 className="text-2xl font-black mb-2">Ready to expand?</h3>
          <p className="text-indigo-100 font-medium">Add more products to your catalog to increase visibility.</p>
        </div>
        <div className="bg-white/10 px-8 py-4 rounded-2xl backdrop-blur-md border border-white/20">
          <span className="text-sm font-black uppercase tracking-widest">MVP Active Tier: Free</span>
        </div>
      </div>
    </div>
  );
};
