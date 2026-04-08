import { useNavigate } from "react-router";
import { ArrowLeft, Stethoscope, Phone, MessageSquare, Video, ShieldCheck, Star, Calendar, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function FamilyDoctor() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-bold text-slate-900">家庭医生</h1>
      </header>

      <main className="p-4 space-y-6">
        <motion.section 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 relative overflow-hidden text-center"
        >
          <div className="relative z-10 flex flex-col items-center space-y-4">
            <div className="w-24 h-24 rounded-[32px] border-4 border-slate-100 overflow-hidden shadow-xl ring-4 ring-blue-50">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1559839734-2b71f15360ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBzbWlsaW5nfGVufDF8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=400" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-slate-900">张医生 (主任医师)</h2>
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">幸福社区卫生中心</span>
                <div className="flex items-center gap-0.5 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-black">4.9</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-full border border-blue-100 uppercase tracking-widest">
                已签约
              </span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full border border-emerald-100 uppercase tracking-widest">
                在线中
              </span>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -translate-y-16 translate-x-16 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-600/5 rounded-full translate-y-16 -translate-x-16 blur-3xl"></div>
        </motion.section>

        <section className="grid grid-cols-3 gap-3">
          {[
            { icon: MessageSquare, label: "图文问诊", color: "text-blue-500", bg: "bg-blue-50" },
            { icon: Video, label: "视频问诊", color: "text-rose-500", bg: "bg-rose-50" },
            { icon: Phone, label: "语音电话", color: "text-indigo-500", bg: "bg-indigo-50" },
          ].map((action, idx) => (
            <button key={idx} className="flex flex-col items-center gap-2 p-4 bg-white rounded-3xl border border-slate-100 shadow-sm active:scale-90 transition-transform hover:border-blue-200">
              <div className={`w-12 h-12 ${action.bg} ${action.color} rounded-2xl flex items-center justify-center`}>
                <action.icon className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-black text-slate-600 uppercase tracking-tighter">{action.label}</span>
            </button>
          ))}
        </section>

        <section className="bg-white rounded-3xl p-6 border border-slate-100 space-y-6 shadow-sm">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" /> 上门服务预约
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl group hover:bg-slate-100 transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors shadow-sm">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900 text-sm">居家医疗护理</p>
                <p className="text-xs text-slate-400 font-medium tracking-tight">慢性病、术后康复、管路维护</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl group hover:bg-slate-100 transition-colors cursor-pointer">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900 text-sm">老年人健康巡护</p>
                <p className="text-xs text-slate-400 font-medium tracking-tight">每周巡诊、药物指导、健康评估</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
          </div>
        </section>

        <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100 flex items-start gap-4">
          <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h4 className="font-black text-emerald-900 text-sm">家庭医生签约优势</h4>
            <p className="text-xs text-emerald-700/80 font-bold leading-relaxed tracking-tight">
              签约后您将享受一对一健康管理、优先转诊绿色通道以及每年一次的免费入户体检服务。
            </p>
            <button className="text-[10px] font-black text-emerald-600 underline uppercase tracking-widest decoration-emerald-600/30 mt-2">
              查看签约协议详情
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
