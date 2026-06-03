import { NavLink, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useSettingsStore } from '../store/useSettingsStore';
import { useProgressStore } from '../store/useProgressStore';

const navItems = [
  { path: '/', label: 'Dashboard', emoji: '📊' },
  { path: '/subjects', label: 'Subjects', emoji: '📚' },
  { path: '/planner', label: 'Study Planner', emoji: '📅' },
  { path: '/revisions', label: 'Revisions', emoji: '🔄' },
  { path: '/progress', label: 'Progress', emoji: '📈' },
  { path: '/readiness', label: 'Readiness', emoji: '🎯' },
  { path: '/analytics', label: 'Analytics', emoji: '🧪' },
  { path: '/achievements', label: 'Achievements', emoji: '🏆' },
  { path: '/settings', label: 'Settings', emoji: '⚙️' },
];

export const MainLayout = () => {
  const { settings } = useSettingsStore();
  const { stats } = useProgressStore();

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-500",
      settings.theme === 'dark' ? "dark bg-[#050505] text-white" : "bg-[#f8fafc] text-slate-900"
    )}>
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 glass border-r z-40 hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black font-black text-xl">S</div>
            <h1 className="text-2xl font-black tracking-tighter">StudyFlow</h1>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-primary/40 font-bold ml-11">
            Student OS
          </p>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative",
                isActive
                  ? "bg-white/10 text-white shadow-xl shadow-black/20"
                  : "text-white/40 hover:bg-white/5 hover:text-white"
              )}
            >
              <span className="text-lg group-hover:scale-110 transition-transform">{item.emoji}</span>
              <span className="font-semibold text-sm">{item.label}</span>
              <NavLinkIndicator path={item.path} />
            </NavLink>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="glass p-4 rounded-2xl border-white/5 bg-white/5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20 text-sm">
                {stats.level}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-primary/40 uppercase tracking-wider">Level {stats.level}</p>
                <p className="text-xs font-black truncate uppercase">{stats.rank}</p>
              </div>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stats.xp % 100}%` }}
                className="bg-white h-full shadow-[0_0_10px_white]"
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen relative">
        <div className="p-4 md:p-8 lg:p-12 max-w-7xl mx-auto pb-32 lg:pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={window.location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 glass border-t border-white/10 p-2 z-50 flex justify-around items-center h-16 shadow-2xl">
        {navItems.slice(0, 5).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 w-12 h-12",
              isActive ? "text-white bg-white/10 scale-110" : "text-white/40"
            )}
          >
            <span className="text-xl">{item.emoji}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

const NavLinkIndicator = ({ path }: { path: string }) => (
  <NavLink to={path}>
    {({ isActive }) => isActive ? (
      <motion.div
        layoutId="activeNavIndicator"
        className="absolute left-0 w-1 h-6 bg-white rounded-r-full shadow-[0_0_8px_white]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    ) : null}
  </NavLink>
);
