import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clapperboard, 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Box, 
  MessageSquare,
  Settings,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Layers,
  MonitorPlay,
  Pin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Project } from '../types';

interface SidebarProps {
  project: Project;
  activeTab: string;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  onBackToList?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  project,
  activeTab, 
  isCollapsed, 
  setIsCollapsed,
  onBackToList 
}) => {
  const navigate = useNavigate();
  const [isProjectSwitcherOpen, setIsProjectSwitcherOpen] = useState(false);

  const baseMenuItems = [
    { id: 'overview', icon: LayoutDashboard, label: '项目概览' },
    { id: 'production', icon: Clapperboard, label: '制作信息' },
    { id: 'crew', icon: Users, label: '项目成员' },
    { id: 'meetings', icon: MessageSquare, label: '会议管理' },
    { id: 'scenes', icon: Layers, label: '场次管理' },
    { id: 'assets', icon: Box, label: '资产管理', visible: project.hasAssets },
  ];

  const menuItems = baseMenuItems.filter(item => item.visible !== false);

  const handleNavigate = (id: string) => {
    if (id === 'assets' || id === 'scenes') {
      navigate(`/${id}`);
    } else {
      navigate(`/dashboard/${id}`);
    }
  };

  return (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      className="h-screen border-r border-white/5 flex flex-col py-8 px-4 fixed left-0 top-0 bg-[#050505] z-40 overflow-hidden"
    >
      {/* Project Switcher / Top-Left Section */}
      <div className="relative mb-12">
        <button 
          onClick={() => !isCollapsed && setIsProjectSwitcherOpen(!isProjectSwitcherOpen)}
          className={`flex items-center gap-3 px-2 py-2 rounded-xl transition-all w-full ${!isCollapsed && 'hover:bg-white/5'}`}
        >
          <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Clapperboard className="w-6 h-6 text-black" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 text-left min-w-0">
              <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-0.5">项目详情页</div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm tracking-tight truncate">霓虹地平线</span>
                <ChevronDown className={`w-3 h-3 text-white/20 transition-transform ${isProjectSwitcherOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>
          )}
        </button>

        <AnimatePresence>
          {isProjectSwitcherOpen && !isCollapsed && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl z-50"
            >
              <div className="text-[10px] text-white/20 uppercase font-mono tracking-widest px-3 py-2">近期项目</div>
              {['赛博迷城 (Cyber City)', '深海异兽 (Deep Sea)'].map((p) => (
                <button key={p} className="w-full text-left px-3 py-2 rounded-lg text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors truncate">
                  {p}
                </button>
              ))}
              <div className="h-px bg-white/5 my-2" />
              <button 
                onClick={() => {
                  onBackToList?.();
                  setIsProjectSwitcherOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-emerald-400 hover:bg-emerald-500/10 transition-colors flex items-center gap-2"
              >
                <Layers className="w-3 h-3" />
                返回项目列表
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Menu */}
      <div className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigate(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-white/10 text-white' 
                : 'text-white/40 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="pt-8 border-t border-white/5 space-y-2">
        <button 
          onClick={() => handleNavigate('settings')}
          className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
            activeTab === 'settings' 
              ? 'bg-white/10 text-white' 
              : 'text-white/40 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">项目设置</span>}
        </button>

        {/* Collapse Toggle */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/20 hover:text-white hover:bg-white/5 transition-all mt-4"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5 shrink-0" /> : <ChevronLeft className="w-5 h-5 shrink-0" />}
          {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">收起侧边栏</span>}
        </button>

        {!isCollapsed && (
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 mt-4">
            <div className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest mb-2">专业版方案</div>
            <p className="text-xs text-white/40 leading-relaxed">解锁 AI 剧本拆解与 3D 空间视图功能。</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

interface TopBarProps {
  pinnedFields: any[];
}

export const TopBar: React.FC<TopBarProps> = ({ pinnedFields }) => {
  const [isPinnedFieldsOpen, setIsPinnedFieldsOpen] = useState(false);

  return (
    <div className="h-20 border-b border-white/5 flex items-center justify-between px-8 sticky top-0 bg-[#050505]/80 backdrop-blur-md z-50">
      <div className="relative w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
        <input 
          type="text" 
          placeholder="搜索项目、资产或场次..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* Pinned Info Button */}
        <div className="relative">
          <button 
            onClick={() => setIsPinnedFieldsOpen(!isPinnedFieldsOpen)}
            className={`relative p-2 transition-colors rounded-xl border ${
              isPinnedFieldsOpen 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
              : 'text-white/40 hover:text-white border-transparent hover:bg-white/5'
            }`}
          >
            <Pin className="w-5 h-5" />
            {pinnedFields.length > 0 && !isPinnedFieldsOpen && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#050505]" />
            )}
          </button>

          <AnimatePresence>
            {isPinnedFieldsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-4 w-72 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl p-6 overflow-hidden z-[100]"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/20" />
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">关键制作指标置顶</h4>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono">{pinnedFields.length}</span>
                </div>

                {pinnedFields.length > 0 ? (
                  <div className="space-y-4">
                    {pinnedFields.map((field, i) => (
                      <div key={i} className="group flex flex-col gap-1 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                        <span className="text-[8px] text-white/20 uppercase tracking-widest font-mono font-bold group-hover:text-emerald-500/40 transition-colors">{field.label}</span>
                        <span className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">{field.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 flex flex-col items-center justify-center gap-3 opacity-20 text-center">
                    <Pin className="w-8 h-8 rotate-45" />
                    <p className="text-xs font-medium">暂无置顶信息<br />可在制作中点击图钉添加</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button className="relative p-2 text-white/40 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#050505]" />
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right">
            <div className="text-xs font-bold">Sarah Jenkins</div>
            <div className="text-[10px] text-white/40 uppercase font-mono">执行制片人</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 border border-white/20" />
        </div>
      </div>
    </div>
  );
};
