import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  BookOpen, 
  Play, 
  Search, 
  ChevronRight, 
  Heart, 
  Baby, 
  Dog, 
  Clock, 
  GraduationCap,
  Video,
  FileText,
  Mic
} from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const categories = [
  { icon: Heart, label: "成人急救", color: "text-red-500", bg: "bg-red-50", count: "12 个课程", path: "adult" },
  { icon: Baby, label: "婴幼儿", color: "text-blue-500", bg: "bg-blue-50", count: "8 个课程", path: "infant" },
  { icon: Dog, label: "宠物急救", color: "text-orange-500", bg: "bg-orange-50", count: "5 个课程", path: "pet" },
  { icon: Clock, label: "急救流程", color: "text-emerald-500", bg: "bg-emerald-50", count: "6 个流程", path: "procedures" },
];

const lessons = [
  { 
    title: "心肺复苏 (CPR) 全流程演示", 
    duration: "08:45", 
    level: "入门级", 
    type: "视频", 
    thumbnail: "https://images.unsplash.com/photo-1739956681626-70dc0cd480bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmclMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzUwMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=400",
    instructor: "张医生 · 社区卫生中心"
  },
  { 
    title: "海姆立克急救法：异物卡喉", 
    duration: "05:12", 
    level: "进阶级", 
    type: "图文", 
    thumbnail: "https://images.unsplash.com/photo-1765996796562-ce301df337a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMGVtZXJnZW5jeSUyMGtpdHxlbnwxfHx8fDE3NzUwMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=400",
    instructor: "李护师 · 红十字会志愿者"
  },
  { 
    title: "外伤止血与包扎技巧", 
    duration: "12:30", 
    level: "实用级", 
    type: "音频", 
    thumbnail: "https://images.unsplash.com/photo-1597188558265-f0fb7428a243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJ1bGFuY2UlMjBlbWVyZ2VuY3klMjB2ZWhpY2xlfGVufDF8fHx8MTc3NDk2NDA4M3ww&ixlib=rb-4.1.0&q=80&w=400",
    instructor: "王主任 · 应急中心"
  },
];

export function Knowledge() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    toast.success("报名成功！", {
      description: "您已成功预约本周六的线下急救培训课程，请准时参加。",
      duration: 5000,
    });
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Search Header */}
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="搜索急救知识 (如：心梗、骨折)"
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Categories Grid */}
      <section className="grid grid-cols-2 gap-4">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <button 
              key={idx} 
              onClick={() => navigate(cat.path)}
              className="flex flex-col gap-3 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className={`w-10 h-10 ${cat.bg} ${cat.color} rounded-xl flex items-center justify-center transition-colors group-hover:bg-blue-600 group-hover:text-white`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-slate-900">{cat.label}</span>
                <span className="text-[10px] text-slate-500 mt-1">{cat.count}</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Training Signup Card */}
      <section className="bg-gradient-to-br from-blue-700 to-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-none">线下实操培训</h3>
            <span className="text-[10px] text-blue-100 opacity-80 uppercase tracking-wider">每周六开课</span>
          </div>
        </div>
        <p className="text-sm text-blue-50 leading-relaxed mb-6">
          参与社区组织的面对面急救技能工作坊，通过认证可获得社区“应急先锋”勋章。
        </p>
        <button 
          onClick={handleSignup}
          className="w-full bg-white text-blue-700 font-bold py-3.5 rounded-2xl shadow-lg active:scale-95 transition-transform"
        >
          立即报名
        </button>
      </section>

      {/* Recent Lessons */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-bold text-slate-900">推荐学习</h3>
          <span className="text-xs text-blue-600 font-medium">查看全部</span>
        </div>
        
        <div className="flex flex-col gap-4">
          {lessons.map((lesson, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col group">
              <div className="relative aspect-video w-full overflow-hidden">
                <ImageWithFallback 
                  src={lesson.thumbnail} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-blue-600 shadow-xl scale-90 group-hover:scale-100 transition-transform">
                    <Play className="w-6 h-6 fill-current" />
                  </div>
                </div>
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2 py-0.5 bg-black/40 backdrop-blur-md text-white text-[10px] rounded-md font-medium border border-white/20">
                    {lesson.level}
                  </span>
                  <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] rounded-md font-medium">
                    {lesson.type}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/60 backdrop-blur-md text-white text-[10px] rounded-md font-medium">
                  {lesson.duration}
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-900 text-sm leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                  {lesson.title}
                </h4>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-slate-100 rounded-full overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1773227060422-ee506b865417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjBoZWFsdGglMjBjb21tdW5pdHl8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=100" />
                    </div>
                    <span className="text-[10px] text-slate-500">{lesson.instructor}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-slate-400 hover:text-red-500 transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="text-slate-400 hover:text-blue-500 transition-colors">
                      <BookOpen className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Resource Formats */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
        <h4 className="text-xs font-bold text-slate-500 uppercase mb-4 text-center">多维度展现方式</h4>
        <div className="flex justify-around items-center">
          <button 
            onClick={() => navigate("videos")}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Video className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">视频教学</span>
          </button>
          <button 
            onClick={() => navigate("manuals")}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">图文手册</span>
          </button>
          <button 
            onClick={() => navigate("audio")}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all">
              <Mic className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">语音指导</span>
          </button>
        </div>
      </section>
    </div>
  );
}
