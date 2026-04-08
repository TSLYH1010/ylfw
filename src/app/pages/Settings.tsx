import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  User, 
  Users, 
  Smartphone, 
  Type, 
  Volume2, 
  Bell, 
  History, 
  ShieldCheck, 
  ChevronRight, 
  LogOut,
  Plus,
  VolumeX,
  Zap
} from "lucide-react";
import { toast } from "sonner";

export function Settings() {
  const navigate = useNavigate();
  const [largeMode, setLargeMode] = useState(false);
  const [voiceMode, setVoiceMode] = useState(true);

  const toggleLargeMode = (checked: boolean) => {
    setLargeMode(checked);
    toast.success(checked ? "已开启大字体模式" : "已恢复普通字体模式", {
      description: checked ? "全站文字已增大 25%，并加粗显示。" : "已切换至标准视觉体验。",
      icon: <Type className="w-5 h-5 text-blue-600" />,
    });
  };

  const toggleVoiceMode = (checked: boolean) => {
    setVoiceMode(checked);
    if (checked) {
      toast.success("语音播报已开启", {
        description: "系统将为您朗读核心操作提示与急救指引。",
        icon: <Volume2 className="w-5 h-5 text-indigo-600" />,
      });
      // Mock voice feedback
      const utterance = new SpeechSynthesisUtterance("语音播报服务已开启，我将为您提供全程指导。");
      utterance.lang = 'zh-CN';
      window.speechSynthesis.speak(utterance);
    } else {
      toast.info("语音播报已静音");
    }
  };

  return (
    <div className={`space-y-6 pb-24 transition-all duration-300 ${largeMode ? 'text-lg' : ''}`}>
      {/* Account Header */}
      <section 
        onClick={() => navigate("/settings/profile")}
        className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all cursor-pointer active:scale-[0.98]"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
             <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">
               <User className="w-8 h-8" />
             </div>
             <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-xl' : 'text-base'}`}>张淑珍</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">138 **** 8888</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-widest">已实名</span>
           <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
        </div>
      </section>

      {/* Emergency Settings */}
      <section className="space-y-4">
        <h4 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">急救与安全</h4>
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
          <button 
            onClick={() => navigate("/settings/contacts")}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 group transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>紧急联系人</h5>
                <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">王小明 (儿子) · 管理名单</p>
              </div>
            </div>
            <Plus className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          </button>
          
          <button 
            onClick={() => navigate("/settings/trigger")}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 group transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <Smartphone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>用户与环境触发响应</h5>
                <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">摔倒检测、环境异常预警</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          </button>
        </div>
      </section>

      {/* Accessibility & Alerts */}
      <section className="space-y-4">
        <h4 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">辅助功能</h4>
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm ${largeMode ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`}>
                <Type className="w-6 h-6" />
              </div>
              <div>
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>大字体模式</h5>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">当前状态: {largeMode ? '已开启' : '普通'}</p>
              </div>
            </div>
            <button 
              onClick={() => toggleLargeMode(!largeMode)}
              className={`w-14 h-7 rounded-full transition-all relative flex items-center px-1.5 ${largeMode ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform ${largeMode ? 'translate-x-7' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm ${voiceMode ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                {voiceMode ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              </div>
              <div>
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>语音播报服务</h5>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{voiceMode ? '语音已开启' : '点击开启朗读'}</p>
              </div>
            </div>
            <button 
              onClick={() => toggleVoiceMode(!voiceMode)}
              className={`w-14 h-7 rounded-full transition-all relative flex items-center px-1.5 ${voiceMode ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform ${voiceMode ? 'translate-x-7' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <button 
            onClick={() => navigate("/settings/notifications")}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 group transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <Bell className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>消息通知中心</h5>
                <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">3条未读通知 · 体检提醒</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          </button>
        </div>
      </section>

      {/* Security & History */}
      <section className="space-y-4">
        <h4 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">数据与法理</h4>
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
          <button 
            onClick={() => navigate("/settings/logs")}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 group transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <History className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>历史报告与操作记录</h5>
                <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">近365天操作审计</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          </button>
          
          <button 
            onClick={() => navigate("/settings/privacy")}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 group transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h5 className={`font-black text-slate-900 leading-none mb-1 ${largeMode ? 'text-base' : 'text-sm'}`}>隐私协议与条款</h5>
                <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">V2.4 版本合规文档</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
          </button>
        </div>
      </section>

      {/* Logout */}
      <button 
        onClick={() => {
          toast.success("已成功退出登录");
          navigate("/login");
        }}
        className="w-full flex items-center justify-center gap-2 py-6 text-rose-600 font-black hover:bg-rose-50 transition-all rounded-[32px] border border-rose-100 mb-10 active:scale-95 shadow-lg shadow-rose-50"
      >
        <LogOut className="w-6 h-6" /> 退出当前账号
      </button>

      {/* Footer Info */}
      <div className="flex flex-col items-center gap-2 pb-10">
         <div className="flex items-center gap-2 text-slate-300 font-black text-[10px] uppercase tracking-[0.3em]">
            <Zap className="w-4 h-4 fill-current" /> Figma Make 系统驱动
         </div>
         <span className="text-[8px] font-bold text-slate-400">版本号 2.4.0 (20260401)</span>
      </div>
    </div>
  );
}
