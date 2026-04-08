import { useNavigate } from "react-router";
import { ArrowLeft, FileText, Search, Filter, ChevronRight, Eye, Download, ShieldCheck, Clock, FileBarChart } from "lucide-react";
import { motion } from "motion/react";

const reports = [
  { id: 1, date: "2026.03.30", title: "年度全身体检化验单", type: "血液生化", status: "正常", hospital: "中心社区卫生站", color: "bg-blue-600" },
  { id: 2, date: "2026.03.30", title: "肝胆脾肾彩色多普勒超声", type: "超声扫描", status: "复查建议", hospital: "中心社区卫生站", color: "bg-emerald-600" },
  { id: 3, date: "2026.02.15", title: "空腹血糖动态监测报告", type: "生化指标", status: "轻微超标", hospital: "朝阳区第一医院", color: "bg-amber-600" },
  { id: 4, date: "2026.01.20", title: "胸部 CT 扫描报告 (DR)", type: "放射影像", status: "正常", hospital: "中心社区卫生站", color: "bg-blue-600" },
  { id: 5, date: "2025.12.05", title: "季节性过敏原特异性抗体检测", type: "免疫学", status: "确认为花粉过敏", hospital: "中心社区卫生站", color: "bg-purple-600" },
];

export function LabReports() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">检查报告查询</h1>
        </div>
        <button className="p-2 bg-slate-100 rounded-xl text-slate-600"><Search className="w-5 h-5" /></button>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Statistics Banner */}
        <section className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-50">
              <FileBarChart className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">报告统计</h3>
              <p className="text-[10px] font-bold text-slate-400">近12个月共 12 份报告</p>
            </div>
          </div>
          <button className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all"><Filter className="w-5 h-5" /></button>
        </section>

        {/* List of Reports */}
        <div className="flex flex-col gap-4">
          {reports.map((report, idx) => (
            <motion.div 
              key={report.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="flex items-start gap-5">
                <div className={`w-12 h-12 rounded-2xl ${report.color} text-white flex items-center justify-center shrink-0 shadow-lg`}>
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                     <span className="px-2 py-0.5 bg-slate-100 text-[8px] font-black text-slate-400 rounded-md uppercase tracking-wider">{report.type}</span>
                     <div className="flex items-center gap-1 text-[8px] text-emerald-500 font-bold uppercase tracking-widest">
                        <Clock className="w-3 h-3" /> {report.date}
                     </div>
                  </div>
                  <h3 className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors">{report.title}</h3>
                  <div className="flex items-center justify-between mt-3">
                     <span className="text-[10px] font-bold text-slate-400 truncate max-w-[150px]">{report.hospital}</span>
                     <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${report.status === '正常' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
                        {report.status}
                     </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-4 mt-4 border-t border-slate-50">
                 <button className="flex-1 py-3 bg-slate-50 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" /> 查看详情
                 </button>
                 <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-emerald-50 hover:text-emerald-600 transition-all">
                    <Download className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="w-full py-5 bg-blue-600 text-white rounded-[32px] font-black text-sm shadow-xl shadow-blue-100 active:scale-95 transition-transform flex items-center justify-center gap-2">
           <Plus className="w-5 h-5" /> 手动上传外部报告
        </button>
      </main>
    </div>
  );
}
