import { useNavigate } from "react-router";
import { ArrowLeft, Clock, ShieldCheck, Calendar, MapPin, Share2, Bookmark } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function FluVaccineNotice() {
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="space-y-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-black rounded-full uppercase tracking-widest border border-blue-200">社区公告</span>
            <h1 className="text-2xl font-black text-slate-900 leading-tight">社区春季流感疫苗接种通知</h1>
            <div className="flex items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-widest">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> 2026-04-01 09:30
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 社区卫生服务中心发布
              </div>
            </div>
          </div>

          <div className="aspect-video rounded-[40px] overflow-hidden shadow-2xl ring-1 ring-slate-200">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1764885415760-d3d8fff41fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBtZWRpY2FsJTIwY2VudGVyJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=800" 
              className="w-full h-full object-cover"
            />
          </div>

          <article className="prose prose-slate max-w-none text-slate-600 space-y-6 text-lg">
            <p className="font-black text-slate-900">尊敬的社区居民：</p>
            <p className="leading-relaxed">
              随着春季到来，气温多变，流感进入高发期。为保障社区居民健康，建立有效的免疫屏障，社区卫生服务中心现启动春季流感疫苗接种工作。
            </p>
            
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl space-y-6">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-blue-600" /> 接种安排
              </h3>
              <ul className="space-y-4 text-sm font-bold text-slate-700">
                <li className="flex gap-3">
                  <span className="text-slate-400 uppercase tracking-widest flex-shrink-0 w-24">接种时间:</span>
                  <span>4月1日至4月30日 (周一至周六 8:30-11:30, 14:00-17:00)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-slate-400 uppercase tracking-widest flex-shrink-0 w-24">接种地点:</span>
                  <span>社区卫生服务中心 2楼预防接种门诊</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-slate-400 uppercase tracking-widest flex-shrink-0 w-24">适用对象:</span>
                  <span>6个月以上社区常住居民（老年人及慢病患者优先）</span>
                </li>
              </ul>
            </div>

            <p className="leading-relaxed font-medium">
              请携带本人有效身份证件，接种前保持规律作息，接种后需在现场留观30分钟。如近期有发热或其他急性疾病症状，请暂缓接种。
            </p>
          </article>

          <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-black text-slate-900">社区卫生服务中心</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">幸福路12号院内</p>
              </div>
            </div>
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black shadow-2xl shadow-blue-200 active:scale-95 transition-all">
              导航前往
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
