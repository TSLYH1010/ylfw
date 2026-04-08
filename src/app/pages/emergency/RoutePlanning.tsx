import { useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, Navigation, MapPin, Clock, Footprints, Car, Bus, ChevronRight, Phone, Info } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import clsx from "clsx";

export function RoutePlanning() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const destinationName = searchParams.get("to") || "社区卫生服务中心";
  const [transportMode, setTransportMode] = useState<"walking" | "driving" | "bus">("walking");

  const routes = {
    walking: { time: "8分钟", distance: "650米", steps: ["出门左转，沿幸福路直行200米", "在第一个红绿灯右转进入健康巷", "直行150米到达目的地（右手边）"] },
    driving: { time: "3分钟", distance: "1.2公里", steps: ["向北行驶进入幸福路", "在健康大道掉头", "目的地位于马路右侧"] },
    bus: { time: "12分钟", distance: "2站路", steps: ["步行200米至幸福路公交站", "乘坐102路公交车", "在社区卫生中心站下车"] },
  };

  const currentRoute = routes[transportMode];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-black text-slate-900">路径规划</h1>
      </header>

      <main className="p-4 space-y-6 max-w-4xl mx-auto">
        {/* Mock Map View */}
        <section className="relative w-full aspect-video md:aspect-[21/9] rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1597188558265-f0fb7428a243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJ1bGFuY2UlMjBlbWVyZ2VuY3klMjB2ZWhpY2xlfGVufDF8fHx8MTc3NDk2NDA4M3ww&ixlib=rb-4.1.0&q=80&w=1200" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-600/10"></div>
          
          {/* Mock Route Line Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
            <path 
              d="M20,80 Q50,70 60,30 L80,20" 
              fill="none" 
              stroke="#3b82f6" 
              strokeWidth="1" 
              strokeDasharray="2,2" 
              className="animate-[dash_2s_linear_infinite]"
            />
            <circle cx="20" cy="80" r="2" fill="#3b82f6" />
            <circle cx="80" cy="20" r="2" fill="#ef4444" />
          </svg>

          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg border border-white flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-[10px] font-black text-slate-700">起点: 我的位置</span>
            </div>
            <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg border border-white flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-[10px] font-black text-slate-700 truncate max-w-[120px]">终点: {destinationName}</span>
            </div>
          </div>
        </section>

        {/* Transport Mode Switcher */}
        <section className="grid grid-cols-3 gap-3">
          {[
            { id: "walking", icon: Footprints, label: "步行" },
            { id: "driving", icon: Car, label: "驾车" },
            { id: "bus", icon: Bus, label: "公交" },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setTransportMode(mode.id as any)}
              className={clsx(
                "flex flex-col items-center gap-2 p-4 rounded-3xl border transition-all active:scale-95",
                transportMode === mode.id 
                  ? "bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-100" 
                  : "bg-white border-slate-100 text-slate-500 hover:border-blue-200 shadow-sm"
              )}
            >
              <mode.icon className="w-6 h-6" />
              <span className="text-xs font-black">{mode.label}</span>
            </button>
          ))}
        </section>

        {/* Route Summary */}
        <section className="bg-white rounded-[40px] p-8 shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{currentRoute.time}</h2>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{currentRoute.distance}</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-2xl font-black text-xs border border-emerald-100">
              <Clock className="w-4 h-4" /> 推荐路线
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-50">
             <h3 className="font-black text-slate-900 flex items-center gap-2">
               <Info className="w-5 h-5 text-blue-600" /> 详细步骤
             </h3>
             <div className="space-y-5">
               {currentRoute.steps.map((step, idx) => (
                 <div key={idx} className="flex gap-4 items-start group">
                   <div className="flex flex-col items-center">
                     <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center text-xs font-black transition-colors shadow-sm">
                       {idx + 1}
                     </div>
                     {idx < currentRoute.steps.length - 1 && <div className="w-0.5 h-10 bg-slate-100 group-hover:bg-blue-100 transition-colors mt-1"></div>}
                   </div>
                   <div className="flex-1 pt-1.5">
                     <p className="text-slate-700 font-bold leading-relaxed">{step}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
             <button className="flex items-center justify-center gap-2 py-4 px-6 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-colors">
               <Phone className="w-4 h-4" /> 联系终点
             </button>
             <button className="flex items-center justify-center gap-2 py-4 px-6 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-2xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all">
               <Navigation className="w-4 h-4" /> 开始导航
             </button>
          </div>
        </section>

        {/* Elder Safety Tips */}
        <section className="bg-amber-50 rounded-[32px] p-6 border border-amber-100 flex items-start gap-4">
          <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-black text-amber-900 text-sm">出行安全提醒</h4>
            <p className="text-xs text-amber-800/80 font-bold leading-relaxed tracking-tight">
              请靠右行走，过马路时注意红绿灯。如感觉身体不适，请立即在路边休息并点击浮窗中的 SOS 按钮。
            </p>
          </div>
        </section>
      </main>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -4;
          }
        }
      `}</style>
    </div>
  );
}
