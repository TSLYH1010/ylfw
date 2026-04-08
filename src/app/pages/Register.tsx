import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowLeft, 
  User, 
  ShieldCheck, 
  Smartphone, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";

export function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    idNumber: "",
    phone: "",
    code: ""
  });

  const nextStep = () => {
    if (step === 1 && (!formData.name || !formData.idNumber)) {
      toast.error("请完善身份信息");
      return;
    }
    if (step === 2 && !formData.phone) {
      toast.error("请输入手机号");
      return;
    }
    setStep(step + 1);
  };

  const handleFinish = () => {
    toast.success("注册成功！", {
      description: "欢迎加入社区医疗服务平台。"
    });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-6 pb-12">
      {/* Header - Just Dots now */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex gap-2">
           {[1, 2, 3].map(i => (
             <div key={i} className={`w-10 h-2 rounded-full transition-all duration-300 ${step === i ? 'bg-blue-600 w-16' : 'bg-slate-100'}`}></div>
           ))}
        </div>
      </div>

      <div className="flex-1 max-w-md mx-auto w-full space-y-10">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 leading-tight">实名身份核验</h1>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-relaxed">为保障您的医疗权益，请填写真实身份信息。</p>
              </div>

              <div className="space-y-4">
                <div className="relative group">
                   <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <User className="w-6 h-6" />
                   </div>
                   <input 
                      type="text" 
                      placeholder="您的姓名" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[28px] text-lg font-black text-slate-900 placeholder:text-slate-300 outline-none transition-all"
                   />
                </div>
                <div className="relative group">
                   <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <ShieldCheck className="w-6 h-6" />
                   </div>
                   <input 
                      type="text" 
                      placeholder="身份证号码" 
                      value={formData.idNumber}
                      onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                      className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[28px] text-lg font-black text-slate-900 placeholder:text-slate-300 outline-none transition-all uppercase"
                   />
                </div>
              </div>

              <section className="bg-blue-50 border border-blue-100 rounded-[32px] p-6 space-y-3">
                 <div className="flex items-center gap-2 text-blue-700">
                    <ShieldAlert className="w-5 h-5" />
                    <h4 className="text-sm font-black uppercase tracking-wider">数据隐私保护</h4>
                 </div>
                 <p className="text-[10px] font-bold text-blue-900/70 leading-relaxed uppercase tracking-widest">
                    您的身份证件信息将直接由国家实名认证接口核验，系统不保留任何明文记录，确保存储安全。
                 </p>
              </section>

              <button 
                onClick={nextStep}
                className="w-full py-6 bg-blue-600 text-white rounded-[28px] font-black text-xl shadow-xl shadow-blue-100 flex items-center justify-center gap-4 active:scale-95 transition-transform mt-4"
              >
                下一步 <ArrowRight className="w-7 h-7" />
              </button>
              <button 
                onClick={() => navigate("/login")}
                className="w-full py-4 text-slate-400 font-bold text-sm hover:text-blue-600 transition-colors"
              >
                已有账号？去登录
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 leading-tight">手机号绑定</h1>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-relaxed">用于账号登录、预约提醒及紧急情况联系。</p>
              </div>

              <div className="space-y-4">
                <div className="relative group">
                   <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                      <Smartphone className="w-6 h-6" />
                   </div>
                   <input 
                      type="tel" 
                      placeholder="您的手机号码" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full pl-16 pr-6 py-6 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[28px] text-lg font-black text-slate-900 placeholder:text-slate-300 outline-none transition-all"
                   />
                </div>
                <div className="flex gap-4">
                   <div className="relative flex-1 group">
                      <input 
                         type="number" 
                         placeholder="短信验证码" 
                         className="w-full px-8 py-6 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[28px] text-lg font-black text-slate-900 placeholder:text-slate-300 outline-none transition-all"
                      />
                   </div>
                   <button className="px-8 bg-slate-900 text-white font-black rounded-[28px] text-sm hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-slate-200">
                      发送
                   </button>
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                 <button 
                   onClick={() => setStep(1)}
                   className="flex-1 py-6 bg-slate-100 text-slate-600 rounded-[28px] font-black text-xl active:scale-95 transition-transform"
                 >
                   上一步
                 </button>
                 <button 
                   onClick={nextStep}
                   className="flex-[2] py-6 bg-blue-600 text-white rounded-[28px] font-black text-xl shadow-xl shadow-blue-100 flex items-center justify-center gap-4 active:scale-95 transition-transform"
                 >
                   验证并继续 <ArrowRight className="w-7 h-7" />
                 </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-10 text-center flex flex-col items-center justify-center pt-8"
            >
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center shadow-inner relative">
                 <CheckCircle2 className="w-12 h-12" />
                 <div className="absolute -inset-2 bg-emerald-100/30 rounded-[40px] animate-pulse -z-10"></div>
              </div>

              <div className="space-y-3">
                 <h1 className="text-3xl font-black text-slate-900 leading-tight">核验通过</h1>
                 <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                   张淑珍 奶奶，系统已成功与社区<br/>医疗档案同步。
                 </p>
              </div>

              <div className="w-full space-y-4">
                 <div className="bg-slate-50 rounded-[32px] p-6 text-left border border-slate-100">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
                       <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">推荐设置</h5>
                    </div>
                    <div className="space-y-4">
                       <div className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all">
                                <MessageSquare className="w-5 h-5" />
                             </div>
                             <span className="text-sm font-black text-slate-900">开启紧急通知推送</span>
                          </div>
                          <div className="w-12 h-6 bg-blue-600 rounded-full flex items-center px-1 shadow-inner">
                             <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                          </div>
                       </div>
                       <div className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                                <ShieldCheck className="w-5 h-5" />
                             </div>
                             <span className="text-sm font-black text-slate-900">开启生物识别登录</span>
                          </div>
                          <div className="w-12 h-6 bg-slate-200 rounded-full flex items-center px-1">
                             <div className="w-4 h-4 bg-white rounded-full"></div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <button 
                onClick={handleFinish}
                className="w-full py-6 bg-slate-900 text-white rounded-[28px] font-black text-xl shadow-2xl shadow-slate-200 flex items-center justify-center gap-4 active:scale-95 transition-transform"
              >
                进入系统 <ChevronRight className="w-7 h-7" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-center mt-12">
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.3em]">健康家园 · 让守护更智慧</p>
      </div>
    </div>
  );
}
