import { useNavigate } from "react-router";
import { 
  UserCircle, 
  Settings, 
  HeartPulse, 
  ChevronRight, 
  Activity, 
  Droplet, 
  History, 
  FileText, 
  Syringe, 
  ShieldCheck,
  ClipboardList
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const healthData = [
  { time: "03/26", bp: 120, pulse: 72 },
  { time: "03/27", bp: 118, pulse: 75 },
  { time: "03/28", bp: 122, pulse: 70 },
  { time: "03/29", bp: 115, pulse: 78 },
  { time: "03/30", bp: 121, pulse: 73 },
  { time: "03/31", bp: 119, pulse: 74 },
  { time: "04/01", bp: 120, pulse: 72 },
];

export function HealthProfile() {
  const navigate = useNavigate();
  return (
    <div className="space-y-6 pb-20">
      {/* User Card */}
      <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-5 relative overflow-hidden group hover:border-blue-200 transition-colors">
        <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-white ring-4 ring-blue-50 transition-all group-hover:ring-blue-100">
          <ImageWithFallback src="https://images.unsplash.com/photo-1773227060422-ee506b865417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjBoZWFsdGglMjBjb21tdW5pdHl8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=200" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-xl font-bold text-slate-900 leading-none">张淑珍</h3>
            <span className="text-[10px] px-2 py-0.5 bg-blue-600 text-white rounded-full font-bold uppercase tracking-wider shadow-sm">LV.5 活跃居民</span>
          </div>
          <p className="text-xs text-slate-500 mb-3">65岁 · A型血 · 已完成春季体检</p>
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium">医保状态</span>
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> 正常缴费
              </span>
            </div>
            <div className="w-px h-6 bg-slate-100"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium">过敏史</span>
              <span className="text-xs font-bold text-rose-500">青霉素, 花粉</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full -mr-12 -mt-12 opacity-50 transition-transform group-hover:scale-110"></div>
      </section>

      {/* Vital Stats Dashboard */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 bg-rose-100 text-rose-500 rounded-xl flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <span className="text-[10px] text-slate-400 font-medium">心率 (bpm)</span>
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-2xl font-black text-slate-900">72</span>
            <span className="text-xs text-emerald-500 font-bold">稳定</span>
          </div>
          <div className="h-10 mt-2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={healthData}>
                 <Area type="monotone" dataKey="pulse" stroke="#f43f5e" fill="#fecdd3" fillOpacity={0.3} />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 bg-blue-100 text-blue-500 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-[10px] text-slate-400 font-medium">血压 (mmHg)</span>
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-2xl font-black text-slate-900">120/80</span>
            <span className="text-xs text-emerald-500 font-bold">正常</span>
          </div>
          <div className="h-10 mt-2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={healthData}>
                 <Area type="monotone" dataKey="bp" stroke="#3b82f6" fill="#bfdbfe" fillOpacity={0.3} />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Health Management Options */}
      <section className="bg-white rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-50">
        {[
          { icon: ClipboardList, label: "健康档案管理", sub: "基本信息、既往病史、过敏源", color: "text-blue-600", bg: "bg-blue-50", to: "/profile/records" },
          { icon: FileText, label: "检查报告查询", sub: "近12个月的化验单、B超等", color: "text-amber-600", bg: "bg-amber-50", to: "/profile/reports" },
          { icon: Syringe, label: "疫苗接种记录", sub: "新冠、流感及乙肝疫苗接种单", color: "text-emerald-600", bg: "bg-emerald-50", to: "/profile/vaccinations" },
          { icon: History, label: "就诊历史追溯", sub: "社区门诊及三甲医院就医记录", color: "text-purple-600", bg: "bg-purple-50", to: "/profile/history" },
        ].map((item, idx) => (
          <button 
            key={idx} 
            onClick={() => navigate(item.to)}
            className="w-full flex items-center gap-4 p-4 text-left transition-colors hover:bg-slate-50 first:rounded-t-3xl last:rounded-b-3xl group"
          >
            <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <item.icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-slate-900 text-sm leading-none mb-1">{item.label}</h4>
              <p className="text-[10px] text-slate-400 truncate">{item.sub}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          </button>
        ))}
      </section>

      {/* Elder Priority Banner */}
      <section className="bg-emerald-50 border border-emerald-100 rounded-3xl p-5 flex items-center justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-bold text-emerald-800 text-sm mb-1">老年体检优先通道</h4>
          <p className="text-[10px] text-emerald-600 leading-tight">60岁以上居民可享受每年一次免费深度体检，优先预约及专车接送服务。</p>
        </div>
        <button 
          onClick={() => navigate("/profile/exam-priority")}
          className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-100"
        >
          立即申请
        </button>
      </section>
    </div>
  );
}
