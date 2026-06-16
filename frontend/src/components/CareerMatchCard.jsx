import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';

const matches = [
  { role: 'AI Engineer', score: 92, status: 'High Match' },
  { role: 'ML Engineer', score: 89, status: 'High Match' },
  { role: 'Data Scientist', score: 84, status: 'Good Match' },
];

export default function CareerMatchCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">
            <Briefcase size={24} />
          </div>
          <h2 className="text-xl font-bold text-white">Career Matches</h2>
        </div>
        <button className="text-sm text-[var(--color-primary)] hover:underline flex items-center">
          View All <ChevronRight size={16} />
        </button>
      </div>

      <div className="space-y-4">
        {matches.map((match, index) => (
          <div key={match.role} className="relative p-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden group hover:bg-white/10 transition-colors">
            {/* Progress bar background */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[var(--color-secondary)]/10 to-[var(--color-primary)]/10 -z-10"
              style={{ width: `${match.score}%` }}
            />
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white group-hover:text-[var(--color-primary)] transition-colors">{match.role}</h3>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-[var(--color-secondary)]" />
                  {match.status}
                </p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]">
                  {match.score}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
