import { useNavigate } from "react-router";
import { ArrowLeft, Stethoscope, MapPin, Clock, Phone, MessageSquare, ChevronRight, Activity, Plus, ShieldCheck, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { toast } from "sonner";

const services = [
  { id: 1, title: "术后康复护理", price: "120/次", icon: Heart, color: "text-rose-500", bg: "bg-rose-50", desc: "伤口换药、拆线、造口护理等专业操作" },
  { id: 2, title: "慢病上门随访", price: "80/次", icon: Activity, color: "text-blue-500", bg: "bg-blue-50", desc: "血压血糖监测、用药指导与健康评估" },
  { id: 3, title: "居家助浴助行", price: "150/次", icon: MapPin, color: "text-emerald-500", bg: "bg-emerald-50", desc: "协助老年人洗澡、理发及简单的日常锻炼" },
  { id: 4, title: "安宁疗护支持", price: "200/次", icon: ShieldCheck, color: "text-purple-500", bg: "bg-purple-50", desc: "提供疼痛管理、心理疏导与生命关怀" },
];

export function HomeMedical() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState<any>(null);

  const handleBooking = (service: any) => {
    setSelectedService(service);
    toast.success(`正在为您预约：${service.title}`, {
      description: "我们的护理专员将在 15 分钟内给您回电确认上门时间。",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">上门医疗服务</h1>
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Banner */}
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-indigo-600 to-indigo-500 p-8 text-white shadow-xl shadow-indigo-100">
          <div className="relative z-10 space-y-3">
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">当前开放中</span>
             </div>
             <h2 className="text-2xl font-black tracking-tight leading-none">专业医疗到家</h2>
             <p className="text-xs font-bold opacity-70 leading-relaxed max-w-[200px]">解决长辈出行不便，让三甲品质医疗服务走进千家万户。</p>
             <div className="flex gap-4 pt-4">
                <button className="px-6 py-3 bg-white text-indigo-600 rounded-2xl text-xs font-black shadow-lg shadow-indigo-900/20 active:scale-95 transition-transform">立即预约</button>
                <button className="p-3 bg-white/20 backdrop-blur-md text-white rounded-2xl hover:bg-white/30 transition-all"><Phone className="w-5 h-5" /></button>
             </div>
          </div>
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-2xl rotate-12"></div>
        </div>

        {/* Service List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">可选项目</h3>
            <span className="text-[10px] font-black text-slate-400">共 4 项</span>
          </div>

          <div className="flex flex-col gap-4">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-xl transition-all group flex flex-col gap-4"
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 ${service.bg} ${service.color} rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-${service.color.split('-')[1]}-100`}>
                        <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{service.title}</h4>
                          <span className="text-sm font-black text-indigo-600">{service.price}</span>
                        </div>
                        <p className="text-xs font-bold text-slate-400 leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button 
                      onClick={() => handleBooking(service)}
                      className="flex-1 py-4 bg-slate-50 text-slate-600 rounded-2xl text-xs font-black hover:bg-indigo-600 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        <Clock className="w-4 h-4" /> 预约上门
                    </button>
                    <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-emerald-50 hover:text-emerald-600 transition-all active:scale-95">
                        <MessageSquare className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Floating Call Button */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-lg z-30">
           <button className="w-full bg-slate-900 text-white p-5 rounded-[28px] shadow-2xl shadow-slate-200 flex items-center justify-between group active:scale-[0.98] transition-all">
              <div className="flex items-center gap-4 text-left">
                 <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white">
                    <Phone className="w-6 h-6 animate-pulse" />
                 </div>
                 <div>
                    <h5 className="text-sm font-black">24小时咨询热线</h5>
                    <p className="text-[10px] font-bold text-slate-400">400-123-4567</p>
                 </div>
              </div>
              <ChevronRight className="w-6 h-6 text-slate-600 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </main>
    </div>
  );
}
