import { useNavigate } from "react-router";
import { ShieldCheck, FileText, Lock, Globe, MessageSquare, ChevronRight, Info, Eye } from "lucide-react";
import { motion } from "motion/react";

const policies = [
  { id: 1, title: "隐私权政策 (Privacy Policy)", updated: "2026.01.10", icon: Lock, color: "text-blue-600", bg: "bg-blue-50" },
  { id: 2, title: "用户服务协议 (Terms of Service)", updated: "2026.01.10", icon: FileText, color: "text-emerald-600", bg: "bg-emerald-50" },
  { id: 3, title: "医疗数据授权书", updated: "2025.12.01", icon: ShieldCheck, color: "text-purple-600", bg: "bg-purple-50" },
  { id: 4, title: "紧急呼救免责声明", updated: "2025.11.15", icon: Info, color: "text-amber-600", bg: "bg-amber-50" },
  { id: 5, title: "数据跨境传输协议", updated: "2025.10.20", icon: Globe, color: "text-slate-600", bg: "bg-slate-50" },
];

export function PrivacyTerms() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">隐私协议与条款</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Banner */}
        <div className="bg-slate-900 rounded-[32px] p-8 text-white space-y-4 shadow-xl shadow-slate-200">
           <ShieldCheck className="w-12 h-12 text-emerald-500 opacity-80" />
           <div className="space-y-1">
              <h4 className="text-lg font-black tracking-tight leading-none">安全透明的数据保护</h4>
              <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-relaxed mt-2">
                我们承诺所有医疗数据均符合国家等保三级保护标准。
              </p>
           </div>
        </div>

        {/* Policy List */}
        <section className="space-y-4">
          <h3 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">法律文档</h3>
          <div className="flex flex-col gap-4">
            {policies.map((policy, idx) => {
                const Icon = policy.icon;
                return (
                  <motion.div 
                    key={policy.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 hover:shadow-xl transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-2xl ${policy.bg} ${policy.color} flex items-center justify-center shrink-0 shadow-lg`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-black text-slate-900 leading-none group-hover:text-blue-600 transition-colors">{policy.title}</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">最后修订: {policy.updated}</p>
                        </div>
                    </div>
                    <button className="p-3 bg-slate-50 text-slate-300 rounded-xl hover:bg-blue-600 hover:text-white transition-all active:scale-95"><Eye className="w-5 h-5" /></button>
                  </motion.div>
                );
              })}
          </div>
        </section>

        <section className="bg-blue-50 border border-blue-100 rounded-[32px] p-6 space-y-4">
           <div className="flex items-center gap-2 text-blue-700">
              <MessageSquare className="w-5 h-5" />
              <h4 className="text-sm font-black uppercase tracking-wider">合规建议</h4>
           </div>
           <p className="text-[10px] font-bold text-blue-900/70 leading-relaxed">
              如果您对我们的数据处理方式有任何疑问，可以点击下方按钮 directly 联系我们的隐私保护官 (DPO)。
           </p>
           <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black text-xs uppercase tracking-widest border border-blue-100 active:scale-95 transition-transform">
              在线反馈
           </button>
        </section>
      </main>
    </div>
  );
}
