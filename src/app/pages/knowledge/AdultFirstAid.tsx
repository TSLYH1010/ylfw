import { useNavigate } from "react-router";
import { ArrowLeft, Heart, Play, BookOpen, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { motion } from "motion/react";

const adultLessons = [
  {
    title: "急性心肌梗死识别与应对",
    description: "识别胸痛、呼吸困难等关键信号，学习如何正确呼救及家庭急救。",
    duration: "10分钟",
    image: "https://images.unsplash.com/photo-1739956681626-70dc0cd480bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmclMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzUwMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "脑卒中 (中风) 的 FAST 识别法",
    description: "通过微笑、举手、语言三个简单动作快速判断中风迹象。",
    duration: "6分钟",
    image: "https://images.unsplash.com/photo-1576091160550-2173dad99901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY2FyZSUyMHNlbmlvcnxlbnwxfHx8fDE3NzUwMjUyNjh8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "成人心肺复苏 (CPR) 详解",
    description: "掌握按压深度、频率以及人工呼吸的正确姿势。",
    duration: "12分钟",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJzdCUyMGFpZCUyMHRyYWluaW5nfGVufDF8fHx8MTc3MTAyNTI2OHww&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "海姆立克急救：成人异物卡喉",
    description: "学习如何对自己或他人实施腹部冲击法排除气管异物。",
    duration: "5分钟",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwaGVscHxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "高血压危象的紧急处理",
    description: "当血压突然飙升伴随头痛眩晕时，居家环境下的正确应对措施。",
    duration: "8分钟",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhibG9vZCUyMHByZXNzdXJlfGVufDF8fHx8MTc3NTEwNjUzNXww&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "糖尿病低血糖昏迷急救",
    description: "识别冷汗、手抖及意识模糊，学习如何安全补充糖分。",
    duration: "7分钟",
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVzdHxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "老年人跌倒后的正确处置",
    description: "防止二次伤害，学习如何评估骨折情况及正确的搬运姿势。",
    duration: "9分钟",
    image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwZmFsbHxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "烧伤与烫伤：冲脱泡盖送",
    description: "掌握家庭烧烫伤处理的五个标准步骤，避免使用民间偏方。",
    duration: "6分钟",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJuJTIwY2FyZXxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "常见骨折的临时固定技巧",
    description: "利用家中的杂志、木板等简易材料进行受损部位的临时固定。",
    duration: "11分钟",
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx4cmF5JTIwYm9uZXxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "癫痫发作时的安全保护",
    description: "学习如何防止患者咬舌、窒息，以及发作后的体位安置。",
    duration: "5分钟",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY2FyZXxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "创伤性出血的止血带使用",
    description: "区分动静脉出血，掌握指压止血法及加压包扎法。",
    duration: "10分钟",
    image: "https://images.unsplash.com/photo-1597764650291-f5121ca290bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29kY2VsbHMlMjBtZWRpY2FsY2FyZXxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  },
  {
    title: "中暑脱水的现场急救",
    description: "识别热射病征兆，学习物理降温及水分补给的正确方式。",
    duration: "7分钟",
    image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjB3YXRlcnxlbnwxfHx8fDE3NzUxMDY1MzV8MA&ixlib=rb-4.1.0&q=80&w=600"
  }
];

export function AdultFirstAid() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-black text-slate-900">成人急救 (12个课程)</h1>
      </header>

      <main className="p-4 space-y-6 max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-100 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 bg-red-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-red-100">
            <Heart className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-red-900">生命至上，刻不容缓</h3>
            <p className="text-sm text-red-800/80 font-bold leading-relaxed">
              成人突发疾病往往进展迅速。学习这些知识，您可以在救护车到来前争取宝贵的黄金救治时间。
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 px-1">核心课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {adultLessons.map((lesson, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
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
                    <h3 className="text-base font-black text-slate-900 group-hover:text-red-600 transition-colors line-clamp-1">{lesson.title}</h3>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed line-clamp-2">
                    {lesson.description}
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                     <div className="flex items-center gap-1 text-[8px] font-black text-slate-400">
                        <ShieldCheck className="w-2.5 h-2.5 text-emerald-500" /> 红十字会认证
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
