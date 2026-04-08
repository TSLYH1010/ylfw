import { useNavigate } from "react-router";
import { History, Search, Filter, ChevronRight, Clock, ShieldCheck, Activity, Smartphone, LogOut, User, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const logs = [
  { id: 1, date: "2026.04.01", time: "10:15:32", action: "修改系统设置", detail: "开启大字体模式、语音播报服务", icon: Smartphone, color: "text-blue-600", bg: "bg-blue-50" },
  { id: 2, date: "2026.04.01", time: "09:45:10", action: "登录成功", detail: "通过手机号 138 **** 8888 登录", icon: User, color: "text-emerald-600", bg: "bg-emerald-50" },
  { id: 3, date: "2026.03.30", time: "15:20:00", action: "导出报告", detail: "下载了 2026.03.30 的体检报告", icon: ShieldCheck, color: "text-amber-600", bg: "bg-amber-50" },
  { id: 4, date: "2026.03.25", time: "11:30:15", action: "SOS 紧急呼叫", detail: "触发一键求助，已通知联系人 王小明", icon: Activity, color: "text-rose-600", bg: "bg-rose-50" },
  { id: 5, date: "2026.03.25", time: "10:50:22", action: "数据同步", detail: "同步了健康档案与既往病史", icon: History, color: "text-slate-600", bg: "bg-slate-50" },
  { id: 6, date: "2026.03.20", time: "08:15:44", action: "修改个人资料", detail: "更新了常住地址信息", icon: User, color: "text-blue-600", bg: "bg-blue-50" },
];

export function OperationLogs() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("全部");

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">历史报告与操作记录</h1>
          </div>
          <button className="p-2 bg-slate-100 rounded-xl text-slate-600"><Search className="w-5 h-5" /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {["全部", "安全与登录", "系统设置", "紧急记录", "数据同步"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-100 rounded-full"></div>

          <div className="flex flex-col gap-8">
            <AnimatePresence mode="popLayout">
              {logs.map((log, idx) => {
                const Icon = log.icon;
                return (
                  <motion.div 
                    key={log.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-6 relative z-10"
                  >
                    <div className={`w-12 h-12 rounded-2xl ${log.bg} ${log.color} flex items-center justify-center shrink-0 shadow-lg`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 bg-white rounded-[28px] p-6 border border-slate-100 shadow-sm group hover:border-emerald-200 hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{log.date} · {log.time}</span>
                          <div className="flex items-center gap-1 text-[8px] font-black text-emerald-500 uppercase tracking-widest">
                             <CheckCircle2 className="w-3 h-3" /> 操作完成
                          </div>
                        </div>
                        <h4 className="text-sm font-black text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">{log.action}</h4>
                        <p className="text-xs font-bold text-slate-500 mt-2 leading-relaxed">{log.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <section className="bg-emerald-50 border border-emerald-100 rounded-[32px] p-6 space-y-3">
           <div className="flex items-center gap-2 text-emerald-700">
              <ShieldCheck className="w-5 h-5" />
              <h4 className="text-sm font-black uppercase tracking-wider">数据保留策略</h4>
           </div>
           <p className="text-[10px] font-bold text-emerald-900/70 leading-relaxed">
              您的操作日志将保留最近 365 天。医疗相关的核心指令将根据国家法规进行长久存档。
           </p>
        </section>
      </main>
    </div>
  );
}
