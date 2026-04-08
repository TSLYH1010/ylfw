import { useNavigate } from "react-router";
import { ArrowLeft, Smartphone, ShieldCheck, Thermometer, Wind, Zap, Info, ShieldAlert, Activity, Bell } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function TriggerResponse() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    fallDetection: true,
    smokeAlarm: true,
    gasLeak: true,
    tempAnomaly: false,
    heartRateAlert: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success(settings[key] ? "功能已关闭" : "功能已开启");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">用户与环境触发响应</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Intro */}
        <section className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-50">
            <Smartphone className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-black text-slate-900 leading-tight">全天候智能监测系统</h2>
            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest leading-relaxed">基于物联网传感器与可穿戴设备的紧急预警与响应逻辑</p>
          </div>
        </section>

        {/* User Behavior Response */}
        <section className="space-y-4">
          <h3 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">用户行为检测</h3>
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
             {[
               { id: 'fallDetection' as const, icon: Activity, label: "跌倒监测", sub: "佩戴设备检测到剧烈冲击并静止时自动报警", color: "text-rose-500", bg: "bg-rose-50" },
               { id: 'heartRateAlert' as const, icon: HeartRateIcon, label: "心率异常预警", sub: "心率持续过快或过慢时触发通知", color: "text-emerald-500", bg: "bg-emerald-50" },
             ].map((item) => {
               const Icon = item.icon;
               return (
                 <div key={item.id} className="flex items-center justify-between p-6">
                   <div className="flex items-center gap-4">
                     <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center shadow-sm`}>
                       <Icon className="w-6 h-6" />
                     </div>
                     <div className="max-w-[180px]">
                       <h4 className="text-sm font-black text-slate-900 leading-none mb-1">{item.label}</h4>
                       <p className="text-[10px] font-bold text-slate-400 leading-relaxed">{item.sub}</p>
                     </div>
                   </div>
                   <button 
                    onClick={() => toggleSetting(item.id)}
                    className={`w-14 h-7 rounded-full transition-colors relative flex items-center px-1.5 ${settings[item.id] ? 'bg-blue-600' : 'bg-slate-200'}`}
                   >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform ${settings[item.id] ? 'translate-x-7' : 'translate-x-0'}`}></div>
                   </button>
                 </div>
               );
             })}
          </div>
        </section>

        {/* Environmental Response */}
        <section className="space-y-4">
          <h3 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">居家环境检测</h3>
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
             {[
               { id: 'smokeAlarm' as const, icon: Zap, label: "烟雾探测联动", sub: "检测到明火或烟雾即时联动 119 及社区保安", color: "text-orange-500", bg: "bg-orange-50" },
               { id: 'gasLeak' as const, icon: Wind, label: "燃气泄漏预警", sub: "可燃气体浓度超标时自动报警并远程关阀", color: "text-blue-500", bg: "bg-blue-50" },
               { id: 'tempAnomaly' as const, icon: Thermometer, label: "温度异常响应", sub: "室内温度异常升高或极寒时推送关怀提醒", color: "text-purple-500", bg: "bg-purple-50" },
             ].map((item) => {
               const Icon = item.icon;
               return (
                 <div key={item.id} className="flex items-center justify-between p-6">
                   <div className="flex items-center gap-4">
                     <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center shadow-sm`}>
                       <Icon className="w-6 h-6" />
                     </div>
                     <div className="max-w-[180px]">
                       <h4 className="text-sm font-black text-slate-900 leading-none mb-1">{item.label}</h4>
                       <p className="text-[10px] font-bold text-slate-400 leading-relaxed">{item.sub}</p>
                     </div>
                   </div>
                   <button 
                    onClick={() => toggleSetting(item.id)}
                    className={`w-14 h-7 rounded-full transition-colors relative flex items-center px-1.5 ${settings[item.id] ? 'bg-blue-600' : 'bg-slate-200'}`}
                   >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform ${settings[item.id] ? 'translate-x-7' : 'translate-x-0'}`}></div>
                   </button>
                 </div>
               );
             })}
          </div>
        </section>

        {/* Global Protection Banner */}
        <div className="bg-slate-900 rounded-[32px] p-8 text-center text-white space-y-4 shadow-xl shadow-slate-200">
           <ShieldCheck className="w-12 h-12 mx-auto text-emerald-500 opacity-80" />
           <div className="space-y-1">
              <h4 className="text-lg font-black tracking-tight">多层级安全矩阵已启用</h4>
              <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest leading-relaxed">
                所有响应指令均通过加密通道传输至社区指挥中心，响应延迟小于 500ms
              </p>
           </div>
        </div>

        <section className="bg-blue-50 border border-blue-100 rounded-[32px] p-6 space-y-3">
           <div className="flex items-center gap-2 text-blue-700">
              <Info className="w-5 h-5" />
              <h4 className="text-sm font-black uppercase tracking-wider">传感器状态</h4>
           </div>
           <p className="text-[10px] font-bold text-blue-900/70 leading-relaxed">
              当前共连接 5 个居家传感器，1 个可穿戴设备。信号强度：极佳。
           </p>
        </section>
      </main>
    </div>
  );
}

// Simple placeholder icon
function HeartRateIcon(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
