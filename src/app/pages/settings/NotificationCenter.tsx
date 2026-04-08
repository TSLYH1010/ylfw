import { useNavigate } from "react-router";
import { Bell, BellOff, Search, Filter, ChevronRight, Clock, Info, ShieldAlert, HeartPulse, Stethoscope, AlertTriangle, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const notifications = [
  { id: 1, type: "紧急通知", title: "急救中心确认位置", content: "您刚刚触发了 SOS，我们的急救小组已经出发，预计 5 分钟后到达。", time: "10分钟前", icon: ShieldAlert, color: "text-rose-600", bg: "bg-rose-50", unread: true },
  { id: 2, type: "医疗服务", title: "年度体检预约成功", content: "您预约的中心社区卫生站体检日期为：2026年4月5日上午9:00。请空腹前往。", time: "2小时前", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50", unread: true },
  { id: 3, type: "健康监测", title: "心率异常预警", content: "监测到您在过去的15分钟内心率超过 120bpm，请保持冷静并坐下休息。", time: "昨天", icon: HeartPulse, color: "text-amber-600", bg: "bg-amber-50", unread: false },
  { id: 4, type: "结果告知", title: "实验室化验单已送达", content: "您的年度体检化验单已上传至系统，点击查看详细分析报告。", time: "前天", icon: Stethoscope, color: "text-emerald-600", bg: "bg-emerald-50", unread: false },
  { id: 5, type: "系统公告", title: "系统停机维护通知", content: "为优化服务器性能，系统将于本周日凌晨 2:00-4:00 停机维护。", time: "3天前", icon: Info, color: "text-slate-600", bg: "bg-slate-50", unread: false },
];

export function NotificationCenter() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("全部");

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">消息通知中心</h1>
          </div>
          <button className="p-2 bg-slate-100 rounded-xl text-slate-600"><Search className="w-5 h-5" /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {["全部", "未读", "紧急通知", "结果告知", "系统公告"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? "bg-amber-600 text-white shadow-lg shadow-amber-100" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {notifications.map((notif, idx) => {
              const Icon = notif.icon;
              return (
                <motion.div 
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`bg-white rounded-[32px] p-6 border ${notif.unread ? 'border-amber-200 shadow-md ring-2 ring-amber-50' : 'border-slate-100 shadow-sm'} group hover:border-amber-300 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden`}
                >
                  <div className="flex items-start gap-5 relative z-10">
                    <div className={`w-12 h-12 rounded-2xl ${notif.bg} ${notif.color} flex items-center justify-center shrink-0 shadow-lg`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-wider ${notif.unread ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                            {notif.type}
                          </span>
                          <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                             <Clock className="w-3.5 h-3.5" /> {notif.time}
                          </span>
                        </div>
                        <h4 className="text-sm font-black text-slate-900 leading-snug group-hover:text-amber-600 transition-colors">{notif.title}</h4>
                        <p className="text-xs font-bold text-slate-500 leading-relaxed mt-2 line-clamp-2">{notif.content}</p>
                    </div>
                  </div>
                  {notif.unread && (
                    <div className="absolute top-4 right-4 w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <button className="w-full py-5 bg-white border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400 font-black text-sm flex items-center justify-center gap-2 hover:border-amber-300 hover:text-amber-600 transition-all">
           全部标为已读
        </button>

        <section className="bg-amber-50 border border-amber-100 rounded-[32px] p-6 space-y-3">
           <div className="flex items-center gap-2 text-amber-700">
              <BellOff className="w-5 h-5" />
              <h4 className="text-sm font-black uppercase tracking-wider">智能屏蔽建议</h4>
           </div>
           <p className="text-[10px] font-bold text-amber-900/70 leading-relaxed">
              为了避免频繁通知打扰，系统建议将“资讯推荐”类通知设为静默模式。
           </p>
        </section>
      </main>
    </div>
  );
}
