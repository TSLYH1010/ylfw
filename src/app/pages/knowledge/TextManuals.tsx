import { useNavigate } from "react-router";
import { ArrowLeft, FileText, Download, BookOpen, Clock, Search, ChevronRight, Eye, ShieldCheck, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const allManuals = [
  // 成人急救 (12)
  { category: "成人急救", title: "急性心肌梗死识别与应对", size: "1.2 MB", pages: "8页", color: "bg-red-500" },
  { category: "成人急救", title: "脑卒中 (中风) FAST 识别法", size: "0.8 MB", pages: "6页", color: "bg-red-500" },
  { category: "成人急救", title: "成人 CPR 详解与实操图解", size: "2.1 MB", pages: "12页", color: "bg-red-500" },
  { category: "成人急救", title: "海姆立克：成人异物卡喉", size: "0.5 MB", pages: "4页", color: "bg-red-500" },
  { category: "成人急救", title: "高血压危象的紧急处理", size: "1.4 MB", pages: "10页", color: "bg-blue-500" },
  { category: "成人急救", title: "糖尿病低血糖昏迷急救", size: "0.9 MB", pages: "6页", color: "bg-blue-500" },
  { category: "成人急救", title: "老年人跌倒后的正确处置", size: "1.7 MB", pages: "15页", color: "bg-blue-500" },
  { category: "成人急救", title: "烧伤与烫伤：冲脱泡盖送", size: "1.1 MB", pages: "8页", color: "bg-orange-500" },
  { category: "成人急救", title: "常见骨折的临时固定技巧", size: "2.5 MB", pages: "18页", color: "bg-orange-500" },
  { category: "成人急救", title: "癫痫发作时的安全保护", size: "0.6 MB", pages: "5页", color: "bg-purple-500" },
  { category: "成人急救", title: "创伤性出血止血带使用", size: "1.3 MB", pages: "10页", color: "bg-purple-500" },
  { category: "成人急救", title: "中暑脱水的现场急救", size: "0.7 MB", pages: "6页", color: "bg-emerald-500" },

  // 婴幼儿 (8)
  { category: "婴幼儿", title: "婴幼儿海姆立克急救法", size: "1.5 MB", pages: "10页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "婴幼儿 CPR 心肺复苏", size: "2.8 MB", pages: "15页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "小儿发热抽搐及烫伤处理", size: "1.1 MB", pages: "12页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "婴儿溺水现场急救指南", size: "1.8 MB", pages: "14页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "儿童过敏性休克识别", size: "0.9 MB", pages: "7页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "坠床及头部外伤观察", size: "1.2 MB", pages: "9页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "儿童犬咬伤紧急处理", size: "0.6 MB", pages: "6页", color: "bg-blue-400" },
  { category: "婴幼儿", title: "小儿气管炎急性发作应对", size: "1.4 MB", pages: "11页", color: "bg-blue-400" },

  // 宠物急救 (5)
  { category: "宠物急救", title: "宠物异物卡喉急救", size: "0.8 MB", pages: "5页", color: "bg-orange-400" },
  { category: "宠物急救", title: "宠物中暑、中毒过敏应对", size: "1.2 MB", pages: "8页", color: "bg-orange-400" },
  { category: "宠物急救", title: "猫狗伤口初步止血包扎", size: "1.0 MB", pages: "7页", color: "bg-orange-400" },
  { category: "宠物急救", title: "宠物心肺复苏 (Pet CPR)", size: "2.2 MB", pages: "12页", color: "bg-orange-400" },
  { category: "宠物急救", title: "冬季脚垫受损冻伤防护", size: "0.6 MB", pages: "6页", color: "bg-orange-400" },
];

const categories = ["全部", "成人急救", "婴幼儿", "宠物急救"];

export function TextManuals() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("全部");

  const filteredManuals = activeTab === "全部" 
    ? allManuals 
    : allManuals.filter(m => m.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">图文手册库 ({filteredManuals.length})</h1>
          </div>
          <button className="p-2 bg-slate-100 rounded-xl text-slate-600"><Search className="w-5 h-5" /></button>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-black whitespace-nowrap transition-all ${
                activeTab === cat 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 space-y-4 max-w-4xl mx-auto">
        <div className="flex flex-col gap-3">
          {filteredManuals.map((manual, idx) => (
            <motion.div 
              key={`${manual.title}-${idx}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="bg-white rounded-[24px] border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${manual.color} text-white flex items-center justify-center shrink-0`}>
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                     <span className="px-1.5 py-0.5 bg-slate-100 text-[8px] font-black text-slate-400 rounded-md uppercase tracking-wider">{manual.category}</span>
                     <div className="flex items-center gap-0.5 text-[8px] text-emerald-500 font-bold"><ShieldCheck className="w-2.5 h-2.5" /> 认证</div>
                  </div>
                  <h3 className="text-sm font-black text-slate-900 truncate group-hover:text-emerald-600 transition-colors">{manual.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-slate-400">
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {manual.pages}</span>
                    <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {manual.size}</span>
                  </div>
                </div>
                <button className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
