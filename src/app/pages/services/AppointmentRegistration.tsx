import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Search, MapPin, ChevronRight, Clock, Star, Filter, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const departments = ["全科", "心内科", "骨科", "中医科", "康复科", "老年病科"];

const availableDoctors = [
  { id: 1, name: "张明", title: "主任医师", dept: "全科医学", rating: 4.9, time: "今日 09:00 - 11:30", avatar: "https://images.unsplash.com/photo-1559839734-2b71f1536783?w=200&q=80" },
  { id: 2, name: "李丽", title: "副主任医师", dept: "心内科", rating: 4.8, time: "今日 14:00 - 17:00", avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&q=80" },
  { id: 3, name: "赵建国", title: "主任医师", dept: "骨科", rating: 5.0, time: "明日 08:30 - 10:30", avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80" },
  { id: 4, name: "陈秀兰", title: "副主任医师", dept: "中医科", rating: 4.7, time: "明日 13:30 - 16:30", avatar: "https://images.unsplash.com/photo-1758691462863-9e1b8a863140?w=200&q=80" },
];

export function AppointmentRegistration() {
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState("全科");

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">预约挂号</h1>
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Hospital Info */}
        <section className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
            <MapPin className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-black text-slate-900 leading-tight">中心社区卫生服务站</h2>
            <p className="text-xs font-bold text-slate-400 mt-1">北京市朝阳区幸福路 88 号</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-md uppercase tracking-wider">医保定点</span>
              <span className="text-[10px] font-bold text-slate-300">距离 850m</span>
            </div>
          </div>
        </section>

        {/* Department Selector */}
        <section className="space-y-4">
          <h3 className="text-sm font-black text-slate-900 px-1 uppercase tracking-widest">选择科室</h3>
          <div className="grid grid-cols-3 gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`py-3 rounded-2xl text-xs font-black transition-all border ${
                  selectedDept === dept 
                    ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100" 
                    : "bg-white text-slate-500 border-slate-100 hover:border-blue-200 shadow-sm"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </section>

        {/* Doctor List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">推荐专家</h3>
            <button className="p-2 bg-white rounded-xl border border-slate-100 text-slate-400 shadow-sm"><Filter className="w-4 h-4" /></button>
          </div>
          
          <div className="flex flex-col gap-3">
            {availableDoctors.filter(d => d.dept.includes(selectedDept) || selectedDept === "全部").map((doctor, idx) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm flex items-center gap-4 hover:border-blue-200 transition-all cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden shadow-md shrink-0">
                  <ImageWithFallback src={doctor.avatar} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-black text-slate-900 text-sm">{doctor.name}</h4>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">{doctor.title}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
                    <span className="flex items-center gap-0.5"><Star className="w-3 h-3 text-amber-500 fill-current" /> {doctor.rating}</span>
                    <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {doctor.time}</span>
                  </div>
                </div>
                <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black shadow-lg shadow-blue-100 active:scale-95 transition-transform">
                  挂号
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Notice Card */}
        <section className="bg-orange-50 border border-orange-100 rounded-[28px] p-6 space-y-3">
          <div className="flex items-center gap-2 text-orange-700">
            <ShieldCheck className="w-5 h-5" />
            <h4 className="text-sm font-black uppercase tracking-wider">预约须知</h4>
          </div>
          <ul className="text-xs font-bold text-orange-900/70 space-y-2 list-disc pl-4">
            <li>预约请务必携带本人医保卡或身份证。</li>
            <li>如需取消预约，请至少提前 4 小时在系统中办理。</li>
            <li>超过取号时间 15 分钟将自动视为爽约。</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
