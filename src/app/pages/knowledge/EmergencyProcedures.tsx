import { useNavigate } from "react-router";
import { ArrowLeft, Clock, Phone, MapPin, Activity, HelpCircle, AlertCircle, ChevronRight, Play, ShieldAlert, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

const flowSteps = [
  {
    step: 1,
    title: "评估环境与患者意识",
    description: "确保现场安全，大声呼唤并轻拍患者肩膀，判断是否有意识和呼吸。",
    icon: HelpCircle,
    color: "bg-blue-500",
    detail: "观察胸部起伏不少于5-10秒。"
  },
  {
    step: 2,
    title: "立即寻求专业支援",
    description: "指派专人或自己拨打120，简要说明地点、人数及伤情。",
    icon: Phone,
    color: "bg-orange-500",
    detail: "不要挂断电话，开启免提模式，听从接线员指导。"
  },
  {
    step: 3,
    title: "寻找并取用 AED",
    description: "如无意识无呼吸，指派他人寻找附近的自动体外除颤器 (AED)。",
    icon: ShieldAlert,
    color: "bg-amber-500",
    detail: "打开电源，跟随语音提示操作。"
  },
  {
    step: 4,
    title: "高质量 CPR 按压",
    description: "在等待救援或AED期间，立即进行胸外按压与人工呼吸。",
    icon: Activity,
    color: "bg-red-500",
    detail: "按压深度5-6cm，频率100-120次/分钟。"
  },
  {
    step: 5,
    title: "后续生命体征监控",
    description: "如患者恢复呼吸，将其置于侧卧位（复原体位），持续观察。",
    icon: HeartHandshake,
    color: "bg-purple-500",
    detail: "记录患者状态变化时间，准备交接。"
  },
  {
    step: 6,
    title: "专业医护人员交接",
    description: "向到场医生报告患者基本信息、发病时间及已采取的急救措施。",
    icon: MapPin,
    color: "bg-emerald-500",
    detail: "提供准确的病史记录可帮助快速确诊。"
  }
];

export function EmergencyProcedures() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-black text-slate-900">急救流程 (6个步骤)</h1>
      </header>

      <main className="p-4 space-y-6 max-w-4xl mx-auto">
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex items-start gap-4 shadow-sm">
          <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-100">
            <Clock className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-emerald-900">沉着冷静，忙而不乱</h3>
            <p className="text-sm text-emerald-800/80 font-bold leading-relaxed">
              遵循标准化的 6 步急救流程，能够最大程度减少现场恐慌，提升施救效率。
            </p>
          </div>
        </div>

        <div className="relative space-y-6 py-4">
          {/* Vertical Timeline Line */}
          <div className="absolute left-10 top-10 bottom-10 w-1 bg-slate-100"></div>

          {flowSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex gap-6 items-start"
              >
                <div className={`z-10 w-12 h-12 rounded-[18px] ${item.color} text-white flex items-center justify-center shrink-0 shadow-xl border-4 border-white`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="bg-white rounded-[28px] p-5 shadow-sm border border-slate-100 flex-1 hover:border-blue-100 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">步骤 {item.step}</span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-[10px] font-black text-slate-600 italic">“{item.detail}”</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer overflow-hidden relative">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
               <Play className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h4 className="font-black text-slate-900 text-sm">观看全流程演示视频</h4>
              <p className="text-[10px] text-slate-400 font-bold">5分钟掌握黄金四分钟</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          <div className="absolute inset-y-0 right-0 w-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      </main>
    </div>
  );
}
