import { useNavigate } from "react-router";
import { ArrowLeft, History, Stethoscope, MapPin, Search, Filter, ChevronRight, Clock, User, Heart, MessageSquare, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const visitHistory = [
  { id: 1, date: "2026.03.25", hospital: "中心社区卫生服务站", dept: "全科医学", doctor: "张明", type: "线上问诊", symptoms: "心悸、胸闷半小时", color: "bg-blue-600" },
  { id: 2, date: "2026.02.10", hospital: "朝阳区第一医院", dept: "心内科", doctor: "李教授", type: "线下门诊", symptoms: "高血压复诊、调整用药", color: "bg-purple-600" },
  { id: 3, date: "2026.01.15", hospital: "中心社区卫生服务站", dept: "全科医学", doctor: "王护师", type: "居家康复", symptoms: "术后伤口换药及日常监测", color: "bg-emerald-600" },
  { id: 4, date: "2025.12.12", hospital: "中心社区卫生服务站", dept: "全科医学", doctor: "张明", type: "紧急咨询", symptoms: "突发剧烈头痛、视力模糊", color: "bg-rose-600" },
  { id: 5, date: "2025.10.05", hospital: "朝阳区第一医院", dept: "眼科", doctor: "陈主任", type: "线下手术", symptoms: "白内障超声乳化手术", color: "bg-indigo-600" },
];

export function MedicalHistory() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("全部");

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">就诊历史追溯</h1>
          </div>
          <button className="p-2 bg-slate-100 rounded-xl text-slate-600"><Search className="w-5 h-5" /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {["全部", "社区卫生站", "三甲医院", "线上咨询", "居家服务"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-100" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        <div className="space-y-4">
           <AnimatePresence mode="popLayout">
              {visitHistory.map((visit, idx) => (
                <motion.div 
                  key={visit.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm group hover:border-purple-200 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
                >
                   <div className="flex items-start gap-5 relative z-10">
                      <div className={`w-12 h-12 rounded-2xl ${visit.color} text-white flex items-center justify-center shrink-0 shadow-lg`}>
                         {visit.type.includes('问诊') || visit.type.includes('咨询') ? <MessageSquare className="w-6 h-6" /> : <Stethoscope className="w-6 h-6" />}
                      </div>
                      <div className="flex-1 space-y-1">
                         <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 bg-slate-50 text-[8px] font-black text-slate-400 rounded-md uppercase tracking-wider">{visit.date}</span>
                            <div className="flex items-center gap-1 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                               <Clock className="w-3.5 h-3.5" /> 诊疗完成
                            </div>
                         </div>
                         <h4 className="text-sm font-black text-slate-900 group-hover:text-purple-600 transition-colors leading-snug">{visit.hospital}</h4>
                         <div className="flex items-center gap-2 pt-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            <span className="text-blue-600 font-black">{visit.dept}</span>
                            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                            <span>医师: {visit.doctor}</span>
                         </div>
                         <div className="mt-3 p-3 bg-slate-50 rounded-2xl">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">主诉症状</p>
                            <p className="text-xs font-bold text-slate-600 leading-relaxed">{visit.symptoms}</p>
                         </div>
                      </div>
                   </div>
                   <div className="absolute top-0 right-0 p-6 flex flex-col gap-2">
                      <button className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:bg-purple-50 hover:text-purple-600 transition-all active:scale-95"><ChevronRight className="w-4 h-4" /></button>
                   </div>
                </motion.div>
              ))}
           </AnimatePresence>
        </div>

        <button className="w-full py-5 bg-white border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400 font-black text-sm flex items-center justify-center gap-2 hover:border-purple-300 hover:text-purple-600 transition-all">
           <Plus className="w-5 h-5" /> 手动录入异地就诊记录
        </button>
      </main>
    </div>
  );
}
