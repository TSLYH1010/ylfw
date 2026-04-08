import { useNavigate } from "react-router";
import { ArrowLeft, Play, Search, Filter, ChevronRight, Heart, Share2, Tag } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { motion } from "motion/react";
import { useState } from "react";

const allVideos = [
  // 成人急救 (12)
  { category: "成人急救", title: "急性心肌梗死识别与应对", duration: "10:00", instructor: "张医生", views: "1.2万", image: "https://images.unsplash.com/photo-1739956681626-70dc0cd480bd?w=600&q=80" },
  { category: "成人急救", title: "脑卒中 (中风) FAST 识别法", duration: "06:00", instructor: "李护师", views: "8500", image: "https://images.unsplash.com/photo-1576091160550-2173dad99901?w=600&q=80" },
  { category: "成人急救", title: "成人心肺复苏 (CPR) 详解", duration: "12:00", instructor: "王主任", views: "2.1万", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80" },
  { category: "成人急救", title: "海姆立克：成人异物卡喉", duration: "05:00", instructor: "赵医生", views: "6700", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80" },
  { category: "成人急救", title: "高血压危象的紧急处理", duration: "08:00", instructor: "陈教授", views: "4300", image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80" },
  { category: "成人急救", title: "糖尿病低血糖昏迷急救", duration: "07:00", instructor: "孙医生", views: "3200", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80" },
  { category: "成人急救", title: "老年人跌倒后的正确处置", duration: "09:00", instructor: "钱医生", views: "5100", image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600&q=80" },
  { category: "成人急救", title: "烧伤与烫伤：冲脱泡盖送", duration: "06:00", instructor: "周医生", views: "9800", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80" },
  { category: "成人急救", title: "常见骨折的临时固定技巧", duration: "11:00", instructor: "吴医生", views: "2700", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&q=80" },
  { category: "成人急救", title: "癫痫发作时的安全保护", duration: "05:00", instructor: "郑医生", views: "1900", image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=80" },
  { category: "成人急救", title: "创伤性出血止血带使用", duration: "10:00", instructor: "王护师", views: "3600", image: "https://images.unsplash.com/photo-1597764650291-f5121ca290bf?w=600&q=80" },
  { category: "成人急救", title: "中暑脱水的现场急救", duration: "07:00", instructor: "冯医生", views: "4500", image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=600&q=80" },
  
  // 婴幼儿急救 (8)
  { category: "婴幼儿", title: "婴幼儿海姆立克急救法", duration: "08:00", instructor: "安护师", views: "1.5万", image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80" },
  { category: "婴幼儿", title: "婴幼儿 CPR 心肺复苏", duration: "15:00", instructor: "刘医生", views: "2.8万", image: "https://images.unsplash.com/photo-1594411133221-8260b457b019?w=600&q=80" },
  { category: "婴幼儿", title: "小儿发热抽搐及烫伤处理", duration: "10:00", instructor: "黄医生", views: "9200", image: "https://images.unsplash.com/photo-1536640712247-c575adff5844?w=600&q=80" },
  { category: "婴幼儿", title: "婴儿溺水现场急救指南", duration: "12:00", instructor: "江护师", views: "5400", image: "https://images.unsplash.com/photo-1519689689353-89744733bb71?w=600&q=80" },
  { category: "婴幼儿", title: "儿童过敏性休克识别", duration: "07:00", instructor: "郭医生", views: "3800", image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80" },
  { category: "婴幼儿", title: "坠床及头部外伤观察", duration: "09:00", instructor: "林医生", views: "7100", image: "https://images.unsplash.com/photo-1491013516836-7ad643eead2c?w=600&q=80" },
  { category: "婴幼儿", title: "儿童犬咬伤紧急处理", duration: "06:00", instructor: "徐医生", views: "4200", image: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=600&q=80" },
  { category: "婴幼儿", title: "小儿气管炎急性发作应对", duration: "11:00", instructor: "高医生", views: "2900", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80" },

  // 宠物急救 (5)
  { category: "宠物急救", title: "宠物异物卡喉急救", duration: "05:00", instructor: "Dr. Pet", views: "1.1万", image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=600&q=80" },
  { category: "宠物急救", title: "宠物中暑、中毒过敏应对", duration: "10:00", instructor: "王兽医", views: "8400", image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80" },
  { category: "宠物急救", title: "猫狗伤口初步止血包扎", duration: "07:00", instructor: "陈技师", views: "6500", image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&q=80" },
  { category: "宠物急救", title: "宠物心肺复苏 (Pet CPR)", duration: "12:00", instructor: "李兽医", views: "4300", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80" },
  { category: "宠物急救", title: "冬季脚垫受损冻伤防护", duration: "06:00", instructor: "张护士", views: "2100", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80" },
];

const categories = ["全部", "成人急救", "婴幼儿", "宠物急救"];

export function VideoLessons() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("全部");

  const filteredVideos = activeTab === "全部" 
    ? allVideos 
    : allVideos.filter(v => v.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">视频教学库 ({filteredVideos.length})</h1>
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
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-100" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <main className="p-4 space-y-4 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVideos.map((video, idx) => (
            <motion.div 
              key={`${video.title}-${idx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
              className="bg-white rounded-[28px] border border-slate-100 overflow-hidden shadow-sm group cursor-pointer"
            >
              <div className="relative aspect-video w-full">
                <ImageWithFallback src={video.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-blue-600">
                      <Play className="w-6 h-6 fill-current" />
                   </div>
                </div>
                <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/40 backdrop-blur-md text-white text-[10px] font-black rounded-md border border-white/20">
                  {video.category}
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/60 text-white text-[10px] font-black rounded-md">
                  {video.duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{video.title}</h3>
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                   <span>{video.instructor}</span>
                   <span>{video.views} 播放</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
