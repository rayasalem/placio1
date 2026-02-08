
import React, { useState } from 'react';
import { UserRole } from '../types';
import { LogIn, UserPlus, ArrowLeft, ArrowRight, ShieldCheck, Zap, Loader2, Smartphone, Shirt, UtensilsCrossed } from 'lucide-react';
import { apiService } from '../services/apiService';

interface AuthProps {
  onLoginSuccess: (user: any) => void;
  onBack: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onLoginSuccess, onBack }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e?: React.FormEvent, manualData?: any) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = manualData || { email: formData.email, password: formData.password };

    try {
      let response;
      if (mode === 'login' || manualData) {
        response = await apiService.login(payload);
      } else {
        response = await apiService.register({ ...formData, role: UserRole.USER });
      }
      onLoginSuccess(response.user);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (email: string, pass: string) => {
    setFormData({ ...formData, email, password: pass });
    handleSubmit(undefined, { email, password: pass });
  };

  const demoAccounts = [
    { name: 'Admin Control', email: 'admin@placio.com', pass: 'Admin@123', icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Omar (Tech)', email: 'omar@gadgetry.com', pass: 'pass123', icon: Smartphone, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Sara (Fashion)', email: 'sara@velvet.com', pass: 'pass123', icon: Shirt, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Nour (Suspended)', email: 'nour@artisan.com', pass: 'pass123', icon: UtensilsCrossed, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 relative">
      <button onClick={onBack} className="absolute top-10 left-10 flex items-center text-slate-500 font-bold hover:text-indigo-600 transition-colors">
        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
      </button>

      <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-indigo-600 p-12 text-center text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Zap className="w-24 h-24" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter mb-2">Placio</h1>
          <p className="text-indigo-100 font-medium">
            {mode === 'login' ? 'Welcome back to the future' : 'Start your SaaS journey today'}
          </p>
        </div>

        <div className="p-10">
          <div className="flex p-1.5 bg-slate-100 rounded-2xl mb-8">
            <button 
              onClick={() => setMode('login')}
              className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${mode === 'login' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setMode('register')}
              className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${mode === 'register' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400'}`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl text-center">{error}</div>}
            
            {mode === 'register' && (
              <input 
                required
                type="text" 
                placeholder="Full Name" 
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500 transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            )}
            <input 
              required
              type="email" 
              placeholder="Email Address" 
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500 transition-all"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
            <input 
              required
              type="password" 
              placeholder="Password" 
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 ring-indigo-500 transition-all"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transform hover:-translate-y-1 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center group disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {mode === 'login' && (
            <>
              <div className="relative my-10">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest"><span className="bg-white px-4 text-slate-300">Quick Demo Access</span></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {demoAccounts.map((acc) => (
                  <button 
                    key={acc.email}
                    type="button"
                    onClick={() => quickLogin(acc.email, acc.pass)}
                    className={`p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-2 hover:shadow-md transition-all group ${acc.bg}`}
                  >
                    <acc.icon className={`w-6 h-6 ${acc.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-tight">{acc.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
