import { useNavigate } from "react-router";
import { ArrowLeft, Dog, Play, BookOpen, Clock, HeartPulse, ShieldCheck, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { motion } from "motion/react";

const petLessons = [
  {
    title: "宠物异物卡喉急救",
    description: "猫、狗等宠物被骨头或小玩具卡住气管时的处理流程。",
    duration: "5分钟",
    image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjYXJlJTIwcGV0fGVufDF8fHx8MTc3NTAyNTI2OHww&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "宠物中暑、中毒及过敏应对",
    description: "识别异常呼吸、呕吐及昏厥信号，学会如何在送医途中进行降温与维持呼吸。",
    duration: "10分钟",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWQlMjBoZWFsdGh8ZW58MXx8fHwxNzc1MDI1MjY4fDA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "猫狗伤口初步止血与包扎",
    description: "针对不同体型宠物的紧急包扎法，防止伤口感染及进一步恶化。",
    duration: "7分钟",
    image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBmaXJzdCUyMGFpZHxlbnwxfHx8fDE3NzUwMjUyNjh8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "宠物心肺复苏 (Pet CPR)",
    description: "针对猫狗不同体型的按压位置与力度，配合人工呼吸抢救生命。",
    duration: "12分钟",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBtZWRpY2FsJTIwY2FyZXxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "冬季脚垫受损与冻伤防护",
    description: "识别宠物爪垫裂伤及冻疮，学习冬季外出的保护措施。",
    duration: "6分钟",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBpbiUyMHNub3d8ZW58MXx8fHwxNzc1MTA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=600"
  }
];

export function PetFirstAid() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-black text-slate-900">宠物急救 (5个课程)</h1>
      </header>

      <main className="p-4 space-y-6 max-w-4xl mx-auto">
        <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-100">
            <Dog className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-orange-900">毛孩子也是家人</h3>
            <p className="text-sm text-orange-800/80 font-bold leading-relaxed">
              宠物也有“黄金救治期”。掌握这些知识，您可以为它们的生命保驾护航。
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 px-1">核心课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {petLessons.map((lesson, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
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
                    <h3 className="text-base font-black text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-1">{lesson.title}</h3>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed line-clamp-2">
                    {lesson.description}
                  </p>
                  <div className="flex items-center gap-4 pt-1">
                     <div className="flex items-center gap-1 text-[8px] font-black text-slate-400">
                        <HeartPulse className="w-2.5 h-2.5 text-red-400" /> 监测宠物心跳
                     </div>
                     <div className="flex items-center gap-1 text-[8px] font-black text-slate-400">
                        <ShieldCheck className="w-2.5 h-2.5 text-emerald-500" /> 资深兽医专业指导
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
