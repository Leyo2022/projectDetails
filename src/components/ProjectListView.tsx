import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutGrid, 
  List, 
  Search, 
  Plus, 
  MoreVertical, 
  ArrowUpRight, 
  Clock, 
  DollarSign, 
  Activity,
  Filter,
  ChevronRight
} from 'lucide-react';
import { CreateProjectModal } from './CreateProjectModal';

interface ProjectListItem {
  id: string;
  title: string;
  status: string;
  category: string;
  image: string;
  lead: string;
  endDate: string;
  totalBudget: string;
  usedBudget: string;
  progress: number;
  riskLevel: 'low' | 'medium' | 'high';
  createdAt: string;
}

const MOCK_PROJECTS: ProjectListItem[] = [
  {
    id: 'proj-882',
    title: '霓虹地平线 (Neon Horizon)',
    status: '拍摄中',
    category: '科幻 / 动作',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2070',
    lead: '张艺谋',
    endDate: '2026-12-25',
    totalBudget: '¥12,000,000',
    usedBudget: '¥4,200,000',
    progress: 42,
    riskLevel: 'low',
    createdAt: '2026-01-15'
  },
  {
    id: 'proj-883',
    title: '深海异兽 (Deep Sea)',
    status: '后期制作',
    category: '惊悚 / 冒险',
    image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=2070',
    lead: 'Sarah Jenkins',
    endDate: '2026-08-10',
    totalBudget: '¥10,000,000',
    usedBudget: '¥8,500,000',
    progress: 75,
    riskLevel: 'medium',
    createdAt: '2025-11-20'
  },
  {
    id: 'proj-884',
    title: '赛博迷城 (Cyber City)',
    status: '筹备中',
    category: '科幻 / 赛博朋克',
    image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?auto=format&fit=crop&q=80&w=2070',
    lead: '罗杰·狄金斯',
    endDate: '2027-05-30',
    totalBudget: '¥25,000,000',
    usedBudget: '¥1,200,000',
    progress: 15,
    riskLevel: 'high',
    createdAt: '2026-03-01'
  },
  {
    id: 'proj-885',
    title: '都市传说 (Urban Legend)',
    status: '宣发中',
    category: '悬疑 / 剧情',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=2070',
    lead: '叶锦添',
    endDate: '2026-06-15',
    totalBudget: '¥6,000,000',
    usedBudget: '¥5,800,000',
    progress: 95,
    riskLevel: 'low',
    createdAt: '2025-09-10'
  }
];

interface ProjectListViewProps {
  onSelectProject: (id: string) => void;
}

export const ProjectListView: React.FC<ProjectListViewProps> = ({ onSelectProject }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [projects, setProjects] = useState(MOCK_PROJECTS);

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = (data: any) => {
    console.log('Project Data Submitted:', data);
    
    // Simulating adding to list
    const newProject: ProjectListItem = {
      id: `proj-${Math.floor(Math.random() * 1000)}`,
      title: data.title,
      status: data.status,
      category: data.projectType,
      image: 'https://images.unsplash.com/photo-1492135191348-2023023e981d?auto=format&fit=crop&q=80&w=2070',
      lead: data.director || data.producer || '未分配',
      endDate: data.endDate || '未定',
      totalBudget: '¥0',
      usedBudget: '¥0',
      progress: 0,
      riskLevel: 'low',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setProjects(prev => [newProject, ...prev]);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold tracking-tighter mb-2">项目中心</h1>
            <p className="text-white/40 text-sm">管理您的所有影视制作项目，实时追踪进度与风险。</p>
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-white/5"
          >
            <Plus className="w-5 h-5" />
            新建项目
          </button>
        </div>

        <CreateProjectModal 
          isOpen={isCreateModalOpen} 
          onClose={() => setIsCreateModalOpen(false)} 
          onSubmit={handleCreateProject}
        />

        {/* Filters & Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-3xl backdrop-blur-xl">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input 
              type="text" 
              placeholder="搜索项目名称、类型或状态..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4" />
              筛选
            </button>
            <div className="h-8 w-px bg-white/10 mx-2" />
            <div className="flex p-1 bg-black/40 rounded-xl border border-white/5">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Display */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  whileHover={{ y: -8, scale: 1.02 }}
                  onClick={() => onSelectProject(project.id)}
                  className="group relative bg-[#0a0a0a] border border-white/5 rounded-[40px] overflow-hidden cursor-pointer hover:border-emerald-500/30 transition-all shadow-2xl aspect-video"
                >
                  {/* Full Background Image */}
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-80"
                  />
                  
                  {/* Multi-layer Gradients for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-95" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent opacity-40" />
                  
                  {/* Top Content: Category & Risk */}
                  <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                    <div className="flex flex-col gap-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-[9px] font-bold uppercase tracking-widest text-emerald-400 w-fit">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2 text-[9px] text-white/40 font-mono">
                        <Clock className="w-3 h-3" />
                        创建于 {project.createdAt}
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-md border ${
                        project.riskLevel === 'high' ? 'bg-red-500/20 border-red-500/30 text-red-400' :
                        project.riskLevel === 'medium' ? 'bg-orange-500/20 border-orange-500/30 text-orange-400' :
                        'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
                      }`}>
                        <Activity className="w-3 h-3" />
                        <span className="text-[9px] font-bold uppercase tracking-widest">
                          {project.riskLevel === 'high' ? '高风险' : project.riskLevel === 'medium' ? '中风险' : '低风险'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Content: Title, Lead, Progress, Budget, EndDate */}
                  <div className="absolute bottom-6 left-6 right-6 space-y-4">
                    <div className="flex justify-between items-end">
                      <div className="flex-1 min-w-0 pr-4">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[9px] text-white/60 font-mono uppercase tracking-widest">{project.status}</span>
                          <span className="text-white/20 mx-1">|</span>
                          <span className="text-[9px] text-white/60 font-mono uppercase tracking-widest">负责人: {project.lead}</span>
                        </div>
                        <h3 className="text-2xl font-display font-bold tracking-tighter leading-tight group-hover:text-emerald-400 transition-colors truncate">
                          {project.title}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[9px] text-white/40 uppercase font-mono tracking-widest mb-1">计划结束</div>
                        <div className="text-sm font-display font-bold text-white/90">{project.endDate}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-white/40">
                        <span>进度 {project.progress}%</span>
                        <span>{project.totalBudget} / {project.usedBudget}</span>
                      </div>
                      <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 neon-glow-green"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/[0.02] border border-white/5 rounded-[40px] overflow-hidden"
            >
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-white/20">项目名称 / 负责人</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-white/20">状态 / 类型</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-white/20">进度 / 结束日期</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-white/20">预算 (已用 / 总额)</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-white/20">风险标识</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-white/20"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProjects.map((project) => (
                    <tr 
                      key={project.id}
                      onClick={() => onSelectProject(project.id)}
                      className="group hover:bg-white/[0.03] transition-colors cursor-pointer border-b border-white/5 last:border-0"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
                            <img src={project.image} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="font-display font-bold text-base group-hover:text-emerald-400 transition-colors">{project.title}</div>
                            <div className="text-[10px] text-white/40 font-mono uppercase tracking-widest">负责人: {project.lead}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-bold uppercase tracking-widest text-white/60">
                            {project.status}
                          </span>
                          <div className="text-[9px] text-white/20 font-mono uppercase tracking-widest">{project.category}</div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-2">
                          <div className="w-32">
                            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500" style={{ width: `${project.progress}%` }} />
                            </div>
                          </div>
                          <div className="text-[9px] text-white/40 font-mono uppercase tracking-widest">截止: {project.endDate}</div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-xs font-mono text-white/60">
                          <div>{project.usedBudget}</div>
                          <div className="text-[9px] text-white/20">/ {project.totalBudget}</div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            project.riskLevel === 'high' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 
                            project.riskLevel === 'medium' ? 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]' : 
                            'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                          }`} />
                          <span className={`text-[10px] font-bold uppercase tracking-widest ${
                            project.riskLevel === 'high' ? 'text-red-400' : 
                            project.riskLevel === 'medium' ? 'text-orange-400' : 
                            'text-emerald-400'
                          }`}>
                            {project.riskLevel === 'high' ? '高风险' : project.riskLevel === 'medium' ? '中风险' : '低风险'}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="p-2 text-white/20 hover:text-white transition-colors">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
