import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

const navItems = [
  { path: '/', label: 'Lessons', icon: '📚' },
  { path: '/real-world', label: 'Real World', icon: '🌎' },
  { path: '/quiz', label: 'Final Quiz', icon: '📝' },
];

export default function Layout() {
  const { getProgress, getLessonProgress, currentLesson } = useStore();
  const progress = getProgress();
  const lessonProgress = getLessonProgress();
  const location = useLocation();

  const isOnLessons = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-950 to-purple-950 border-b border-indigo-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <span className="text-2xl">📐</span>
              <div>
                <h1 className="text-lg font-bold text-white">Geometry 12.3</h1>
                <p className="text-xs text-indigo-300">Triangle Congruence</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => (
                <div key={item.path} className="flex items-center">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                          : 'text-indigo-200 hover:bg-indigo-800/50 hover:text-white'
                      }`
                    }
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </NavLink>
                  {index < navItems.length - 1 && (
                    <span className="text-indigo-600 mx-2">&rarr;</span>
                  )}
                </div>
              ))}
            </nav>

            {/* Standard Badge */}
            <div className="hidden lg:flex items-center gap-2 bg-indigo-900/50 px-3 py-1.5 rounded-full border border-indigo-700/50">
              <span className="text-green-400 text-xs font-semibold">FL B.E.S.T.</span>
              <span className="text-indigo-300 text-xs">MA.912.GR.1.2</span>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden px-4 pb-3 flex gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-indigo-300 bg-indigo-900/50'
                }`
              }
            >
              {item.icon} {item.label}
            </NavLink>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-indigo-950/95 backdrop-blur-sm border-t border-indigo-800/50 px-6 py-3">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-3 bg-indigo-900 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="text-right min-w-[120px]">
              <span className="text-sm font-bold text-white">{progress}%</span>
              <span className="text-sm text-indigo-400 ml-1">Complete</span>
            </div>
          </div>
          {isOnLessons && (
            <div className="flex items-center gap-2 mt-2 text-xs text-indigo-400">
              <span>Lessons: {lessonProgress.completed}/{lessonProgress.total}</span>
              <span className="text-indigo-600">|</span>
              <span>Currently on: Lesson {currentLesson + 1}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
