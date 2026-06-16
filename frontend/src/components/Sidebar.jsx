import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Briefcase, 
  BarChart2, 
  Map, 
  BookOpen, 
  Award, 
  MessageSquare, 
  TrendingUp, 
  Settings 
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Briefcase, label: 'Career Paths' },
  { icon: BarChart2, label: 'Skill Analysis' },
  { icon: Map, label: 'Learning Roadmap' },
  { icon: BookOpen, label: 'Recommended Courses' },
  { icon: Award, label: 'Certifications' },
  { icon: MessageSquare, label: 'Mock Interviews' },
  { icon: TrendingUp, label: 'Progress Tracker' },
  { icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-black/80 border-r border-white/10 glass flex flex-col pt-6 sticky top-0">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 border border-[var(--color-primary)] flex items-center justify-center neon-border-primary">
          <span className="text-[var(--color-primary)] font-bold text-xl">AI</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white neon-text-primary tracking-wider">MENTOR</h1>
          <p className="text-[10px] text-[var(--color-secondary)] uppercase tracking-widest">Agentic Platform</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                item.active 
                  ? 'bg-gradient-to-r from-[var(--color-primary)]/20 to-transparent border-l-2 border-[var(--color-primary)] text-[var(--color-primary)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={20} className={item.active ? 'drop-shadow-[0_0_8px_var(--color-primary)]' : ''} />
              <span className="font-medium text-sm">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10 mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-primary)] p-0.5">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <span className="text-sm font-bold text-white">JD</span>
            </div>
          </div>
          <div className="flex-1 text-left">
            <h3 className="text-sm font-medium text-white">John Doe</h3>
            <p className="text-xs text-gray-400">Student</p>
          </div>
        </div>
      </div>
    </div>
  );
}
