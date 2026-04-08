import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { 
  Phone, 
  MessageSquare, 
  Calendar, 
  Search, 
  ChevronRight, 
  Stethoscope, 
  User, 
  Clock, 
  ShieldCheck,
  Award,
  Video,
  Mic,
  MicOff,
  VideoOff,
  X,
  Send,
  Plus,
  ArrowLeft,
  HeartPulse,
  Syringe,
  FileText
} from "lucide-react";
import { toast } from "sonner";
import clsx from "clsx";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";
import { Drawer } from "vaul";

const doctors = [
  { id: 1, name: "张明", title: "主任医师", dept: "全科医学", rating: 4.9, experience: "15年", available: "可预约", avatar: "https://images.unsplash.com/photo-1758691462863-9e1b8a863140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBjb25zdWx0YXRpb24lMjBjb21tdW5pdHl8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: 2, name: "王芳", title: "副主任医师", dept: "儿科", rating: 4.8, experience: "12年", available: "明日可约", avatar: "https://images.unsplash.com/photo-1773227060422-ee506b865417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjBoZWFsdGglMjBjb21tdW5pdHl8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=200" },
  { id: 3, name: "李伟", title: "主治医师", dept: "心内科", rating: 4.7, experience: "8年", available: "忙碌中", avatar: "https://images.unsplash.com/photo-1597188558265-f0fb7428a243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJ1bGFuY2UlMjBlbWVyZ2VuY3klMjB2ZWhpY2xlfGVufDF8fHx8MTc3NDk2NDA4M3ww&ixlib=rb-4.1.0&q=80&w=200" },
];

export function MedicalServices() {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [isConsulting, setIsConsulting] = useState(false);
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "您好，我是张医生。请问有什么可以帮您的？", sender: "doctor", time: "10:00" }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    
    const newMessage = { id: Date.now(), text: inputMessage, sender: "user", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages([...messages, newMessage]);
    setInputMessage("");

    // Mock auto-reply
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "好的，请稍等，我正在查看您的电子病历数据。", sender: "doctor", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 1500);
  };

  const startVideoCall = () => {
    setIsVideoCall(true);
    toast.success("正在开启高清视频问诊通道...");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <section className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
           <h3 className="text-xl font-black text-slate-900 tracking-tight">智能分诊与咨询</h3>
           <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              在线医生: 24
           </div>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="搜索科室、医生或疾病咨询"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium"
          />
        </div>
      </section>

      {/* Main Service Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: MessageSquare, label: "在线问诊", sub: "图文快速咨询", color: "text-emerald-500", bg: "bg-emerald-50", onClick: () => setIsConsulting(true) },
          { icon: Video, label: "视频门诊", sub: "面对面专家诊疗", color: "text-blue-500", bg: "bg-blue-50", onClick: () => setIsConsulting(true) },
          { icon: Calendar, label: "预约挂号", sub: "提前锁定号源", color: "text-indigo-500", bg: "bg-indigo-50", onClick: () => navigate("/services/appointment") },
          { icon: Stethoscope, label: "上门医疗", sub: "康复与家庭换药", color: "text-purple-500", bg: "bg-purple-50", onClick: () => navigate("/services/home-medical") },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <button 
              key={idx} 
              onClick={item.onClick}
              className="group bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm flex flex-col items-center text-center gap-3 transition-all hover:border-blue-200 hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                <Icon className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-sm">{item.label}</h4>
                <p className="text-[10px] text-slate-400 font-bold mt-0.5">{item.sub}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Featured Service Section (Moved from Home) */}
      <section className="bg-white rounded-[32px] border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-black text-slate-900">社区健康服务</h3>
          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
             <ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> 医保定点中心
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: HeartPulse, label: "体检预约", color: "text-rose-500", bg: "bg-rose-50", to: "/services/physical-exam" },
            { icon: Syringe, label: "疫苗接种", color: "text-blue-500", bg: "bg-blue-50", to: "/services/vaccination" },
            { icon: FileText, label: "化验报告", color: "text-amber-500", bg: "bg-amber-50", to: "/services/lab-report" },
            { icon: Stethoscope, label: "家庭医生", color: "text-purple-500", bg: "bg-purple-50", to: "/services/family-doctor" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link key={idx} to={item.to} className="flex flex-col items-center gap-2 group transition-transform active:scale-90">
                <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center group-hover:shadow-lg transition-all`}>
                  <Icon className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-black text-slate-600 text-center">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Doctor Selection List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-lg font-black text-slate-900">推荐社区专家</h3>
          <button className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
            查看更多 <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex flex-col gap-5 hover:border-blue-200 transition-all group">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-lg group-hover:ring-2 ring-blue-100 transition-all">
                  <ImageWithFallback src={doctor.avatar} className="w-full h-full object-cover" />
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white ring-1 ring-emerald-100"></div>
                </div>
                <div className="flex-1">
                  <h4 className="font-black text-slate-900 text-base">{doctor.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                    {doctor.title} · <span className="text-blue-600">{doctor.dept}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1 text-[10px] font-black text-amber-500">
                      <Award className="w-3.5 h-3.5" /> {doctor.rating}
                    </div>
                    <span className="text-[10px] text-slate-300">|</span>
                    <span className="text-[10px] text-slate-400 font-bold">{doctor.experience}经验</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => { setSelectedDoctor(doctor); setIsConsulting(true); }}
                  className="flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-600 rounded-xl text-xs font-black hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" /> 问诊
                </button>
                <button 
                  onClick={() => { setSelectedDoctor(doctor); setIsConsulting(true); startVideoCall(); }}
                  className="flex items-center justify-center gap-2 py-3 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black hover:bg-emerald-600 hover:text-white transition-all active:scale-95"
                >
                  <Video className="w-4 h-4" /> 视频
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Online Consultation Drawer */}
      <Drawer.Root open={isConsulting} onOpenChange={setIsConsulting}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm" />
          <Drawer.Content className="bg-slate-50 flex flex-col rounded-t-[40px] h-[95vh] fixed bottom-0 left-0 right-0 z-[101] outline-none">
            <Drawer.Title className="sr-only">在线问诊</Drawer.Title>
            <Drawer.Description className="sr-only">与社区医生进行实时在线医疗咨询</Drawer.Description>
            {/* Header */}
            <div className="bg-white px-6 py-5 rounded-t-[40px] border-b border-slate-100 flex items-center justify-between sticky top-0 z-10 shadow-sm">
              <div className="flex items-center gap-4">
                <button onClick={() => setIsConsulting(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-all">
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm">
                    <ImageWithFallback src={selectedDoctor?.avatar || doctors[0].avatar} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-sm leading-none">{selectedDoctor?.name || "在线医生"}</h4>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-1 inline-block">正在通话 · 实时���密</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={startVideoCall} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-all">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
               {messages.map((msg) => (
                 <div key={msg.id} className={clsx("flex gap-3 max-w-[85%]", msg.sender === "user" ? "ml-auto flex-row-reverse" : "")}>
                   {msg.sender === "doctor" && (
                     <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 mt-1">
                        <ImageWithFallback src={selectedDoctor?.avatar || doctors[0].avatar} />
                     </div>
                   )}
                   <div className="flex flex-col gap-1">
                     <div className={clsx(
                       "px-4 py-3 rounded-2xl text-sm font-medium shadow-sm",
                       msg.sender === "user" 
                         ? "bg-blue-600 text-white rounded-tr-none" 
                         : "bg-white text-slate-700 rounded-tl-none border border-slate-100"
                     )}>
                       {msg.text}
                     </div>
                     <span className={clsx("text-[9px] font-bold text-slate-400", msg.sender === "user" ? "text-right" : "")}>{msg.time}</span>
                   </div>
                 </div>
               ))}
               <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white p-6 pb-10 border-t border-slate-100 flex items-center gap-4 sticky bottom-0">
               <div className="flex-1 relative">
                 <input 
                   type="text" 
                   value={inputMessage}
                   onChange={(e) => setInputMessage(e.target.value)}
                   onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(e)}
                   placeholder="请描述您的症状或问题..." 
                   className="w-full bg-slate-50 border border-slate-100 px-5 py-4 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                 />
                 <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-blue-500 transition-colors">
                    <Mic className="w-5 h-5" />
                 </button>
               </div>
               <button 
                onClick={handleSendMessage}
                className="p-4 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
               >
                 <Send className="w-6 h-6" />
               </button>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* Video Call Overlay */}
      <AnimatePresence>
        {isVideoCall && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900 z-[200] flex flex-col"
          >
             {/* Remote View */}
             <div className="absolute inset-0 grayscale-[0.3]">
                <ImageWithFallback 
                  src={selectedDoctor?.avatar || doctors[0].avatar} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             </div>

             {/* Local Self View */}
             <div className="absolute top-8 right-8 w-32 h-44 rounded-[24px] overflow-hidden border-2 border-white/20 shadow-2xl z-10">
                <div className="bg-slate-800 w-full h-full flex items-center justify-center">
                   <User className="w-12 h-12 text-slate-600" />
                </div>
                <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-black/40 backdrop-blur-md rounded-md text-[8px] text-white font-black uppercase">您</div>
             </div>

             {/* UI Controls */}
             <div className="absolute top-8 left-8 z-20">
                <button 
                 onClick={() => setIsVideoCall(false)}
                 className="p-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2 font-black text-sm uppercase tracking-widest shadow-xl"
                >
                   <X className="w-5 h-5" /> 退出视频
                </button>
             </div>

             <div className="mt-auto p-10 relative z-10 flex flex-col items-center gap-8">
                <div className="text-center text-white">
                   <h3 className="text-2xl font-black mb-2 tracking-tight">{selectedDoctor?.name || "张明医生"}</h3>
                   <div className="flex items-center justify-center gap-2">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                      <span className="text-sm font-bold opacity-80 uppercase tracking-widest">高清问诊中 04:21</span>
                   </div>
                </div>

                <div className="flex items-center gap-6">
                   <button className="w-16 h-16 bg-white/10 backdrop-blur-xl text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                      <Mic className="w-7 h-7" />
                   </button>
                   <button 
                    onClick={() => setIsVideoCall(false)}
                    className="w-20 h-20 bg-rose-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-rose-900/50 hover:bg-rose-700 active:scale-90 transition-all"
                   >
                      <X className="w-9 h-9" />
                   </button>
                   <button className="w-16 h-16 bg-white/10 backdrop-blur-xl text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                      <Video className="w-7 h-7" />
                   </button>
                </div>
                
                <div className="flex gap-4">
                   <button className="px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-full text-white/60 text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">切换摄像头</button>
                   <button className="px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-full text-white/60 text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">屏幕共享</button>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
