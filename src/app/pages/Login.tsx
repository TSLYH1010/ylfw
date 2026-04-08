import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  Smartphone, 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  PhoneCall, 
  Fingerprint,
  ChevronLeft
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

export function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSendCode = () => {
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      toast.error("请输入正确的手机号");
      return;
    }
    setIsSending(true);
    setCountdown(60);
    toast.success("验证码已发送", {
      description: "请查看手机短信，验证码为：123456（模拟）"
    });
    
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsSending(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow any 11-digit phone and any 6-digit code for easier testing
    if (phone.length === 11 && code.length === 6) {
      toast.success("登录成功", {
        description: phone === "13888888888" ? "欢迎回来，张淑珍奶奶。" : "欢迎加入健康家园。"
      });
      navigate("/");
    } else {
      toast.error("信息输入不完整", {
        description: "请输入11位手机号和6位验证码（模拟码：123456）"
      });
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between p-6 pb-12">
      {/* Header / Branding */}
      <div className="w-full max-w-md pt-12 text-center space-y-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-blue-600 rounded-[28px] mx-auto flex items-center justify-center shadow-2xl shadow-blue-200"
        >
          <ShieldCheck className="w-10 h-10 text-white" />
        </motion.div>
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">健康家园</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">智慧社区医疗服务平台</p>
        </div>
      </div>

      {/* Login Form */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md space-y-8"
      >
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                <Smartphone className="w-6 h-6" />
              </div>
              <input 
                type="tel" 
                placeholder="请输入手机号" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[24px] text-lg font-black text-slate-900 placeholder:text-slate-300 outline-none transition-all"
              />
            </div>

            <div className="flex gap-3">
              <div className="relative flex-1 group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <Lock className="w-6 h-6" />
                </div>
                <input 
                  type="number" 
                  placeholder="验证码" 
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[24px] text-lg font-black text-slate-900 placeholder:text-slate-300 outline-none transition-all"
                />
              </div>
              <button 
                type="button"
                disabled={isSending || phone.length < 11}
                onClick={handleSendCode}
                className="px-6 bg-blue-50 text-blue-600 font-black rounded-[24px] text-sm hover:bg-blue-100 disabled:opacity-50 disabled:grayscale transition-all whitespace-nowrap"
              >
                {countdown > 0 ? `${countdown}s` : "获取验证码"}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-black text-xl shadow-xl shadow-blue-100 flex items-center justify-center gap-3 active:scale-95 transition-transform"
          >
            立即登录 <ArrowRight className="w-6 h-6" />
          </button>
        </form>

        <div className="flex items-center justify-between px-2">
          <button 
            onClick={() => navigate("/register")}
            className="text-sm font-black text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
          >
            新用户注册
          </button>
          <div className="flex items-center gap-4">
             <button className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-emerald-500 transition-colors">
                <Fingerprint className="w-6 h-6" />
             </button>
             <button className="text-sm font-black text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">
                遇到问题?
             </button>
          </div>
        </div>
      </motion.div>

      {/* SOS Quick Button */}
      <div className="w-full max-w-md">
        <button className="w-full flex items-center justify-between p-5 bg-rose-50 border-2 border-rose-100 rounded-[28px] group active:bg-rose-100 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-rose-200 group-active:animate-ping">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-base font-black text-rose-900 leading-none mb-1">紧急求助 SOS</h4>
              <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest">未登录状态下也可一键呼救</p>
            </div>
          </div>
          <ChevronLeft className="w-5 h-5 text-rose-300 rotate-180" />
        </button>
      </div>

      {/* Privacy Hint */}
      <p className="text-[10px] text-slate-300 font-bold text-center max-w-xs leading-relaxed uppercase tracking-widest">
        登录即代表您同意 <span className="text-slate-400 underline cursor-pointer">服务协议</span> 与 <span className="text-slate-400 underline cursor-pointer">隐私保护条款</span>
      </p>
    </div>
  );
}
