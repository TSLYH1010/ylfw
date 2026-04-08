import { useNavigate } from "react-router";
import { ArrowLeft, Syringe, ShieldCheck, Clock, CheckCircle2, ChevronRight, AlertTriangle, User, MapPin } from "lucide-react";
import { motion } from "motion/react";

const records = [
  { id: 1, name: "流行性感冒减毒活疫苗", date: "2026.03.15", status: "已完成", doses: "1/1", hospital: "中心社区卫生服务站", doctor: "王护师", color: "bg-blue-600" },
  { id: 2, name: "23价肺炎球菌多糖疫苗", date: "2025.11.20", status: "已完成", doses: "1/1", hospital: "朝阳区疾控中心", doctor: "陈医生", color: "bg-emerald-600" },
  { id: 3, name: "带状疱疹疫苗 (首剂)", date: "2025.06.05", status: "已完成", doses: "1/2", hospital: "中心社区卫生服务站", doctor: "李护师", color: "bg-purple-600" },
  { id: 4, name: "新型冠状病毒灭活疫苗 (加强针)", date: "2024.12.10", status: "已完成", doses: "3/3", hospital: "中心社区卫生服务站", doctor: "张护师", color: "bg-indigo-600" },
];

export function VaccinationRecords() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">疫苗接种记录</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Next Vaccination Card */}
        <section className="bg-orange-50 border border-orange-100 rounded-[32px] p-6 space-y-4">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 text-white rounded-xl flex items-center justify-center animate-pulse">
                 <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-black text-orange-900 uppercase tracking-widest">下一次接种提醒</h3>
           </div>
           <div className="bg-white rounded-2xl p-4 flex items-center justify-between border border-orange-200">
              <div className="space-y-1">
                 <h4 className="text-sm font-black text-slate-900 leading-none">带状疱疹疫苗 (第二剂)</h4>
                 <div className="flex items-center gap-2 text-[10px] font-bold text-orange-600 uppercase tracking-widest">
                    <Clock className="w-3.5 h-3.5" /> 预计接种: 2026.06.05 之前
                 </div>
              </div>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-100">预约</button>
           </div>
        </section>

        {/* Status Dashboard */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm flex flex-col gap-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">累计接种</span>
              <div className="flex items-baseline gap-1">
                 <span className="text-2xl font-black text-slate-900 tracking-tight">6</span>
                 <span className="text-xs font-bold text-slate-400">次</span>
              </div>
           </div>
           <div className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm flex flex-col gap-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">有效期内</span>
              <div className="flex items-baseline gap-1">
                 <span className="text-2xl font-black text-emerald-600 tracking-tight">100%</span>
                 <span className="text-xs font-bold text-slate-400">健康保护</span>
              </div>
           </div>
        </div>

        {/* Detailed History */}
        <div className="space-y-4">
           <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest px-1">详细接种历史</h3>
           <div className="flex flex-col gap-4">
              {records.map((record, idx) => (
                <motion.div 
                  key={record.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm group hover:border-blue-200 transition-all cursor-pointer"
                >
                   <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl ${record.color} text-white flex items-center justify-center shrink-0 shadow-lg`}>
                         <Syringe className="w-6 h-6" />
                      </div>
                      <div className="flex-1 space-y-1">
                         <div className="flex items-center justify-between mb-1">
                            <span className="px-1.5 py-0.5 bg-slate-50 text-[8px] font-black text-slate-400 rounded-md uppercase tracking-wider">{record.date}</span>
                            <div className="flex items-center gap-1 text-[8px] text-emerald-500 font-bold uppercase tracking-widest">
                               <CheckCircle2 className="w-3 h-3" /> 已入库
                            </div>
                         </div>
                         <h4 className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">{record.name}</h4>
                         <div className="flex items-center gap-3 pt-2 text-[10px] font-bold text-slate-400">
                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {record.doctor}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {record.hospital}</span>
                         </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 mt-1" />
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        <div className="bg-blue-600 rounded-[32px] p-8 text-center text-white space-y-4 shadow-xl shadow-blue-100">
           <ShieldCheck className="w-12 h-12 mx-auto opacity-50" />
           <div className="space-y-1">
              <h4 className="text-lg font-black tracking-tight">电子接种证全国互认</h4>
              <p className="text-[10px] font-bold opacity-70">您当前接种记录已与国家疾病预防控制信息系统同步，全国范围内均可查验。</p>
           </div>
           <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform">
              申请纸质证明
           </button>
        </div>
      </main>
    </div>
  );
}
