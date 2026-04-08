import { useNavigate } from "react-router";
import { ArrowLeft, User, ShieldCheck, Heart, Droplet, Activity, ClipboardList, Plus, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function HealthRecords() {
  const navigate = useNavigate();

  const sections = [
    { title: "基本信息", items: ["姓名: 张淑珍", "性别: 女", "年龄: 72岁", "血型: A型 (Rh+)", "身高/体重: 158cm / 55kg"] },
    { title: "既往病史", items: ["高血压 (2018年诊断)", "轻度脂肪肝", "慢性咽炎"] },
    { title: "手术外伤", items: ["阑尾切除术 (1995年)", "左腿骨折修复 (2005年)"] },
    { title: "过敏源", items: ["青霉素 (严重)", "花粉 (中度)", "海鲜 (轻度)"], color: "text-rose-600" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">健康档案管理</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Verification Status */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-[32px] p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-sm font-black text-emerald-900 uppercase tracking-widest">官方档案已核实</h3>
            <p className="text-[10px] font-bold text-emerald-600/80">最后同步于: 2026年4月1日 09:30</p>
          </div>
        </div>

        {/* Data Sections */}
        <div className="space-y-4">
          {sections.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-3">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
                  {section.title}
                </h4>
                <button className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest">编辑</button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {section.items.map((item, i) => (
                  <div key={i} className={`text-sm font-bold ${section.color || 'text-slate-600'} bg-slate-50/50 p-3 rounded-2xl`}>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        <button className="w-full py-5 bg-white border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400 font-black text-sm flex items-center justify-center gap-2 hover:border-blue-300 hover:text-blue-500 transition-all">
          <Plus className="w-5 h-5" /> 添加新档案信息
        </button>

        <p className="text-[10px] text-center text-slate-400 font-bold px-8 leading-relaxed">
          * 以上信息由社区卫生服务中心同步，部分内容仅限本人修改，涉及病史更改请联系家庭医生。
        </p>
      </main>
    </div>
  );
}
