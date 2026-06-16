import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, Clock, ExternalLink } from 'lucide-react';

const courses = [
  {
    title: 'Machine Learning Specialization',
    platform: 'Coursera',
    duration: '2 Months',
    difficulty: 'Intermediate',
    match: 95
  },
  {
    title: 'Deep Learning with PyTorch',
    platform: 'Udacity',
    duration: '4 Weeks',
    difficulty: 'Advanced',
    match: 88
  },
  {
    title: 'Docker & Kubernetes for AI',
    platform: 'Udemy',
    duration: '2 Weeks',
    difficulty: 'Beginner',
    match: 82
  }
];

export default function RecommendedCourses() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass rounded-2xl p-6 lg:col-span-2"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[var(--color-primary)]/20 text-[var(--color-primary)]">
            <BookOpen size={24} />
          </div>
          <h2 className="text-xl font-bold text-white">Recommended Courses</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {courses.map((course, index) => (
          <motion.div 
            key={course.title}
            whileHover={{ y: -5 }}
            className="p-5 rounded-xl bg-white/5 border border-white/10 flex flex-col h-full hover:bg-white/10 transition-colors group cursor-pointer relative overflow-hidden"
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/0 to-[var(--color-primary)]/0 group-hover:from-[var(--color-primary)]/10 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
            
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-semibold px-2 py-1 rounded-md bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">
                {course.platform}
              </span>
              <span className="text-xs font-bold text-[var(--color-primary)] flex items-center gap-1">
                <Star size={12} fill="currentColor" /> {course.match}% Match
              </span>
            </div>
            
            <h3 className="font-bold text-white mb-2 leading-tight">{course.title}</h3>
            
            <div className="mt-auto flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Clock size={12} /> {course.duration}
              </span>
              <span className="px-2 py-0.5 rounded-full border border-white/10">
                {course.difficulty}
              </span>
            </div>
            
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
               <ExternalLink size={16} className="text-[var(--color-primary)]" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
