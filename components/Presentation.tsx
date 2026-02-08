
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Monitor, 
  Cpu, 
  Layers, 
  Users, 
  ShieldCheck, 
  ArrowLeft,
  LayoutDashboard,
  Zap,
  Globe
} from 'lucide-react';

interface PresentationProps {
  onBack: () => void;
}

export const Presentation: React.FC<PresentationProps> = ({ onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Placio: مستقبلك في التجارة الرقمية",
      subtitle: "منصة SaaS متكاملة لإدارة المتاجر والتسويق بالذكاء الاصطناعي",
      icon: <ShieldCheck className="w-20 h-20 text-indigo-600" />,
      content: "Placio ليست مجرد متجر، بل هي بيئة عمل ذكية تمكن التجار من بناء هويتهم الرقمية والوصول للعالمية باستخدام أحدث تقنيات Google Gemini.",
      features: ["نظام SaaS متعدد المستأجرين (Multi-tenant)", "هوية بصرية حديثة", "لوحات تحكم ذكية"]
    },
    {
      title: "نظام SaaS & Multi-tenancy",
      subtitle: "عزل كامل للبيانات لكل تاجر",
      icon: <Layers className="w-20 h-20 text-blue-600" />,
      content: "تعتمد المنصة على هيكلية Tenant-Isolation، حيث يحصل كل تاجر على قاعدة بيانات منطقية خاصة به (Tenant ID)، مما يضمن الأمان والخصوصية وسهولة التوسع.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "قوة الذكاء الاصطناعي (Gemini 3)",
      subtitle: "أتمتة المحتوى التسويقي",
      icon: <Cpu className="w-20 h-20 text-purple-600" />,
      content: "دمج مباشر مع Google Gemini 3 Flash لإنشاء أوصاف المنتجات، الشعارات التسويقية، ومنشورات التواصل الاجتماعي بضغطة زر واحدة.",
      features: ["إنشاء أوصاف احترافية", "توليد شعارات بيعية (Slogans)", "تحليل أداء المنتجات"]
    },
    {
      title: "تجربة المستخدم (UI/UX)",
      subtitle: "تصميم عصري، نظيف، ومتجاوب",
      icon: <Monitor className="w-20 h-20 text-emerald-600" />,
      content: "واجهات مبنية باستخدام Tailwind CSS و React 19 لضمان سرعة فائقة وتجربة مستخدم سلسة على كافة الأجهزة.",
      features: ["وضع Glassmorphism", "أنيميشن ناعم (Framer Motion style)", "توافق كامل مع الموبايل"]
    },
    {
      title: "لوحة التحكم والرقابة (Admin Panel)",
      subtitle: "سيطرة كاملة للمسؤولين",
      icon: <LayoutDashboard className="w-20 h-20 text-amber-600" />,
      content: "نظام رقابة صارم يسمح للإدارة بمراجعة المنتجات، حظر المستخدمين المخالفين، ومراقبة إحصائيات المنصة بشكل حي.",
      features: ["مراجعة المنتجات (Approval Flow)", "إدارة التجار", "سجل العمليات (Audit Logs)"]
    }
  ];

  const next = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const current = slides[currentSlide];

  return (
    <div className="fixed inset-0 bg-slate-900 z-[200] flex flex-col items-center justify-center p-6 md:p-12 font-sans overflow-hidden">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-center text-white/50">
        <button onClick={onBack} className="flex items-center gap-2 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">
          <ArrowLeft className="w-4 h-4" /> Back to App
        </button>
        <div className="text-xs font-black uppercase tracking-[0.3em]">
          Placio Deck 2024 • Slide {currentSlide + 1} / {slides.length}
        </div>
      </div>

      {/* Slide Container */}
      <div className="max-w-6xl w-full bg-white rounded-[48px] shadow-2xl overflow-hidden min-h-[70vh] flex flex-col md:flex-row animate-in fade-in zoom-in duration-500">
        {/* Left Side: Visual/Icon */}
        <div className="w-full md:w-1/2 bg-slate-50 flex flex-col items-center justify-center p-12 border-r border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/5 to-transparent"></div>
          {current.image ? (
            <img src={current.image} className="rounded-3xl shadow-2xl relative z-10 transform -rotate-2 hover:rotate-0 transition-transform duration-700" alt="Slide Image" />
          ) : (
            <div className="relative z-10 flex flex-col items-center">
              <div className="p-10 bg-white rounded-[40px] shadow-xl mb-8 transform hover:scale-110 transition-transform duration-500">
                {current.icon}
              </div>
              <div className="flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === currentSlide ? 'bg-indigo-600 w-8' : 'bg-slate-200'} transition-all duration-500`}></div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center bg-white text-slate-900">
          <div className="space-y-6">
            <h4 className="text-indigo-600 font-black uppercase tracking-[0.2em] text-sm flex items-center gap-3">
              <Zap className="w-4 h-4 fill-indigo-600" />
              {current.subtitle}
            </h4>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight text-slate-900">
              {current.title}
            </h2>
            <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
              {current.content}
            </p>
            
            {current.features && (
              <div className="space-y-3 pt-6">
                {current.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold text-slate-700">
                    <div className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-3 h-3" />
                    </div>
                    {f}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-16 flex items-center gap-4">
             <button onClick={prev} className="w-14 h-14 rounded-2xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
               <ChevronLeft className="w-6 h-6" />
             </button>
             <button onClick={next} className="flex-1 h-14 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2">
               Next Slide <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        </div>
      </div>

      {/* Floating Instructions */}
      <p className="mt-10 text-white/30 font-bold uppercase tracking-[0.4em] text-[10px]">
        Use navigation buttons to explore the Placio architecture
      </p>
    </div>
  );
};
