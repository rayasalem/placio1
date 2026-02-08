
import React, { useState, useEffect } from 'react';
import { User, Product, AdminLog } from '../types';
import { Users, ShoppingBag, Activity, ShieldAlert, Clock, History } from 'lucide-react';
import { apiService } from '../services/apiService';

interface AdminDashboardProps {
  users: User[];
  products: Product[];
}

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center">
    <div className={`p-4 rounded-2xl ${color} mr-5`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <p className="text-3xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ users, products }) => {
  const [logs, setLogs] = useState<AdminLog[]>([]);
  
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await apiService.get('/admin/logs');
        setLogs(data);
      } catch (err) {
        console.error("Failed to fetch logs");
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-black text-slate-900">Platform Overview</h2>
        <p className="text-slate-500">MVP Governance and System Status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Merchants" value={users.length} icon={Users} color="bg-indigo-600" />
        <StatCard title="Active Products" value={products.length} icon={ShoppingBag} color="bg-emerald-500" />
        <StatCard title="System Status" value="Online" icon={Activity} color="bg-blue-500" />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
        <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
          <History className="w-5 h-5 text-indigo-600" />
          Recent Administrative Actions
        </h3>
        <div className="space-y-4">
          {logs.slice(0, 5).map((log) => (
            <div key={log.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${log.action.includes('SUSPENDED') ? 'bg-red-500' : 'bg-green-500'}`} />
                <div>
                  <p className="text-sm font-bold text-slate-700">{log.action}</p>
                  <p className="text-xs text-slate-400">Target ID: {log.targetId}</p>
                </div>
              </div>
              <div className="text-right text-[10px] font-bold text-slate-400 uppercase">
                {new Date(log.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
          {logs.length === 0 && <p className="text-center text-slate-400 py-10 font-bold">No history available yet.</p>}
        </div>
      </div>
    </div>
  );
};
