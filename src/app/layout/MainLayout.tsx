import { Outlet, NavLink, useLocation, useNavigate, useMatches, Link } from "react-router";
import { 
  Home as HomeIcon, 
  ShieldAlert, 
  BookOpen, 
  PhoneCall, 
  UserCircle, 
  Settings,
  Bell,
  ArrowLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
  Plus
} from "lucide-react";
import { useState, useEffect } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

import { toast } from "sonner";

const navItems = [
  { path: "/", icon: HomeIcon, label: "首页概览" },
  { path: "/emergency", icon: ShieldAlert, label: "紧急救助" },
  { path: "/knowledge", icon: BookOpen, label: "科普教育" },
  { path: "/services", icon: PhoneCall, label: "医疗服务" },
  { path: "/profile", icon: UserCircle, label: "个人健康" },
];

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const matches = useMatches();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const breadcrumbs = matches
    .filter((match: any) => match.handle && match.handle.breadcrumb)
    .map((match: any) => ({
      label: match.handle.breadcrumb,
      path: match.pathname,
    }));

  const isHomePage = location.pathname === "/";

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-52 bg-white border-r border-slate-200 sticky top-0 h-screen z-50">
        <div className="p-6 flex items-center gap-3 border-b border-slate-50">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-slate-900 leading-none">社区医疗</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">智慧服务平台</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path));
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-200",
                  isActive 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-100 translate-x-1" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-50">
          <NavLink to="/settings" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 font-bold text-sm">
            <Settings className="w-5 h-5" /> 系统设置
          </NavLink>
          <button 
            onClick={() => {
              toast.success("已成功退出登录");
              navigate("/login");
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-2xl font-bold text-sm transition-colors mt-2"
          >
            <LogOut className="w-5 h-5" /> 退出登录
          </button>
        </div>
      </aside>

      {/* Mobile Drawer (Sidebar) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.aside 
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-white shadow-2xl z-[70] lg:hidden flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-bold">社区医疗服务</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) => clsx(
                        "flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all",
                        isActive ? "bg-blue-600 text-white shadow-xl" : "text-slate-500 hover:bg-slate-50"
                      )}
                    >
                      <Icon className="w-6 h-6" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              {/* Menu Toggle (Mobile) */}
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Back Button (Mobile/Desktop) - Only if not home and not deep pages (breadcrumb handles deep) */}
              {!isHomePage && breadcrumbs.length < 2 && (
                <button 
                  onClick={() => navigate(-1)}
                  className="p-2 bg-slate-100 text-slate-600 hover:text-blue-600 rounded-xl transition-all hover:shadow-sm flex items-center justify-center"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}

              {/* Breadcrumbs (Desktop focus) */}
              <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400">
                <Link to="/" className="hover:text-blue-600 transition-colors flex items-center gap-1">
                  <HomeIcon className="w-3.5 h-3.5" /> 首页
                </Link>
                {breadcrumbs.map((crumb, idx) => (
                  <div key={crumb.path} className="flex items-center gap-2">
                    <ChevronRight className="w-3 h-3 opacity-50" />
                    <Link 
                      to={crumb.path} 
                      className={clsx(
                        "hover:text-blue-600 transition-colors",
                        idx === breadcrumbs.length - 1 ? "text-blue-600 font-bold" : ""
                      )}
                    >
                      {crumb.label}
                    </Link>
                  </div>
                ))}
              </div>
              
              {/* Mobile Current View Indicator */}
              <div className="sm:hidden font-bold text-slate-900 truncate max-w-[150px]">
                {breadcrumbs[breadcrumbs.length - 1]?.label || "概览"}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-xs font-bold text-slate-900">张淑珍 奶奶</span>
                <span className="text-[10px] text-emerald-600 font-bold">● 健康状态: 良好</span>
              </div>
              <button className="relative p-2.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <Link to="/profile" className="w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-white hover:ring-2 hover:ring-blue-100 transition-all">
                <ImageWithFallback src="https://images.unsplash.com/photo-1773227060422-ee506b865417?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjBoZWFsdGglMjBjb21tdW5pdHl8ZW58MXx8fHwxNzc1MDA2NTM1fDA&ixlib=rb-4.1.0&q=80&w=100" />
              </Link>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-x-hidden">
          <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 min-h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Floating Quick SOS (Visible on Scroll) */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          <button 
            onClick={() => navigate("/emergency")}
            className="w-14 h-14 bg-red-600 text-white rounded-2xl shadow-2xl shadow-red-200 flex items-center justify-center hover:bg-red-700 active:scale-90 transition-all group"
          >
            <ShieldAlert className="w-7 h-7 group-hover:animate-pulse" />
          </button>
        </div>
      </div>
    </div>
  );
}
