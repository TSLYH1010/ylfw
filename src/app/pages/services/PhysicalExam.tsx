import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, MapPin, ClipboardList, AlertCircle, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function PhysicalExam() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-bold text-slate-900">体检预约</h1>
      </header>

      <main className="p-4 space-y-6">
        <motion.section 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center">
              <ClipboardList className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">入职/常规体检</h2>
              <p className="text-slate-500 text-sm">专业医疗团队，全方位健康评估</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
              <Calendar className="w-5 h-5 text-blue-500" />
              <div className="flex-1">
                <p className="text-xs text-slate-400 font-medium">预约日期</p>
                <p className="text-slate-900 font-bold text-lg">2026年4月5日 (周日)</p>
              </div>
              <button className="text-blue-600 font-bold text-sm">修改</button>
            </div>

            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
              <Clock className="w-5 h-5 text-emerald-500" />
              <div className="flex-1">
                <p className="text-xs text-slate-400 font-medium">预约时段</p>
                <p className="text-slate-900 font-bold text-lg">上午 08:30 - 10:30</p>
              </div>
              <button className="text-blue-600 font-bold text-sm">修改</button>
            </div>
          </div>
        </motion.section>

        <section className="space-y-4">
          <h3 className="font-bold text-slate-900 px-2">选择体检套餐</h3>
          <div className="grid gap-3">
            {[
              { name: "青年活力套餐", price: "¥299", features: "基础生化、心电图、血常规" },
              { name: "中老年关爱套餐", price: "¥599", features: "肿瘤标志物、骨密度、心血管评估", recommended: true },
              { name: "入职体检 (标准型)", price: "¥150", features: "符合通用入职体检标准" },
            ].map((item, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-3xl border-2 transition-all cursor-pointer ${item.recommended ? 'border-blue-500 bg-blue-50/30' : 'border-white bg-white shadow-sm'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{item.name}</h4>
                    <p className="text-slate-500 text-sm">{item.features}</p>
                  </div>
                  <span className="text-blue-600 font-black text-xl">{item.price}</span>
                </div>
                {item.recommended && (
                  <span className="inline-block px-2 py-0.5 bg-blue-500 text-white text-[10px] font-bold rounded-md uppercase tracking-wider mb-2">
                    中老年推荐
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="bg-amber-50 rounded-2xl p-4 flex gap-3 border border-amber-100">
          <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold text-amber-900">体检前注意事项</p>
            <p className="text-amber-800/80 leading-relaxed">
              1. 体检前一天请保持清淡饮食，不饮酒。<br />
              2. 检查当天需空腹（禁食禁水8-12小时）。<br />
              3. 请携带本人身份证件准时到达。
            </p>
          </div>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 active:scale-[0.98] transition-all text-lg">
          立即预约
        </button>
      </main>
    </div>
  );
}
