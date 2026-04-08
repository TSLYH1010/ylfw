import { useNavigate } from "react-router";
import { ArrowLeft, Mic, Play, Pause, SkipBack, SkipForward, Clock, Heart, Share2, Volume2, ListMusic } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const allAudios = [
  // 成人急救 (12)
  { category: "成人急救", title: "急性心肌梗死识别与应对", speaker: "张医生", duration: "10:00", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80" },
  { category: "成人急救", title: "脑卒中 (中风) FAST 识别法", speaker: "李护师", duration: "06:00", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
  { category: "成人急救", title: "成人 CPR 详解与指令引导", speaker: "王主任", duration: "12:00", image: "https://images.unsplash.com/photo-1521185496955-15097b20c5fe?w=400&q=80" },
  { category: "成人急救", title: "海姆立克：成人异物卡喉", speaker: "赵医生", duration: "05:00", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80" },
  { category: "成人急救", title: "高血压危象的紧急处理", speaker: "陈教授", duration: "08:00", image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&q=80" },
  { category: "成人急救", title: "糖尿病低血糖昏迷急救", speaker: "孙医生", duration: "07:00", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400&q=80" },
  { category: "成人急救", title: "老年人跌倒后的正确处置", speaker: "钱医生", duration: "09:00", image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=400&q=80" },
  { category: "成人急救", title: "烧伤与烫伤：冲脱泡盖送", speaker: "周医生", duration: "06:00", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&q=80" },
  { category: "成人急救", title: "常见骨折的临时固定技巧", speaker: "吴医生", duration: "11:00", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&q=80" },
  { category: "成人急救", title: "癫痫发作时的安全保护", speaker: "郑医生", duration: "05:00", image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&q=80" },
  { category: "成人急救", title: "创伤性出血止血带使用", speaker: "王护师", duration: "10:00", image: "https://images.unsplash.com/photo-1597764650291-f5121ca290bf?w=400&q=80" },
  { category: "成人急救", title: "中暑脱水的现场急救", speaker: "冯医生", duration: "07:00", image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=400&q=80" },

  // 婴幼儿 (8)
  { category: "婴幼儿", title: "婴幼儿海姆立克急救法", speaker: "安护师", duration: "08:00", image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=80" },
  { category: "婴幼儿", title: "婴幼儿 CPR 心肺复苏", speaker: "刘医生", duration: "15:00", image: "https://images.unsplash.com/photo-1594411133221-8260b457b019?w=400&q=80" },
  { category: "婴幼儿", title: "小儿发热抽搐及烫伤处理", speaker: "黄医生", duration: "10:00", image: "https://images.unsplash.com/photo-1536640712247-c575adff5844?w=400&q=80" },
  { category: "婴幼儿", title: "婴儿溺水现场急救指南", speaker: "江护师", duration: "12:00", image: "https://images.unsplash.com/photo-1519689689353-89744733bb71?w=400&q=80" },
  { category: "婴幼儿", title: "儿童过敏性休克识别", speaker: "郭医生", duration: "07:00", image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80" },
  { category: "婴幼儿", title: "坠床及头部外伤观察", speaker: "林医生", duration: "09:00", image: "https://images.unsplash.com/photo-1491013516836-7ad643eead2c?w=400&q=80" },
  { category: "婴幼儿", title: "儿童犬咬伤紧急处理", speaker: "徐医生", duration: "06:00", image: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&q=80" },
  { category: "婴幼儿", title: "小儿气管炎急性发作应对", speaker: "高医生", duration: "11:00", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" },

  // 宠物 (5)
  { category: "宠物急救", title: "宠物异物卡喉急救", speaker: "Dr. Pet", duration: "05:00", image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=400&q=80" },
  { category: "宠物急救", title: "宠物中暑、中毒过敏应对", speaker: "王兽医", duration: "10:00", image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80" },
  { category: "宠物急救", title: "猫狗伤口初步止血包扎", speaker: "陈技师", duration: "07:00", image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=400&q=80" },
  { category: "宠物急救", title: "宠物心肺复苏 (Pet CPR)", speaker: "李兽医", duration: "12:00", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80" },
  { category: "宠物急救", title: "冬季脚垫受损冻伤防护", speaker: "张护师", duration: "06:00", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80" },
];

export function AudioGuidance() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(allAudios[0]);
  const [activeTab, setActiveTab] = useState("全部");

  const categories = ["全部", "成人急救", "婴幼儿", "宠物急救"];
  const filteredAudios = activeTab === "全部" ? allAudios : allAudios.filter(a => a.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-slate-900">语音指导库 ({filteredAudios.length})</h1>
          </div>
          <button className="p-2 bg-slate-100 rounded-xl text-slate-600"><ListMusic className="w-5 h-5" /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-black whitespace-nowrap transition-all ${
                activeTab === cat 
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-100" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 p-4 space-y-6 max-w-lg mx-auto w-full">
        {/* Active Player */}
        <div className="w-full space-y-6 text-center py-4 bg-white rounded-[40px] border border-slate-100 shadow-sm p-8">
           <motion.div 
             key={currentAudio.title}
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="relative aspect-square w-48 mx-auto rounded-[32px] overflow-hidden shadow-2xl shadow-purple-200 border-4 border-white"
           >
              <img src={currentAudio.image} className="w-full h-full object-cover" />
              {isPlaying && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                   <div className="flex gap-1 h-8 items-end">
                      {[1,2,3,4,5].map(i => (
                        <motion.div 
                          key={i}
                          animate={{ height: [8, 32, 12, 28, 16] }}
                          transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
                          className="w-1.5 bg-white rounded-full"
                        />
                      ))}
                   </div>
                </div>
              )}
           </motion.div>

           <div className="space-y-1">
              <span className="text-[10px] font-black text-purple-600 uppercase tracking-widest">{currentAudio.category}</span>
              <h2 className="text-lg font-black text-slate-900 line-clamp-1">{currentAudio.title}</h2>
              <p className="text-xs text-slate-400 font-bold">{currentAudio.speaker} · 专业指导</p>
           </div>

           <div className="flex items-center justify-center gap-6">
              <button className="p-3 bg-slate-100 rounded-full text-slate-400 active:scale-90 transition-transform"><SkipBack className="w-5 h-5 fill-current" /></button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 bg-purple-600 rounded-full text-white flex items-center justify-center shadow-xl shadow-purple-100 active:scale-90 transition-transform"
              >
                {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-0.5" />}
              </button>
              <button className="p-3 bg-slate-100 rounded-full text-slate-400 active:scale-90 transition-transform"><SkipForward className="w-5 h-5 fill-current" /></button>
           </div>
        </div>

        {/* Playlist */}
        <div className="space-y-3 pb-8">
           <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">播放列表</h4>
           <div className="flex flex-col gap-2">
              <AnimatePresence mode="popLayout">
                {filteredAudios.map((audio, idx) => (
                   <motion.button 
                     key={audio.title}
                     layout
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     onClick={() => { setCurrentAudio(audio); setIsPlaying(true); }}
                     className={`flex items-center gap-4 p-4 rounded-[24px] transition-all ${currentAudio.title === audio.title ? 'bg-purple-50 border-purple-100 border shadow-sm' : 'bg-white border-slate-50 border hover:bg-slate-50'}`}
                   >
                      <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 relative">
                         <img src={audio.image} className="w-full h-full object-cover" />
                         {currentAudio.title === audio.title && isPlaying && <div className="absolute inset-0 bg-purple-600/20 flex items-center justify-center"><Pause className="w-4 h-4 text-white fill-current" /></div>}
                      </div>
                      <div className="flex-1 text-left min-w-0">
                         <h5 className={`text-sm font-black truncate ${currentAudio.title === audio.title ? 'text-purple-700' : 'text-slate-900'}`}>{audio.title}</h5>
                         <p className="text-[10px] font-bold text-slate-400">{audio.speaker} · {audio.duration}</p>
                      </div>
                      <span className="text-[10px] font-black text-slate-300">{audio.duration}</span>
                   </motion.button>
                ))}
              </AnimatePresence>
           </div>
        </div>
      </main>
    </div>
  );
}
