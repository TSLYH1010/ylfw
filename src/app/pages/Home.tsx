import { Link } from "react-router";
import { 
  ShieldAlert, 
  MapPin, 
  BookOpen, 
  PhoneCall, 
  ChevronRight, 
  AlertCircle,
  Stethoscope,
  Activity,
  Calendar,
  Heart,
  Search
} from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";

export function Home() {
  const handleSOS = () => {
    toast.error("紧急警报已发送！", {
      description: "急救中心已收到您的地理位置，救援人员正在赶往现场。",
      duration: 10000,
    });
  };

  const quickStats = [
    { label: "今日心率", value: "72", unit: "bpm", icon: Activity, color: "text-rose-500", bg: "bg-rose-50" },
    { label: "待办提醒", value: "2", unit: "项", icon: Calendar, color: "text-blue-500", bg: "bg-blue-50" },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header Greeting */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="text-2xl font-black text-slate-900">早安，张淑珍奶奶</h1>
          <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-wider">愿您拥有健康愉快的一天</p>
        </div>
        <div className="flex -space-x-2">
           <div className="w-10 h-10 rounded-full border-2 border-white bg-emerald-100 flex items-center justify-center">
              <Heart className="w-5 h-5 text-emerald-600" />
           </div>
        </div>
      </div>

      {/* Hero / Quick SOS - Enhanced Layout */}
      <section className="relative overflow-hidden rounded-[32px] bg-slate-900 p-8 text-white shadow-2xl shadow-slate-200">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 backdrop-blur-md rounded-full border border-red-500/30">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-red-400">紧急服务就绪</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight leading-tight">紧急求助 SOS</h2>
            <p className="text-slate-400 text-sm font-bold max-w-xs leading-relaxed uppercase tracking-wide">一键直连社区急救站与 120 中心，救援人员将根据您的实时定位立即出发</p>
          </div>
          
          <div className="flex-shrink-0">
            <button 
              onClick={handleSOS}
              className="relative w-32 h-32 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] active:scale-90 transition-transform group"
            >
              <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-20 group-hover:opacity-40"></div>
              <ShieldAlert className="w-14 h-14 text-white relative z-10" />
            </button>
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-600/10 rounded-full blur-[100px]"></div>
      </section>

      {/* Quick Health Stats */}
      <section className="grid grid-cols-2 gap-4">
        {quickStats.map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-[28px] border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-black text-slate-900">{stat.value}</span>
                <span className="text-[10px] font-bold text-slate-400">{stat.unit}</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Main Functions Grid - Modernized Cards */}
      <section className="space-y-4">
        <h3 className="font-bold text-slate-900 px-1">常用服务</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { to: "/emergency", icon: MapPin, label: "查找急救站", sub: "附近 AED 及医院", color: "bg-blue-600" },
            { to: "/knowledge", icon: BookOpen, label: "学习急救", sub: "急救知识与流程", color: "bg-emerald-600" },
            { to: "/services", icon: PhoneCall, label: "联系医疗", sub: "社区医生与热线", color: "bg-indigo-600" },
            { to: "/profile", icon: Stethoscope, label: "健康档案", sub: "报告与疫苗记录", color: "bg-orange-600" }
          ].map((item, idx) => (
            <Link 
              key={idx}
              to={item.to} 
              className="group relative flex flex-col gap-4 p-5 bg-white rounded-[28px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 ${item.color} text-white rounded-2xl flex items-center justify-center shadow-lg shadow-${item.color.split('-')[1]}-100`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-slate-900 text-lg leading-tight">{item.label}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">{item.sub}</span>
              </div>
              <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Local News / Information - Glassmorphism Style */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-bold text-slate-900">最新公告</h3>
          <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">查看全部</button>
        </div>
        <div className="flex flex-col gap-4">
          <Link to="/news/flu-vaccine" className="group flex gap-5 p-4 bg-white rounded-[32px] border border-slate-100 hover:shadow-xl transition-all duration-300 active:scale-[0.98]">
            <div className="w-24 h-24 rounded-[24px] overflow-hidden flex-shrink-0 shadow-inner">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1764885415760-d3d8fff41fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBtZWRpY2FsJTIwY2VudGVyJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=400" 
                alt="Community Health"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col justify-center py-1 space-y-2">
              <div className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[8px] font-black uppercase tracking-widest w-fit">通知公告</div>
              <h4 className="font-black text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors">社区春季流感疫苗接种通知</h4>
              <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>4月1日 - 4月30日</span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span>2小时前</span>
              </div>
            </div>
          </Link>

          <Link to="/news/cpr-workshop" className="group flex gap-5 p-4 bg-white rounded-[32px] border border-slate-100 hover:shadow-xl transition-all duration-300 active:scale-[0.98]">
            <div className="w-24 h-24 rounded-[24px] overflow-hidden flex-shrink-0 shadow-inner">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1739956681626-70dc0cd480bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmclMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzUwMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=400" 
                alt="Training"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col justify-center py-1 space-y-2">
              <div className="inline-flex items-center px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-black uppercase tracking-widest w-fit">活动预告</div>
              <h4 className="font-black text-slate-900 text-base leading-snug group-hover:text-emerald-600 transition-colors">本周六举办心肺复苏 (CPR) 线下培训</h4>
              <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>本周六 09:00</span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span>昨天</span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
