import { useNavigate } from "react-router";
import { ArrowLeft, Syringe, Calendar, ShieldCheck, MapPin, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function Vaccination() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 flex items-center gap-4">
        <h1 className="text-xl font-bold text-slate-900">疫苗接种</h1>
      </header>

      <main className="p-4 space-y-6">
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[40px] p-8 text-white shadow-2xl shadow-blue-200 relative overflow-hidden"
        >
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5" /> 免疫屏障
            </div>
            <h2 className="text-3xl font-black leading-tight">守护健康<br />从接种开始</h2>
            <p className="text-blue-100 text-sm opacity-90 font-medium">本月流感疫苗接种季，65岁以上老人免费</p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <Syringe className="absolute top-1/2 right-4 w-20 h-20 text-white/10 rotate-12" />
        </motion.section>

        <section className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-black text-slate-900">可选疫苗类别</h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">实时库存</span>
          </div>

          <div className="grid gap-3">
            {[
              { name: "流感疫苗 (成人)", stock: "充足", price: "¥85", free: "老人免费", color: "blue" },
              { name: "带状疱疹疫苗", stock: "缺货", price: "¥1598", free: "", color: "orange" },
              { name: "新冠疫苗 (第四针)", stock: "充足", price: "¥0", free: "全员免费", color: "emerald" },
              { name: "23价肺炎球菌疫苗", stock: "少量", price: "¥210", free: "", color: "purple" },
            ].map((vaccine, idx) => (
              <div 
                key={idx}
                className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900">{vaccine.name}</h4>
                    {vaccine.free && (
                      <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-600 text-[9px] font-black rounded uppercase">
                        {vaccine.free}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-medium">
                    <span className={vaccine.stock === '缺货' ? 'text-red-500' : 'text-slate-400'}>
                      库存: {vaccine.stock}
                    </span>
                    <span className="text-blue-600">{vaccine.price}</span>
                  </div>
                </div>
                <button 
                  disabled={vaccine.stock === '缺货'}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                    vaccine.stock === '缺货' 
                      ? 'bg-slate-100 text-slate-300' 
                      : 'bg-blue-600 text-white shadow-lg shadow-blue-100 active:scale-90'
                  }`}
                >
                  {vaccine.stock === '缺货' ? '补货中' : '立即预约'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-slate-100 space-y-4 shadow-sm">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" /> 接种点信息
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">社区卫生服务中心 2F</p>
                <p className="text-xs text-slate-500">周一至周五 08:00 - 11:30</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">接种流程说明</p>
                <p className="text-xs text-slate-500">预约登记 → 医生咨询 → 缴费接种 → 留观30分钟</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
