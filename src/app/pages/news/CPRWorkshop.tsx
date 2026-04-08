import { useNavigate } from "react-router";
import { ArrowLeft, BookOpen, Clock, Calendar, MapPin, Users, Heart, Share2, Bookmark } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function CPRWorkshop() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-600">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <div className="space-y-3">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-600 text-xs font-black rounded-full uppercase tracking-widest border border-emerald-200">技能培训</span>
            <h1 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">本周六举办心肺复苏 (CPR) 线下培训</h1>
            <div className="flex items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> 昨天发布
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-blue-500" /> 剩余 12 个名额
              </div>
            </div>
          </div>

          <div className="aspect-[16/10] rounded-[40px] overflow-hidden shadow-2xl ring-1 ring-slate-200">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1739956681626-70dc0cd480bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmclMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzUwMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=800" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-2 text-center">
              <Calendar className="w-6 h-6 text-blue-500" />
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">活动时间</p>
              <p className="text-slate-900 font-bold text-sm leading-tight">2026年4月4日 (周六)<br />14:30 - 16:30</p>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-2 text-center">
              <MapPin className="w-6 h-6 text-rose-500" />
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">活动地点</p>
              <p className="text-slate-900 font-bold text-sm leading-tight">社区活动室 A3<br />幸福家园 2号楼 1层</p>
            </div>
          </div>

          <article className="prose prose-slate max-w-none text-slate-600 space-y-6 text-lg">
            <h3 className="font-black text-slate-900 flex items-center gap-3">
              <Heart className="w-6 h-6 text-rose-500 animate-pulse" /> 为什么要学习 CPR?
            </h3>
            <p className="leading-relaxed font-medium">
              心脏骤停发生后的黄金4分钟是抢救的最佳时机。掌握正确的心肺复苏技能，在专业救援到达前赢得宝贵生命时间。
            </p>
            
            <div className="bg-slate-900 p-8 rounded-[40px] text-white space-y-6 shadow-2xl relative overflow-hidden">
              <h4 className="text-xl font-black flex items-center gap-3 relative z-10">
                <BookOpen className="w-6 h-6 text-blue-400" /> 培训课程内容
              </h4>
              <ul className="space-y-4 text-sm font-bold opacity-90 relative z-10">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center text-xs flex-shrink-0">1</span>
                  <span>心肺复苏理论知识与应急流程</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center text-xs flex-shrink-0">2</span>
                  <span>仿真模拟人实操演练（含人工呼吸）</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center text-xs flex-shrink-0">3</span>
                  <span>AED 自动体外除颤器的使用方法</span>
                </li>
              </ul>
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
            </div>
          </article>

          <section className="pt-8 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex -space-x-3 overflow-hidden">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">已有 18 人报名参加</p>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-3xl text-lg shadow-2xl shadow-blue-200 active:scale-95 transition-all">
              立即报名参加
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">本次培训免费向社区居民开放</p>
          </section>
        </motion.div>
      </main>
    </div>
  );
}
