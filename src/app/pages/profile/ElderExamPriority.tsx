import { useNavigate } from "react-router";
import { ArrowLeft, ShieldCheck, HeartPulse, MapPin, Phone, MessageSquare, ChevronRight, Activity, Clock, User, ShieldAlert, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function ElderExamPriority() {
  const navigate = useNavigate();

  const benefits = [
    { icon: Clock, title: "优先排队", desc: "60岁以上居民专属体检日，平均等候时间缩短 60%" },
    { icon: MapPin, title: "专车接送", desc: "行动不便的老人可提前 24 小时申请轮椅无障碍专车接送" },
    { icon: HeartPulse, title: "深度筛查", desc: "除常规体检外，增加心脑血管及肿瘤标记物免费筛查" },
    { icon: MessageSquare, title: "1对1导医", desc: "全程专业护理人员陪同引导，协助填写表格与操作机器" },
  ];

  const handleApply = () => {
    toast.success("申请已提交！", {
      description: "您的社区医生将在 1 个工作日内联系您确认体检时间与专车安排。",
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">老年体检优先通道</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Banner */}
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-emerald-600 to-emerald-500 p-8 text-white shadow-xl shadow-emerald-100">
          <div className="relative z-10 space-y-3">
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">专为社区 60+ 居民设计</span>
             </div>
             <h2 className="text-2xl font-black tracking-tight leading-none">暖心关怀 · 优先体检</h2>
             <p className="text-xs font-bold opacity-70 leading-relaxed max-w-[220px]">每年一次的免费深度体检，不仅是责任，更是我们对您健康的守护。</p>
          </div>
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-2xl rotate-12"></div>
        </div>

        {/* Status Check */}
        <section className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center justify-between gap-4">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-50">
                 <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                 <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">您的资格状态</h3>
                 <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">已核实：符合优先条件</p>
              </div>
           </div>
           <CheckCircle2 className="w-6 h-6 text-emerald-500" />
        </section>

        {/* Benefits Grid */}
        <section className="space-y-4">
           <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] px-1">优先权益概览</h3>
           <div className="grid grid-cols-1 gap-4">
            {benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm flex items-start gap-5 hover:border-emerald-200 hover:shadow-xl transition-all"
                  >
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-sm font-black text-slate-900 leading-none">{benefit.title}</h4>
                        <p className="text-xs font-bold text-slate-400 leading-relaxed">{benefit.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
           </div>
        </section>

        {/* Call to Action */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-lg z-30">
           <button 
             onClick={handleApply}
             className="w-full bg-emerald-600 text-white p-5 rounded-[28px] shadow-2xl shadow-emerald-200 flex items-center justify-between group active:scale-[0.98] transition-all"
           >
              <div className="flex items-center gap-4 text-left">
                 <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white">
                    <Activity className="w-6 h-6" />
                 </div>
                 <div>
                    <h5 className="text-sm font-black">立即申请优先预约</h5>
                    <p className="text-[10px] font-bold text-emerald-100 opacity-80">2026年免费名额充裕</p>
                 </div>
              </div>
              <ChevronRight className="w-6 h-6 text-emerald-200 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>

        <section className="bg-orange-50 border border-orange-100 rounded-[32px] p-6 space-y-3">
           <div className="flex items-center gap-2 text-orange-700">
              <ShieldAlert className="w-5 h-5" />
              <h4 className="text-sm font-black uppercase tracking-wider">温馨提示</h4>
           </div>
           <p className="text-[10px] font-bold text-orange-900/70 leading-relaxed">
              体检前一天请保持饮食清淡，晚上 10 点后禁食禁水。患有慢性病的居民请务必随身携带日常服用药物。
           </p>
        </section>
      </main>
    </div>
  );
}
