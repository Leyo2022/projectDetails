import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Calendar, Layout, Globe, User, Users, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';
import { Project } from '../types';

interface HeroHeaderProps {
  project: Project;
  isCollapsed: boolean;
  onToggle?: () => void;
  pinnedFields?: any[];
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({ project, isCollapsed, onToggle }) => {
  return (
    <motion.div 
      initial={false}
      animate={{ height: isCollapsed ? 100 : 400 }}
      className="relative w-full overflow-hidden rounded-b-[40px] shadow-2xl z-30"
    >
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
        style={{ 
          backgroundImage: `url(${project.heroImage})`,
          filter: isCollapsed ? 'blur(8px) brightness(0.3)' : 'none'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
      </div>

      {/* Toggle Button */}
      {onToggle && (
        <button 
          onClick={onToggle}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/60 hover:text-white hover:bg-white/20 transition-all z-50"
        >
          {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      )}

      <div className={`relative h-full px-8 flex flex-col transition-all duration-500 ${isCollapsed ? 'justify-center pr-20' : 'justify-end pb-12'}`}>
        <div className={`flex items-center justify-between ${isCollapsed ? 'gap-12' : 'items-end'}`}>
          <div className="flex-1 min-w-0 flex items-center gap-8">
            <div>
              <AnimatePresence mode="wait">
                {!isCollapsed && (
                  <motion.div 
                    key="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 mb-4"
                  >
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-medium uppercase tracking-wider">
                      {project.status}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                      {project.projectType}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                      {project.businessType}
                    </span>
                    <span className="text-white/40 text-xs uppercase tracking-widest font-mono">
                      ID: {project.id}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <motion.h1 
                layout
                className={`font-display font-bold tracking-tighter transition-all duration-500 truncate ${isCollapsed ? 'text-2xl mb-0' : 'text-6xl mb-6'}`}
              >
                {project.title}
                {isCollapsed && (
                  <span className="ml-4 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] uppercase tracking-widest font-mono align-middle">
                    {project.status}
                  </span>
                )}
              </motion.h1>
            </div>

            <AnimatePresence>
              {!isCollapsed && (
                <motion.div 
                  key="details"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-8 overflow-hidden"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-end gap-1 h-8">
                      {[0.4, 0.8, 0.6, 0.9, 0.5, 0.7].map((h, i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-emerald-400 rounded-full wave-bar"
                          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">健康指数</div>
                      <div className="text-xl font-display font-bold text-emerald-400">{project.healthScore}%</div>
                    </div>
                  </div>

                  <div className="h-10 w-px bg-white/10" />

                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-white/40" />
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">拍摄进度</div>
                      <div className="text-sm font-medium">{project.schedule.progress} / {project.schedule.totalDays} 天</div>
                    </div>
                  </div>

                  <div className="h-10 w-px bg-white/10" />

                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-white/40" />
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">负责人</div>
                      <div className="text-sm font-medium">{project.owner.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-white/40" />
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">制片人</div>
                      <div className="text-sm font-medium">{project.producer.name}</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <motion.button 
              layout
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`group flex items-center gap-2 rounded-full bg-white text-black font-semibold transition-all hover:bg-emerald-400 ${isCollapsed ? 'px-4 py-2 text-sm' : 'px-6 py-3'}`}
            >
              项目画布
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.button 
              layout
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`group flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold transition-all hover:bg-white/20 ${isCollapsed ? 'px-4 py-2 text-sm' : 'px-6 py-3'}`}
            >
              制作工坊
              <Activity className="w-4 h-4 transition-transform group-hover:rotate-12" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Timeline Map Anchor */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
        <div 
          className="h-full bg-emerald-500 neon-glow-green transition-all duration-500" 
          style={{ width: `${project.schedule.progress}%` }} 
        />
      </div>
    </motion.div>
  );
};
