import React from 'react';
import { motion } from 'motion/react';
import { Brain, TrendingUp, Layers, AlertCircle, Calendar, Users, Box } from 'lucide-react';
import { Project } from '../types';

interface BentoGridProps {
  project: Project;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ project }) => {
  return (
    <div className="grid grid-cols-12 gap-6 p-8">
      {/* AI Smart Gantt - Large Widget */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="col-span-8 glass rounded-3xl p-6 min-h-[400px]"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold">AI 智能排期</h3>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            CINE-AI 已优化
          </div>
        </div>

        <div className="space-y-6">
          {project.scenes.map((scene, i) => (
            <div key={scene.id} className="group cursor-pointer">
              <div className="flex justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-white/20">#{scene.number}</span>
                  <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{scene.title}</span>
                </div>
                <span className="text-xs text-white/40 font-mono">{scene.status}</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${scene.progress}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className={`h-full ${
                    scene.status === '已完成' ? 'bg-emerald-500' : 
                    scene.status === '进行中' ? 'bg-blue-500' : 
                    scene.status === '延期' ? 'bg-red-500' : 'bg-white/10'
                  }`}
                />
              </div>
              <div className="mt-2 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-white/30 flex items-center gap-1">
                  <Layers className="w-3 h-3" /> {scene.location}
                </span>
                <span className="text-[10px] text-white/30 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> {scene.cast.join(', ')}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex gap-4">
          <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">天气风险</div>
            <div className="text-sm font-semibold text-orange-400">低 (晴朗)</div>
          </div>
          <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">演员档期</div>
            <div className="text-sm font-semibold text-emerald-400">100% 已确认</div>
          </div>
        </div>
      </motion.div>

      {/* Crew Overview - New Widget replacing Financial */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="col-span-4 glass rounded-3xl p-6"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-bold">核心主创团队</h3>
        </div>

        <div className="space-y-4">
          {project.crew.map((member, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-xs text-white/40 font-mono">{member.role}</div>
              <div className="text-sm font-bold">{member.name}</div>
            </div>
          ))}
        </div>

        <button className="mt-6 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm font-semibold">
          查看完整名单
        </button>
      </motion.div>

      {/* Asset Graph - Medium Widget */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="col-span-4 glass rounded-3xl p-6 min-h-[300px]"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
            <Box className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-bold">资产知识图谱</h3>
        </div>
        
        <div className="relative h-[180px] flex items-center justify-center">
          {/* Simulated Graph Visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center z-10">
              <span className="text-[10px] font-bold">资产库</span>
            </div>
            {project.assets.map((asset, i) => {
              const deg = (i * 360) / project.assets.length;
              return (
                <motion.div
                  key={asset.id}
                  className="absolute w-14 h-14 rounded-xl glass flex flex-col items-center justify-center p-2 text-center"
                  animate={{ 
                    x: Math.cos(deg * Math.PI / 180) * 80,
                    y: Math.sin(deg * Math.PI / 180) * 80
                  }}
                  whileHover={{ scale: 1.1, zIndex: 20 }}
                >
                  <div className={`w-1.5 h-1.5 rounded-full mb-1 ${
                    asset.status === '就绪' ? 'bg-emerald-500' : 
                    asset.status === '制作中' ? 'bg-blue-500' : 'bg-red-500'
                  }`} />
                  <span className="text-[8px] font-medium truncate w-full">{asset.name}</span>
                  <span className="text-[6px] text-white/30">{asset.type}</span>
                </motion.div>
              );
            })}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
              {project.assets.map((_, i) => {
                const deg = (i * 360) / project.assets.length;
                const x2 = 50 + Math.cos(deg * Math.PI / 180) * 35;
                const y2 = 50 + Math.sin(deg * Math.PI / 180) * 35;
                return <line key={i} x1="50%" y1="50%" x2={`${x2}%`} y2={`${y2}%`} stroke="white" strokeWidth="1" />;
              })}
            </svg>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {['道具', '特效', '演员', '场地'].map(tag => (
            <span key={tag} className="px-2 py-1 rounded-md bg-white/5 text-[10px] text-white/40 uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Risk Analysis - Small Widget */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="col-span-4 glass rounded-3xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-orange-500/20 text-orange-400">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-bold">AI 风险预测</h3>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-bold text-orange-400">进度延期风险</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              第 44 场水下拍摄需要特殊设备，目前租赁方反馈物流可能延迟 2 天。
            </p>
          </div>
        </div>
      </motion.div>

      {/* Daily Call Sheet - New Widget */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="col-span-4 glass rounded-3xl p-6 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold">今日通告单 (Call Sheet)</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-white/40">集合时间 (Call Time)</span>
              <span className="font-mono font-bold">06:00 AM</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">预计收工 (Wrap Time)</span>
              <span className="font-mono">08:00 PM</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">今日场次</span>
              <span className="font-mono">#43, #46</span>
            </div>
          </div>
        </div>

        <button className="mt-6 w-full py-3 rounded-xl bg-emerald-500 text-black font-bold text-sm hover:bg-emerald-400 transition-colors">
          查看完整通告单
        </button>
      </motion.div>
    </div>
  );
};
