/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Sidebar, TopBar } from './components/Navigation';
import { HeroHeader } from './components/HeroHeader';
import { MediaGrid } from './components/MediaGrid';
import { ProjectMembersView } from './components/ProjectMembersView';
import { AssetsView } from './components/AssetsView';
import { ScenesView } from './components/ScenesView';
import { MeetingsView } from './components/MeetingsView';
import { ProjectSettingsView } from './components/ProjectSettingsView';
import { ProductionInfoView } from './components/ProductionInfoView';
import { AICopilot } from './components/AICopilot';
import { ProjectListView } from './components/ProjectListView';
import { MOCK_PROJECT, Project, ProjectMember } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Clapperboard, MonitorPlay, ArrowLeft, Terminal } from 'lucide-react';

export default function App() {
  const [project, setProject] = useState(MOCK_PROJECT);
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isHeroCollapsed, setIsHeroCollapsed] = useState(false);
  const [pinnedFields, setPinnedFields] = useState<any[]>([
    { label: '项目代号', value: 'NEON-2026' },
    { label: '分辨率要求', value: '4K' },
    { label: '计划交付日期', value: '2026-12-25' }
  ]);

  const updateProjectSettings = (settings: Partial<Project>) => {
    setProject(prev => ({ ...prev, ...settings }));
  };

  const togglePinField = (field: any) => {
    setPinnedFields(prev => {
      const exists = prev.find(f => f.label === field.label);
      if (exists) {
        return prev.filter(f => f.label !== field.label);
      }
      return [...prev, { label: field.label, value: field.value }];
    });
  };

  const updateMembers = (members: ProjectMember[]) => {
    setProject(prev => ({ ...prev, members }));
  };

  const updateAssets = (assets: any[]) => {
    setProject(prev => ({ ...prev, assets }));
  };

  const updateScenes = (scenes: any[]) => {
    setProject(prev => ({ ...prev, scenes }));
  };

  const currentTab = location.pathname.startsWith('/dashboard/') 
    ? location.pathname.split('/')[2] 
    : 'overview';

  return (
    <Routes>
      <Route path="/" element={<ProjectListView onSelectProject={() => navigate('/dashboard/overview')} />} />
      
      {/* Standalone Pages (Jump functionality) */}
      <Route path="/assets" element={
        <div className="min-h-screen bg-[#050505] text-white flex flex-col">
          <div className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => navigate('/dashboard/overview')}
                className="flex items-center gap-2 text-xs font-bold text-white/40 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                </div>
                返回主工作台
              </button>
              <div className="h-6 w-px bg-white/10" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                  <MonitorPlay className="w-4 h-4" />
                </div>
                <h1 className="text-xl font-display font-bold tracking-tight uppercase tracking-widest">资产管理中心 (Asset Center)</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[8px] text-white/20 uppercase font-mono tracking-widest leading-none mb-1">Status</span>
                <span className="text-[10px] text-blue-400 font-mono">WORKSPACE_ACTIVE</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-blue-400" />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
            <AssetsView project={project} onUpdateAssets={updateAssets} />
          </div>
        </div>
      } />

      <Route path="/scenes" element={
        <div className="min-h-screen bg-[#050505] text-white flex flex-col">
          <div className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => navigate('/dashboard/overview')}
                className="flex items-center gap-2 text-xs font-bold text-white/40 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                </div>
                返回主工作台
              </button>
              <div className="h-6 w-px bg-white/10" />
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Clapperboard className="w-4 h-4" />
                </div>
                <h1 className="text-xl font-display font-bold tracking-tight uppercase tracking-widest">场次管理中心 (Scene Center)</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[8px] text-white/20 uppercase font-mono tracking-widest leading-none mb-1">Status</span>
                <span className="text-[10px] text-emerald-400 font-mono">SCENE_SYNC_ACTIVE</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-0 tech-grid opacity-10 pointer-events-none" />
            <ScenesView project={project} onUpdateScenes={updateScenes} />
          </div>
        </div>
      } />

      <Route path="/dashboard/:tab" element={
        <div className="min-h-screen bg-[#050505] text-white flex">
          <Sidebar 
            project={project}
            activeTab={currentTab} 
            isCollapsed={isSidebarCollapsed}
            setIsCollapsed={setIsSidebarCollapsed}
            onBackToList={() => navigate('/')}
          />
          
          <motion.main 
            initial={false}
            animate={{ marginLeft: isSidebarCollapsed ? 80 : 256 }}
            className="flex-1 flex flex-col min-h-screen relative overflow-hidden"
          >
            <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
            <div className="absolute inset-0 scanline opacity-5 pointer-events-none" />
            <TopBar pinnedFields={pinnedFields} />
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex-1 flex flex-col"
            >
              <HeroHeader 
                project={project} 
                isCollapsed={currentTab !== 'overview'} 
                pinnedFields={pinnedFields}
                onToggle={() => {}}
              />
              
              <div className="flex-1 grid grid-cols-12 gap-0">
                <div className="col-span-12 xl:col-span-9 border-r border-white/5">
                  <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] backdrop-blur-sm sticky top-20 z-20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <h2 className="text-3xl font-display font-bold tracking-tight">
                          {currentTab === 'overview' && '项目概览'}
                          {currentTab === 'crew' && '项目成员'}
                          {currentTab === 'meetings' && '会议管理'}
                          {currentTab === 'production' && '制作信息'}
                          {currentTab === 'settings' && '项目设置'}
                        </h2>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-mono uppercase tracking-widest">
                          Live Sync
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="min-h-screen"
                    >
                      {currentTab === 'overview' && <MediaGrid project={project} pinnedFields={pinnedFields} />}
                      {currentTab === 'crew' && <ProjectMembersView project={project} onUpdateMembers={updateMembers} />}
                      {currentTab === 'meetings' && <MeetingsView project={project} />}
                      {currentTab === 'production' && <ProductionInfoView project={project} onTogglePin={togglePinField} onUpdateSettings={updateProjectSettings} pinnedFields={pinnedFields} />}
                      {currentTab === 'settings' && <ProjectSettingsView project={project} />}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="hidden xl:flex xl:col-span-3 p-8 flex-col gap-8 bg-black/20 border-l border-white/5">
                  <section className="flex-1 flex flex-col min-h-0">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-emerald-500" />
                      AI 创意副驾驶
                    </h3>
                    <div className="flex-1 min-h-0">
                      <AICopilot mode="embedded" />
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
            <AICopilot />
          </motion.main>
        </div>
      } />

      <Route path="*" element={<Navigate to="/dashboard/overview" replace />} />
    </Routes>
  );
}
