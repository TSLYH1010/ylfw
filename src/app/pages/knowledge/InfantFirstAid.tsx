import { useNavigate } from "react-router";
import { ArrowLeft, Baby, Play, BookOpen, Clock, AlertTriangle, ShieldCheck, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { motion } from "motion/react";

const infantLessons = [
  {
    title: "婴幼儿海姆立克急救法",
    description: "当孩子被食物、玩具卡住喉咙时，通过拍背、胸部按压紧急排除异物。",
    duration: "8分钟",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmZhbnQlMjBjYXJlfGVufDF8fHx8MTc3NTAyNTI2OHww&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "婴幼儿 CPR 心肺复苏",
    description: "学习适用于婴儿（1岁以下）和儿童（1-8岁）的特殊复苏技巧，包括两指法。",
    duration: "15分钟",
    image: "https://images.unsplash.com/photo-1594411133221-8260b457b019?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzUwMjUyNjh8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "小儿发热抽搐及烫伤处理",
    description: "家庭中常见的意外伤害处理方法，学习如何防止二次伤害并及时止损。",
    duration: "10分钟",
    image: "https://images.unsplash.com/photo-1536640712247-c575adff5844?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwZmlyc3QlMjBhaWR8ZW58MXx8fHwxNzc1MDI1MjY4fDA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "婴儿溺水现场急救指南",
    description: "如何正确排除呼吸道积水，并进行有效的人工呼吸。",
    duration: "12分钟",
    image: "https://images.unsplash.com/photo-1519689689353-89744733bb71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwcG9vbHxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "儿童过敏性休克识别",
    description: "识别药物或食物过敏引起的呼吸窘迫，学习使用急救包。",
    duration: "7分钟",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVzdHxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "坠床及头部外伤观察",
    description: "婴儿坠床后如何观察意识，识别颅内出血的危险信号。",
    duration: "9分钟",
    image: "https://images.unsplash.com/photo-1491013516836-7ad643eead2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwc2xlZXB8ZW58MXx8fHwxNzc1MTA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "儿童犬咬伤紧急处理",
    description: "如何正确清洗伤口，并掌握狂犬疫苗注射的黄金时间。",
    duration: "6分钟",
    image: "https://images.unsplash.com/photo-1544568100-847a948585b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBhbmQlMjBjaGlsZHxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "小儿气管炎急性发作应对",
    description: "识别哮鸣音与呼吸急促，居家缓解呼吸困难的方法。",
    duration: "11分钟",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2luZSUyMGNhcmV8ZW58MXx8fHwxNzc1MTA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=600"
  }
];

export function InfantFirstAid() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-black text-slate-900">婴幼儿急救 (8个课程)</h1>
      </header>

      <main className="p-4 space-y-6 max-w-4xl mx-auto">
        <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-100">
            <Baby className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-blue-900">守护下一代</h3>
            <p className="text-sm text-blue-800/80 font-bold leading-relaxed">
              孩子的身体机能与成人完全不同，急救时的力量、位置和方法都有严格要求。
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 px-1">核心课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {infantLessons.map((lesson, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="relative aspect-[16/9] w-full">
                  <ImageWithFallback 
                    src={lesson.image} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <Play className="w-3 h-3 fill-current" />
                      </div>
                      <span className="text-[10px] font-black">{lesson.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{lesson.title}</h3>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed line-clamp-2">
                    {lesson.description}
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                     <div className="flex items-center gap-1 text-[8px] font-black text-slate-400">
                        <AlertTriangle className="w-2.5 h-2.5 text-amber-500" /> 注意手法轻重
                     </div>
                     <div className="flex items-center gap-1 text-[8px] font-black text-slate-400">
                        <ShieldCheck className="w-2.5 h-2.5 text-emerald-500" /> 儿科专家联合监制
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
