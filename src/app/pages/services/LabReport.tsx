import { useNavigate } from "react-router";
import { ArrowLeft, FileText, Download, Share2, Search, Filter, History, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function LabReport() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-slate-900">化验报告</h1>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
            <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center">
              <FileText className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900 leading-tight">全血细胞分析报告 (最新)</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-slate-400 font-medium">检测机构: 社区卫生中心</span>
                <span className="text-[10px] font-black px-1.5 py-0.5 bg-emerald-100 text-emerald-600 rounded uppercase tracking-tighter">已出结果</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">检测日期</p>
              <p className="text-slate-900 font-bold">2026-03-25</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">异常项</p>
              <p className="text-rose-500 font-black">0 项</p>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button className="flex-1 bg-blue-600 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 transition-transform">
              <Download className="w-4 h-4" /> 导出 PDF
            </button>
            <button className="flex-1 bg-white text-slate-600 border border-slate-200 font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <Share2 className="w-4 h-4" /> 分享报告
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-black text-slate-900 px-2 flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" /> 历史记录
          </h3>
          <div className="grid gap-3">
            {[
              { title: "尿常规分析报告", date: "2026-02-10", lab: "社区卫生中心", status: "已出结果" },
              { title: "血糖专项监测", date: "2026-01-05", lab: "社区卫生中心", status: "已出结果" },
              { title: "血脂四项化验", date: "2025-12-12", lab: "社区卫生中心", status: "已出结果" },
            ].map((report, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all active:scale-[0.98]"
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{report.title}</h4>
                  <p className="text-xs text-slate-400 font-medium">{report.date} · {report.lab}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
              </motion.div>
            ))}
          </div>
        </section>

        <div className="bg-blue-50/50 rounded-3xl p-6 border border-blue-100/50 space-y-4">
          <h4 className="font-black text-blue-900 text-sm">如何解读报告?</h4>
          <p className="text-xs text-blue-700/80 font-bold leading-relaxed tracking-tight">
            报告中的「↑」表示高于参考值，「↓」表示低于参考值。如出现异常项，请及时联系家庭医生进行专业解读。
          </p>
          <button className="text-[10px] font-black text-blue-600 underline uppercase tracking-widest decoration-blue-600/30">
            查看报告解读指南
          </button>
        </div>
      </main>
    </div>
  );
}
