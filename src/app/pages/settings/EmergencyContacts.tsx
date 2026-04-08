import { useNavigate } from "react-router";
import { ArrowLeft, Users, Phone, ShieldCheck, Plus, Trash2, Heart, ShieldAlert, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const initialContacts = [
  { id: 1, name: "王小明", relationship: "儿子", phone: "139 **** 9999", priority: 1, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" },
  { id: 2, name: "陈秀芬", relationship: "妻子", phone: "138 **** 7777", priority: 2, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" },
];

export function EmergencyContacts() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState(initialContacts);

  const handleDelete = (id: number) => {
    setContacts(contacts.filter(c => c.id !== id));
    toast.success("联系人已移除");
  };

  const handleSOS = (contact: any) => {
    toast.error(`正在呼叫紧急联系人：${contact.name}`, {
      description: "对方已收到您的当前位置与求救短信。",
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">紧急联系人</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Banner Alert */}
        <div className="bg-red-50 border border-red-100 rounded-[32px] p-6 space-y-3">
          <div className="flex items-center gap-2 text-red-600">
            <ShieldAlert className="w-6 h-6" />
            <h3 className="text-sm font-black uppercase tracking-widest">SOS 直连说明</h3>
          </div>
          <p className="text-[10px] font-bold text-red-900/70 leading-relaxed">
            在您触发一键 SOS 或系统检测到异常（如摔倒）时，系统将依优先级顺序自动拨打及发送短信通知以下联系人。
          </p>
        </div>

        {/* Contact List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
             <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">联系人名单</h4>
             <span className="text-[10px] font-bold text-slate-400">上限 5 人</span>
          </div>

          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {contacts.map((contact, idx) => (
                <motion.div 
                  key={contact.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm flex items-center gap-5 hover:border-red-200 hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md ring-4 ring-slate-50 group-hover:ring-red-50 transition-all shrink-0">
                    <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                       <h5 className="text-base font-black text-slate-900">{contact.name}</h5>
                       <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[8px] font-black uppercase tracking-widest rounded-md">{contact.relationship}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-400 flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {contact.phone}</p>
                    <div className="flex items-center gap-2 pt-2">
                       <div className="flex items-center gap-1 text-[8px] font-black text-emerald-500 uppercase tracking-widest">
                          <ShieldCheck className="w-3.5 h-3.5" /> 已验证
                       </div>
                       {contact.priority === 1 && (
                         <div className="flex items-center gap-1 text-[8px] font-black text-rose-500 uppercase tracking-widest">
                            <Heart className="w-3.5 h-3.5 fill-current" /> 第一顺位
                         </div>
                       )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => handleSOS(contact)}
                      className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all active:scale-95"
                    >
                      <Phone className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(contact.id)}
                      className="p-3 bg-slate-50 text-slate-300 rounded-xl hover:bg-slate-900 hover:text-white transition-all active:scale-95"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button className="w-full py-6 border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400 font-black text-sm flex items-center justify-center gap-2 hover:border-blue-400 hover:text-blue-600 transition-all group">
               <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                  <Plus className="w-5 h-5" />
               </div>
               添加紧急联系人
            </button>
          </div>
        </section>

        {/* Global Alert Button */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-lg z-30">
           <button className="w-full bg-slate-900 text-white p-5 rounded-[28px] shadow-2xl shadow-slate-200 flex items-center justify-between group active:scale-[0.98] transition-all">
              <div className="flex items-center gap-4 text-left">
                 <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white">
                    <Phone className="w-6 h-6 animate-pulse" />
                 </div>
                 <div>
                    <h5 className="text-sm font-black text-white uppercase tracking-widest">联系社区应急小组</h5>
                    <p className="text-[10px] font-bold text-slate-400">24小时值守</p>
                 </div>
              </div>
              <ChevronRight className="w-6 h-6 text-slate-600 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </main>
    </div>
  );
}
