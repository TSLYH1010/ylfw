import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { 
  MapPin, 
  Search, 
  Navigation, 
  Phone, 
  Video, 
  Activity,
  Heart,
  Hospital,
  ShieldAlert,
  ChevronRight,
  Crosshair,
  Layers,
  Info,
  ArrowLeft,
  X,
  Footprints,
  Car,
  Bus
} from "lucide-react";
import { toast } from "sonner";
import clsx from "clsx";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";

// Mock coordinates for Beijing area
const markers = [
  { id: 1, name: "社区卫生服务中心", type: "医院", lat: 39.9042, lng: 116.4074, phone: "010-88889999", distance: "450m" },
  { id: 2, name: "1号楼大厅 AED", type: "AED", lat: 39.9052, lng: 116.4084, phone: null, distance: "120m" },
  { id: 3, name: "中心公园西侧 AED", type: "AED", lat: 39.9032, lng: 116.4064, phone: null, distance: "300m" },
  { id: 4, name: "博爱医院急诊室", type: "医院", lat: 39.9062, lng: 116.4054, phone: "010-66667777", distance: "1.2km" },
];

export function Emergency() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMarker, setSelectedMarker] = useState<any>(null);
  const [isRouteMode, setIsRouteMode] = useState(false);
  const [transportMode, setTransportMode] = useState<"walking" | "driving" | "bus">("walking");
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const routes = {
    walking: { time: "8分钟", distance: "650米", steps: ["出门左转，沿幸福路直行200米", "在第一个红绿灯右转进入健康巷", "直行150米到达目的地（右手边）"] },
    driving: { time: "3分钟", distance: "1.2公里", steps: ["向北行驶进入幸福路", "在健康大道掉头", "目的地位于马路右侧"] },
    bus: { time: "12分钟", distance: "2站路", steps: ["步行200米至幸福路公交站", "乘坐102路公交车", "在社区卫生中心站下车"] },
  };

  const currentRoute = routes[transportMode];

  // Reset route mode when selection changes
  useEffect(() => {
    setIsRouteMode(false);
  }, [selectedMarker?.id]);

  // Simulate Map Loading
  useEffect(() => {
    const timer = setTimeout(() => setIsMapLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleCall = (number: string) => {
    toast.info(`正在拨打：${number}`);
  };

  return (
    <div className="space-y-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:space-y-0">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
      {/* Sidebar Controls (Left on Desktop) */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="搜索附近的 AED、医院或急救站"
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleCall("010-12345678")}
              className="flex flex-col items-center justify-center gap-2 py-5 px-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100 active:scale-95"
            >
              <Phone className="w-6 h-6" /> 
              <span className="text-sm">社区急救站</span>
            </button>
            <button 
              onClick={() => handleCall("120")}
              className="flex flex-col items-center justify-center gap-2 py-5 px-4 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 active:scale-95"
            >
              <ShieldAlert className="w-6 h-6" /> 
              <span className="text-sm">拨打 120</span>
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="font-black text-slate-900 text-lg px-1 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" /> 附近资源
            </h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {markers.map((res) => (
                <button 
                  key={res.id} 
                  onClick={() => setSelectedMarker(res)}
                  className={clsx(
                    "w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left",
                    selectedMarker?.id === res.id 
                      ? "bg-blue-50 border-blue-200 shadow-inner" 
                      : "bg-white border-slate-100 shadow-sm hover:border-blue-100"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={clsx(
                      "w-12 h-12 rounded-2xl flex items-center justify-center",
                      res.type === "医院" ? "bg-blue-100 text-blue-600" : "bg-red-100 text-red-600"
                    )}>
                      {res.type === "医院" ? <Hospital className="w-6 h-6" /> : <Activity className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-none mb-1.5">{res.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded uppercase">{res.type}</span>
                        <span className="text-[10px] text-slate-400 font-medium">{res.distance}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={clsx("w-5 h-5 transition-transform", selectedMarker?.id === res.id ? "rotate-90 text-blue-500" : "text-slate-300")} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Content (Right on Desktop) */}
      <div className="lg:col-span-8 space-y-6">
        <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[700px] rounded-[32px] overflow-hidden bg-slate-100 border border-slate-200 shadow-xl" ref={mapContainerRef}>
          {!isMapLoaded ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-50">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm font-bold text-slate-400">正在获取实时地图数据...</p>
            </div>
          ) : (
            <>
              {/* Mock Map Background using Unsplash image but overlaid with pins */}
              <div className="absolute inset-0 grayscale-[0.2] contrast-[1.1]">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1597188558265-f0fb7428a243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJ1bGFuY2UlMjBlbWVyZ2VuY3klMjB2ZWhpY2xlfGVufDF8fHx8MTc3NDk2NDA4M3ww&ixlib=rb-4.1.0&q=80&w=1200" 
                  className="w-full h-full object-cover opacity-80"
                />
                {/* SVG Overlay to mimic map grid/roads */}
                <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100">
                   <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.5" />
                   <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="0.5" />
                   <line x1="0" y1="20" x2="100" y2="20" stroke="white" strokeWidth="0.2" />
                   <line x1="20" y1="0" x2="20" y2="100" stroke="white" strokeWidth="0.2" />
                </svg>
              </div>

              {/* Map UI Elements */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-bold text-slate-700">高德地图 API 已集成 (模拟)</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 bg-white/90 backdrop-blur-md text-slate-600 rounded-xl shadow-lg border border-white hover:bg-white transition-all active:scale-95">
                    <Layers className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Mock Map Markers */}
              {markers.map((marker) => (
                <motion.div
                  key={marker.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  onClick={() => setSelectedMarker(marker)}
                  className="absolute cursor-pointer"
                  style={{ 
                    top: `${40 + (marker.lat - 39.9042) * 500}%`, 
                    left: `${50 + (marker.lng - 116.4074) * 800}%` 
                  }}
                >
                  <div className={clsx(
                    "flex flex-col items-center",
                    selectedMarker?.id === marker.id ? "z-20 scale-125" : "z-10"
                  )}>
                    <div className={clsx(
                      "w-8 h-8 rounded-full border-2 border-white shadow-xl flex items-center justify-center transition-all",
                      marker.type === "医院" ? "bg-blue-600 text-white" : "bg-red-600 text-white",
                      selectedMarker?.id === marker.id ? "ring-4 ring-blue-500/20 shadow-blue-500/50" : ""
                    )}>
                      {marker.type === "医院" ? <Hospital className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                    </div>
                    {selectedMarker?.id === marker.id && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 bg-white px-3 py-1.5 rounded-lg shadow-2xl border border-slate-100 whitespace-nowrap"
                      >
                        <span className="text-[10px] font-black text-slate-900">{marker.name}</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Map Controls */}
              <div className="absolute bottom-6 right-6 flex flex-col gap-3">
                <button className="p-4 bg-white text-blue-600 rounded-2xl shadow-2xl hover:bg-blue-600 hover:text-white transition-all active:scale-90">
                  <Crosshair className="w-6 h-6" />
                </button>
                <button className="p-4 bg-blue-600 text-white rounded-2xl shadow-2xl hover:bg-blue-700 transition-all active:scale-90">
                  <Navigation className="w-6 h-6" />
                </button>
              </div>

              {/* Selection Info Panel */}
              <AnimatePresence>
                {selectedMarker && (
                    <motion.div 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    layout
                    className={clsx(
                      "absolute bottom-6 left-6 bg-white/95 backdrop-blur-xl rounded-[28px] shadow-2xl border border-white flex flex-col gap-6 p-6 overflow-hidden max-h-[85%] lg:max-h-[640px]",
                      isRouteMode ? "w-[360px] lg:w-[380px]" : "w-[360px] lg:w-[480px]"
                    )}
                  >
                    {!isRouteMode ? (
                      <>
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className={clsx(
                                "w-16 h-16 rounded-2xl flex items-center justify-center",
                                selectedMarker.type === "医院" ? "bg-blue-100 text-blue-600" : "bg-red-100 text-red-600"
                              )}>
                                {selectedMarker.type === "医院" ? <Hospital className="w-8 h-8" /> : <Activity className="w-8 h-8" />}
                              </div>
                              <div>
                                <h4 className="font-black text-slate-900 text-lg leading-none mb-1">{selectedMarker.name}</h4>
                                <p className="text-xs text-slate-500 font-medium">{selectedMarker.type} · 距离您约 {selectedMarker.distance}</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => setSelectedMarker(null)}
                              className="p-2 text-slate-300 hover:text-slate-500 transition-colors"
                            >
                              <X className="w-6 h-6" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                             <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded uppercase tracking-wider">正在营业</span>
                             <span className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                                <Info className="w-3 h-3" /> 点击可查看更多门诊信息
                             </span>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-2">
                            {selectedMarker.phone && (
                              <button 
                                onClick={() => handleCall(selectedMarker.phone)}
                                className="flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
                              >
                                <Phone className="w-4 h-4" /> 立即呼叫
                              </button>
                            )}
                            <button 
                              onClick={() => setIsRouteMode(true)}
                              className={clsx(
                                "flex items-center justify-center gap-2 py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95",
                                !selectedMarker.phone && "col-span-2"
                              )}
                            >
                              <Navigation className="w-4 h-4" /> 路径规划
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
                        <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                           <div className="flex items-center gap-3">
                             <button 
                               onClick={() => setIsRouteMode(false)}
                               className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl transition-colors"
                             >
                               <ArrowLeft className="w-5 h-5" />
                             </button>
                             <div>
                               <h4 className="font-black text-slate-900 text-sm leading-none">路径规划</h4>
                               <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-tighter">至: {selectedMarker.name}</p>
                             </div>
                           </div>
                           <button 
                              onClick={() => setSelectedMarker(null)}
                              className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                           >
                             <X className="w-5 h-5" />
                           </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                           {[
                             { id: "walking", icon: Footprints, label: "步行" },
                             { id: "driving", icon: Car, label: "驾车" },
                             { id: "bus", icon: Bus, label: "公交" },
                           ].map((mode) => (
                             <button
                               key={mode.id}
                               onClick={() => setTransportMode(mode.id as any)}
                               className={clsx(
                                 "flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl border transition-all active:scale-95",
                                 transportMode === mode.id 
                                   ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100" 
                                   : "bg-white border-slate-100 text-slate-500 hover:border-blue-200"
                               )}
                             >
                               <mode.icon className="w-5 h-5" />
                               <span className="text-[10px] font-black">{mode.label}</span>
                             </button>
                           ))}
                        </div>

                        <div className="bg-slate-50 rounded-2xl p-4 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="text-2xl font-black text-slate-900 tracking-tight">{currentRoute.time}</span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{currentRoute.distance}</span>
                            </div>
                            <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg font-black text-[10px] border border-emerald-100 uppercase tracking-wider">
                              推荐路线
                            </div>
                          </div>
                          <div className="space-y-3 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                             {currentRoute.steps.map((step, idx) => (
                               <div key={idx} className="flex gap-3 items-start group">
                                 <div className="w-5 h-5 rounded-full bg-white text-slate-300 border border-slate-100 flex items-center justify-center text-[10px] font-black flex-shrink-0">
                                   {idx + 1}
                                 </div>
                                 <p className="text-xs text-slate-600 font-bold leading-relaxed">{step}</p>
                               </div>
                             ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                           <button 
                            onClick={() => selectedMarker.phone && handleCall(selectedMarker.phone)}
                            className="py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                           >
                              <Phone className="w-4 h-4" /> 联系终点
                           </button>
                           <button className="py-4 bg-blue-600 text-white rounded-2xl font-black text-xs shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2">
                              <Navigation className="w-4 h-4" /> 开始导航
                           </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
