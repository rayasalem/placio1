
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  Zap, 
  Shield, 
  Globe, 
  ShoppingCart, 
  Star, 
  Store, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Clock,
  Presentation as PresentationIcon,
  Check,
  Crown,
  Coffee,
  Smartphone,
  Watch,
  Gamepad,
  Camera,
  Utensils
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { Product, User } from '../types';

interface LandingPageProps {
  onGetStarted: () => void;
  onViewPresentation: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onViewPresentation }) => {
  const [loading, setLoading] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  // بيانات المنتجات الـ 12 كأمثلة (طعام، أدوات تقنية، أسلوب حياة)
  const exampleProducts = [
    { id: '1', name: 'Organic Arabica Coffee', price: 24, merchant: 'Artisan Roasts', status: 'Approved', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=600' },
    { id: '2', name: 'Minimalist Desk Lamp', price: 89, merchant: 'Nordic Home', status: 'Approved', image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=600' },
    { id: '3', name: 'Premium Matcha Set', price: 45, merchant: 'Zen Pantry', status: 'Approved', image: 'https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&q=80&w=600' },
    { id: '4', name: 'Smart Graphite Watch', price: 299, merchant: 'TechFlow', status: 'Approved', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600' },
    { id: '5', name: 'Artisanal Sourdough', price: 12, merchant: 'Crust & Crumb', status: 'Approved', image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=600' },
    { id: '6', name: 'Wireless Ergonomic Mouse', price: 65, merchant: 'LogiTech Prime', status: 'Approved', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600' },
    { id: '7', name: 'Studio Monitoring Headphones', price: 199, merchant: 'AudioPure', status: 'Approved', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600' },
    { id: '8', name: 'Handcrafted Ceramic Teapot', price: 55, merchant: 'Clay & Fire', status: 'Approved', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600' },
    { id: '9', name: 'Mechanical Gaming Keyboard', price: 149, merchant: 'ClickTech', status: 'Approved', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600' },
    { id: '10', name: 'Pure Mountain Honey', price: 30, merchant: 'BeeKeeper Co.', status: 'Approved', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600' },
    { id: '11', name: 'Compact Digital Camera', price: 549, merchant: 'Visuals Hub', status: 'Approved', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600' },
    { id: '12', name: 'Professional Pasta Maker', price: 120, merchant: 'Pasta Perfect', status: 'Approved', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=600' },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: billingCycle === 'monthly' ? "0" : "0",
      description: "Perfect for exploring the marketplace.",
      features: ["5 Product Listings", "Basic Storefront", "Standard Support", "Community Access"],
      icon: Shield,
      buttonText: "Start Free",
      highlight: false
    },
    {
      name: "Professional",
      price: billingCycle === 'monthly' ? "29" : "290",
      description: "Best for growing digital merchants.",
      features: ["Unlimited Listings", "AI Marketing Tools", "Priority Support", "Advanced Analytics", "Custom Domain"],
      icon: Zap,
      buttonText: "Go Professional",
      highlight: true
    },
    {
      name: "Enterprise",
      price: billingCycle === 'monthly' ? "89" : "890",
      description: "Built for large-scale SaaS operations.",
      features: ["Multi-team Access", "White-label Solution", "API Integration", "Dedicated Manager", "SLA Guarantee"],
      icon: Crown,
      buttonText: "Contact Sales",
      highlight: false
    }
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      {/* 1. Header Section */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-[100] border-b border-slate-100">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <Shield className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">Placio</span>
          </div>

          <div className="hidden md:flex items-center space-x-8 font-bold text-slate-500 text-sm uppercase tracking-widest">
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-indigo-600 transition-colors">Home</button>
            <button onClick={() => scrollToSection('products')} className="hover:text-indigo-600 transition-colors">Products</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-indigo-600 transition-colors">Subscription</button>
            <button onClick={() => scrollToSection('footer')} className="hover:text-indigo-600 transition-colors">Contact</button>
          </div>

          <button 
            onClick={onGetStarted}
            className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-100 hover:-translate-y-0.5"
          >
            Sign In / Signup
          </button>
        </div>
      </nav>

      {/* 2. Banner / Promo Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-900 rounded-[48px] p-8 md:p-20 text-white relative overflow-hidden flex flex-col lg:flex-row items-center gap-12 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-transparent to-purple-600/10 pointer-events-none"></div>
            
            <div className="relative z-10 lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-indigo-500/20 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6 text-indigo-300 border border-white/5">
                <Zap className="w-4 h-4 text-amber-400" /> Next-Gen SaaS Marketplace
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.05] tracking-tight">
                Empower Your <br /><span className="text-indigo-400">Merchant Hub.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 font-medium mb-10 max-w-lg leading-relaxed mx-auto lg:mx-0">
                A professional ecosystem for digital products and authentic stores. Scale your brand using Placio's intelligent administrative controls.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button onClick={onGetStarted} className="px-10 py-5 bg-white text-slate-900 rounded-3xl font-black text-lg hover:shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3">
                  Join Placio Now <ArrowRight className="w-5 h-5" />
                </button>
                <button onClick={onViewPresentation} className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-3xl font-black text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                  <PresentationIcon className="w-5 h-5" /> View Deck
                </button>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
               <div className="absolute -inset-10 bg-indigo-500/10 blur-[100px] rounded-full"></div>
               <img 
                 src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000" 
                 alt="Modern Workstation" 
                 className="relative rounded-[40px] shadow-2xl border border-white/10 transform hover:scale-[1.02] transition-transform duration-700"
               />
            </div>
          </div>
        </div>
      </section>

      {/* 3. عرض المنتجات (Products Grid Expanded) */}
      <section id="products" className="py-24 px-6 bg-[#fbfcfd]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-3">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">Inventory Highlights</h2>
              <p className="text-slate-500 font-medium max-w-md">Discover premium products from verified global merchants.</p>
            </div>
            <button className="text-sm font-black uppercase tracking-widest text-indigo-600 flex items-center gap-2 hover:gap-4 transition-all group">
              Explore All Categories <ArrowRight className="w-4 h-4 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {exampleProducts.map((p) => (
              <div key={p.id} className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 hover:border-indigo-200 hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[4/5] relative overflow-hidden bg-slate-50">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.name} />
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest border border-slate-100 text-green-600 shadow-sm">
                      <CheckCircle className="w-3 h-3" /> {p.status}
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Store className="w-3.5 h-3.5 text-indigo-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{p.merchant}</span>
                  </div>
                  <h3 className="font-black text-slate-900 text-lg leading-tight mb-4 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {p.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-black text-slate-900 tracking-tighter">${p.price}</p>
                    <button onClick={onGetStarted} className="w-11 h-11 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. قسم Subscription */}
      <section id="pricing" className="py-24 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 blur-[120px] rounded-full -z-10 opacity-60"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6">Choose Your Growth Path</h2>
            <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto">Flexible plans for every stage of your digital commerce journey.</p>
            
            {/* Toggle Billing */}
            <div className="flex items-center justify-center gap-4 bg-slate-100 p-1.5 rounded-2xl w-fit mx-auto">
               <button 
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${billingCycle === 'monthly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
               >
                 Monthly
               </button>
               <button 
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${billingCycle === 'yearly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
               >
                 Yearly <span className="text-[9px] bg-green-100 text-green-600 px-1.5 py-0.5 rounded-md ml-1">-20%</span>
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <div 
                key={i} 
                className={`p-10 rounded-[48px] border-2 transition-all duration-500 flex flex-col relative ${
                  plan.highlight 
                  ? 'bg-slate-900 text-white border-indigo-600 shadow-2xl scale-105 z-10' 
                  : 'bg-white text-slate-900 border-slate-100 hover:border-indigo-100'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                    Best Value
                  </div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${plan.highlight ? 'bg-indigo-600' : 'bg-indigo-50 text-indigo-600'}`}>
                  <plan.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-black tracking-tighter">${plan.price}</span>
                  <span className={`text-sm font-bold ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>
                    /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                  </span>
                </div>
                <p className={`text-sm font-medium mb-8 leading-relaxed ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.description}</p>
                
                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3 font-bold text-sm">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-indigo-600/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <button 
                  onClick={onGetStarted}
                  className={`w-full py-5 rounded-3xl font-black transition-all text-xs uppercase tracking-[0.2em] ${
                    plan.highlight 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-600/20' 
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Footer Section */}
      <footer id="footer" className="bg-slate-900 text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-8">
                <Shield className="text-indigo-600 w-8 h-8" />
                <span className="text-3xl font-black tracking-tighter">Placio</span>
              </div>
              <p className="text-slate-400 font-medium leading-relaxed mb-8">
                Empowering the next generation of digital merchants with high-speed SaaS infrastructure and verified marketplaces.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-indigo-600 transition-all">
                    <Icon className="w-5 h-5 text-white" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-indigo-400">Merchant Tools</h4>
              <ul className="space-y-4 font-bold text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Catalog Manager</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Global Logistics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Payment Escrow</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vendor API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-indigo-400">Legal & Support</h4>
              <ul className="space-y-4 font-bold text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vendor Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-indigo-400">Uptime Status</h4>
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                   <span className="text-xs font-black uppercase tracking-widest">Global CDN Active</span>
                </div>
                <p className="text-slate-500 text-xs">Merchant nodes: 142 Running</p>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
              © 2024 Placio Digital Commerce. Verified Infrastructure.
            </p>
            <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <span className="flex items-center gap-1.5"><Globe className="w-3 h-3" /> Global Distribution</span>
              <span className="flex items-center gap-1.5"><Shield className="w-3 h-3" /> SSL Secured</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
