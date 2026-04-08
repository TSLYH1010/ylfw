import { useNavigate } from "react-router";
import { ArrowLeft, User, Phone, Mail, MapPin, Calendar, ShieldCheck, Edit3 } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

export function UserProfile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-100 p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-slate-900">个人信息</h1>
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-2xl mx-auto">
        <section className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm flex flex-col items-center text-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-[32px] overflow-hidden border-4 border-white shadow-xl ring-4 ring-blue-50">
              <ImageWithFallback src="https://images.unsplash.com/photo-1773227060422-ee506b865417?w=300&q=80" />
            </div>
            <button className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg border-2 border-white">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">张淑珍</h2>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">社区认证居民 · ID: 20260401</p>
          </div>
        </section>

        <section className="bg-white rounded-[32px] border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden">
          {[
            { icon: Phone, label: "手机号码", value: "138 **** 8888", verified: true },
            { icon: Calendar, label: "出生年月", value: "1961年05月15日", verified: true },
            { icon: MapPin, label: "常住地址", value: "北京市朝阳区幸福路88号3单元602", verified: true },
            { icon: Mail, label: "电子邮箱", value: "jianguo.wang@example.com", verified: false },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                  <p className="text-sm font-bold text-slate-900">{item.value}</p>
                </div>
              </div>
              {item.verified && (
                <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest">
                  <ShieldCheck className="w-3 h-3" /> 已核实
                </div>
              )}
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h3 className="px-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">账号安全</h3>
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-4 space-y-3">
             <button className="w-full py-4 px-6 bg-slate-50 rounded-2xl text-slate-900 text-sm font-bold flex items-center justify-between">
                修改登录密码 <ShieldCheck className="w-4 h-4 text-emerald-500" />
             </button>
             <button className="w-full py-4 px-6 bg-slate-50 rounded-2xl text-slate-900 text-sm font-bold flex items-center justify-between">
                关联社交账号 <span className="text-xs text-blue-600">微信已关联</span>
             </button>
          </div>
        </section>

        <p className="text-[10px] text-center text-slate-400 font-bold px-8 leading-relaxed">
          * 以上信息同步自国家人口基础信息库，部分关键字段修改需前往街道办事处人工核验。
        </p>
      </main>
    </div>
  );
}
