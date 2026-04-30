import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Clapperboard, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  LayoutGrid, 
  List as ListIcon, 
  Kanban,
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Map,
  Settings,
  X,
  Eye,
  Trash2,
  Calendar,
  Flag,
  Cloud,
  Sun,
  Moon,
  Wind,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  ShieldAlert,
  ShieldQuestion,
  HelpCircle,
  BookOpen
} from 'lucide-react';
import { Project, Scene } from '../types';

interface ScenesViewProps {
  project: Project;
  onUpdateScenes: (scenes: Scene[]) => void;
}

type ViewMode = 'list' | 'kanban' | 'card';

interface ColumnConfig {
  id: keyof Scene | 'actions' | 'assets';
  label: string;
  visible: boolean;
  canHide: boolean;
}

export const ScenesView: React.FC<ScenesViewProps> = ({ project, onUpdateScenes }) => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [groupBy, setGroupBy] = useState<keyof Scene | 'none'>('none');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups(prev => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const groupOptions = [
    { id: 'none', label: '不分组', icon: ListIcon },
    { id: 'status', label: '制作状态', icon: Flag },
    { id: 'site', label: '内外', icon: Map },
    { id: 'timeOfDay', label: '时间', icon: Clock },
    { id: 'weather', label: '天气', icon: Cloud },
  ] as const;
  const [selectedSceneForScript, setSelectedSceneForScript] = useState<Scene | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<Scene>>({
    productionScene: '',
    scriptScene: '',
    scriptSceneName: '',
    site: '内景',
    timeOfDay: '日',
    weather: '晴',
    season: '春',
    description: '',
    relatedAssetIds: [],
    status: '未开始',
    progress: 0,
  });
  
  const [columns, setColumns] = useState<ColumnConfig[]>([
    { id: 'productionScene', label: '制作场次', visible: true, canHide: false },
    { id: 'scriptScene', label: '剧本场次', visible: true, canHide: true },
    { id: 'scriptSceneName', label: '剧本场景名', visible: true, canHide: false },
    { id: 'sceneAssetName', label: '场景资产名', visible: true, canHide: true },
    { id: 'levelThumbnail', label: '关卡缩略图', visible: false, canHide: true },
    { id: 'site', label: '内外', visible: true, canHide: true },
    { id: 'timeOfDay', label: '时间', visible: true, canHide: true },
    { id: 'weather', label: '天气', visible: true, canHide: true },
    { id: 'season', label: '季节', visible: true, canHide: true },
    { id: 'status', label: '制作状态', visible: true, canHide: false },
    { id: 'previzStatus', label: '预演状态', visible: true, canHide: true },
    { id: 'qcResult', label: 'QC 结果', visible: true, canHide: true },
    { id: 'description', label: '制作描述', visible: false, canHide: true },
    { id: 'scriptContent', label: '剧本内容', visible: false, canHide: true },
    { id: 'assets', label: '关联资产', visible: true, canHide: true },
    { id: 'actions', label: '操作', visible: true, canHide: false },
  ]);

  const filteredScenes = project.scenes.filter(scene => {
    const matchesSearch = 
      scene.productionScene.toLowerCase().includes(searchQuery.toLowerCase()) || 
      scene.scriptSceneName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scene.sceneAssetName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const groupedScenes = groupBy === 'none' 
    ? { '所有场次': filteredScenes }
    : filteredScenes.reduce((acc, scene) => {
        const val = String(scene[groupBy] || '未定');
        if (!acc[val]) acc[val] = [];
        acc[val].push(scene);
        return acc;
      }, {} as Record<string, Scene[]>);

  const getStatusColor = (status: Scene['status']) => {
    switch (status) {
      case '完成': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case '处理中': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case '审核中': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case '未开始': return 'text-white/40 bg-white/5 border-white/10';
      case '停止': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-white/20 bg-white/5 border-white/5';
    }
  };

  const getQCStyle = (qc: Scene['qcResult']) => {
    switch (qc) {
      case 'Pass': return { icon: ShieldCheck, color: 'text-emerald-500' };
      case 'Fail': return { icon: ShieldAlert, color: 'text-red-500' };
      default: return { icon: ShieldQuestion, color: 'text-white/30' };
    }
  };

  const renderListView = () => (
    <motion.div 
      key="list"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-[32px] border border-white/5 overflow-hidden bg-white/[0.02] backdrop-blur-sm shadow-2xl"
    >
      <div className="overflow-x-auto overflow-y-visible">
        <table className="w-full text-left border-collapse min-w-[1600px]">
          <thead>
            <tr className="bg-white/5 border-b border-white/5">
              {columns.filter(c => c.visible).map(col => (
                <th key={col.id} className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {(Object.entries(groupedScenes) as [string, Scene[]][]).map(([groupName, scenes]) => (
              <React.Fragment key={groupName}>
                {groupBy !== 'none' && (
                  <tr 
                    className="bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors cursor-pointer border-y border-white/5"
                    onClick={() => toggleGroup(groupName)}
                  >
                    <td colSpan={columns.filter(c => c.visible).length} className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={{ rotate: collapsedGroups[groupName] ? -90 : 0 }}
                        >
                          <ChevronDown className="w-3.5 h-3.5 text-emerald-400" />
                        </motion.div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-emerald-400/80">{groupName}</h3>
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/40" />
                        <span className="text-[10px] font-mono text-white/20">{scenes.length} 场场次</span>
                      </div>
                    </td>
                  </tr>
                )}
                {!collapsedGroups[groupName] && scenes.map((scene) => (
                  <tr 
                    key={scene.id} 
                    className="group hover:bg-white/[0.03] transition-all cursor-pointer"
                  >
                    {columns.filter(c => c.visible).map(col => (
                      <td key={col.id} className="px-6 py-4">
                        {col.id === 'productionScene' && (
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 bg-white/5 shrink-0">
                              <img src={scene.thumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <span className="text-sm font-bold font-mono text-white/90 uppercase tracking-tight group-hover:text-emerald-400 transition-colors">
                              {scene.productionScene}
                            </span>
                          </div>
                        )}
                        {col.id === 'scriptScene' && <span className="text-sm font-mono text-white/40">#{scene.scriptScene}</span>}
                        {col.id === 'scriptSceneName' && (
                          <div className="flex items-center gap-2 group/name" onClick={(e) => { e.stopPropagation(); setSelectedSceneForScript(scene); }}>
                            <div className="max-w-[200px] truncate">
                              <span className="text-sm text-white/80 font-medium group-hover/name:text-emerald-400 transition-colors">{scene.scriptSceneName}</span>
                            </div>
                            <BookOpen className="w-3.5 h-3.5 text-white/20 group-hover/name:text-emerald-400 transition-all opacity-0 group-hover:opacity-100" />
                          </div>
                        )}
                        {col.id === 'sceneAssetName' && (
                          <div className="flex items-center gap-2 text-xs text-white/40">
                             <Map className="w-3 h-3 text-emerald-400/40" />
                             {scene.sceneAssetName}
                          </div>
                        )}
                        {col.id === 'levelThumbnail' && (
                          <div className="w-12 h-8 rounded-lg overflow-hidden border border-white/10 bg-white/5 shrink-0">
                            {scene.levelThumbnail ? (
                              <img src={scene.levelThumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[8px] text-white/10 font-mono italic">NO_LEVEL</div>
                            )}
                          </div>
                        )}
                        {col.id === 'site' && (
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${scene.site === '内景' ? 'text-purple-400 bg-purple-400/10' : 'text-orange-400 bg-orange-400/10'}`}>
                            {scene.site}
                          </span>
                        )}
                        {col.id === 'timeOfDay' && (
                          <div className="flex items-center gap-1.5 text-xs text-white/60">
                            {scene.timeOfDay === '日' ? <Sun className="w-3 h-3 text-amber-400" /> : <Moon className="w-3 h-3 text-blue-400" />}
                            {scene.timeOfDay}
                          </div>
                        )}
                        {col.id === 'weather' && <span className="text-xs text-white/40">{scene.weather || '-'}</span>}
                        {col.id === 'season' && <span className="text-xs text-white/40">{scene.season || '-'}</span>}
                        {col.id === 'status' && (
                          <span className={`px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border ${getStatusColor(scene.status)}`}>
                            {scene.status}
                          </span>
                        )}
                        {col.id === 'previzStatus' && <span className="text-xs text-white/40 font-mono italic">{scene.previzStatus || '-'}</span>}
                        {col.id === 'qcResult' && (
                          <div className="flex items-center gap-2">
                             {(() => {
                               const style = getQCStyle(scene.qcResult);
                               return <style.icon className={`w-4 h-4 ${style.color}`} />;
                             })()}
                             <span className={`text-[10px] font-bold ${getQCStyle(scene.qcResult).color}`}>{scene.qcResult}</span>
                          </div>
                        )}
                        {col.id === 'description' && (
                          <div className="max-w-[150px] truncate" title={scene.description}>
                            <span className="text-[10px] text-white/40 italic">{scene.description}</span>
                          </div>
                        )}
                        {col.id === 'scriptContent' && (
                          <div className="max-w-[150px] truncate" title={scene.scriptContent}>
                            <span className="text-[10px] text-white/40 italic">{scene.scriptContent || '-'}</span>
                          </div>
                        )}
                        {col.id === 'assets' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); navigate('/assets'); }}
                            className="p-2 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-white/40 hover:text-emerald-400 transition-all border border-white/5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {col.id === 'actions' && (
                          <div className="flex items-center gap-1">
                            <button className="p-2 text-white/20 hover:text-white transition-colors"><Settings className="w-4 h-4" /></button>
                            <button className="p-2 text-white/20 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  const renderCardView = () => (
    <motion.div 
      key="card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-12"
    >
      {(Object.entries(groupedScenes) as [string, Scene[]][]).map(([groupName, scenes]) => (
        <div key={groupName} className="space-y-6">
          {groupBy !== 'none' && (
            <div 
              className="flex items-center justify-between px-4 group/header cursor-pointer"
              onClick={() => toggleGroup(groupName)}
            >
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg bg-white/5 transition-all ${collapsedGroups[groupName] ? '-rotate-90' : ''}`}>
                  <ChevronDown className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase tracking-tight text-white/80 group-hover/header:text-emerald-400 transition-colors">{groupName}</h3>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-white/40 tracking-widest">{scenes.length} BUNDLES</span>
              </div>
              <div className="h-px flex-1 bg-white/5 mx-6" />
            </div>
          )}
          
          <AnimatePresence>
            {!collapsedGroups[groupName] && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {scenes.map((scene) => (
                    <motion.div
                      key={scene.id}
                      className="glass rounded-[32px] border border-white/5 group hover:border-emerald-500/30 transition-all overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-video overflow-hidden bg-white/5">
                        <img 
                          src={scene.previewUrl || scene.thumbnail} 
                          alt={scene.scriptSceneName} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        {scene.levelThumbnail && (
                          <div className="absolute top-4 right-4 w-16 h-10 rounded-lg overflow-hidden border border-white/20 shadow-xl z-20">
                            <img src={scene.levelThumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            <div className="absolute inset-0 bg-black/20" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className={`px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border backdrop-blur-md ${getStatusColor(scene.status)}`}>
                            {scene.status}
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 flex flex-col">
                           <span className="text-[10px] font-mono text-white/40 mb-1">#{scene.scriptScene} &rarr; {scene.productionScene}</span>
                           <div 
                             className="flex items-center gap-2 cursor-pointer group/title"
                             onClick={() => setSelectedSceneForScript(scene)}
                           >
                             <h4 className="text-sm font-bold text-white uppercase tracking-tight truncate max-w-[200px] group-hover/title:text-emerald-400 transition-colors">
                               {scene.scriptSceneName}
                             </h4>
                             <BookOpen className="w-3.5 h-3.5 text-white/40 group-hover/title:text-emerald-400 transition-all" />
                           </div>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <div className="space-y-3 flex-1 mb-6">
                          <div className="flex items-center justify-between text-[10px]">
                             <span className="text-white/20 uppercase font-bold tracking-widest italic">场景资产</span>
                             <span className="text-white/60 truncate max-w-[120px]">{scene.sceneAssetName}</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px]">
                             <span className="text-white/20 uppercase font-bold tracking-widest italic">环境信息</span>
                             <span className="text-white/60">{scene.site} / {scene.timeOfDay} / {scene.weather}</span>
                          </div>
                          <div className="h-px bg-white/5" />
                          <p className="text-[10px] text-white/40 leading-relaxed line-clamp-2 italic">
                            {scene.description}
                          </p>
                        </div>

                        <div className="flex gap-2">
                           <button className="flex-1 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-bold text-white/40 hover:text-white transition-all uppercase tracking-widest">
                              详情
                           </button>
                           <button 
                             onClick={() => navigate('/assets')}
                             className="px-4 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all border border-emerald-500/20"
                           >
                             <ExternalLink className="w-3.5 h-3.5" />
                           </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </motion.div>
  );

  const renderKanbanView = () => {
    // If grouped by none, default to status for Kanban
    const actualGroups = (groupBy === 'none' 
      ? { '未开始': [], '处理中': [], '审核中': [], '完成': [], '停止': [], ...groupedScenes }
      : groupedScenes) as Record<string, Scene[]>;

    // Preserve order for specific fields
    const groupKeys = groupBy === 'none' || groupBy === 'status'
      ? ['未开始', '处理中', '审核中', '完成', '停止']
      : Object.keys(actualGroups);

    return (
      <motion.div 
        key="kanban"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="flex gap-6 overflow-x-auto pb-6 h-[calc(100vh-280px)]"
      >
        {groupKeys.map(groupName => {
          const scenes = (actualGroups[groupName] || []) as Scene[];
          return (
            <div key={groupName} className="flex flex-col min-w-[320px] max-w-[320px]">
              <div className="flex items-center justify-between mb-4 px-2">
                 <div className="flex items-center gap-3">
                    <h3 className="text-xs font-black uppercase tracking-widest text-white/30 truncate max-w-[150px]">{groupName}</h3>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] font-mono text-white/20">
                      {scenes.length}
                    </span>
                 </div>
                 <button className="p-1 hover:bg-white/5 rounded text-white/20"><Plus className="w-4 h-4" /></button>
              </div>
              
              <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                {scenes.map(scene => (
                  <div 
                    key={scene.id} 
                    className="bg-white/[0.03] border border-white/5 rounded-2xl p-5 hover:border-emerald-500/30 transition-all cursor-pointer group relative overflow-hidden"
                  >
                     <div className="flex items-center justify-between mb-4">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-mono text-white/20">#{scene.scriptScene}</span>
                          <span className="text-[11px] font-bold text-white uppercase tracking-tight">{scene.productionScene}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={(e) => { e.stopPropagation(); navigate('/assets'); }}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-white/20 hover:text-emerald-400 transition-all border border-white/5"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </button>
                          {scene.qcResult === 'Pass' && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                          {scene.qcResult === 'Fail' && <ShieldAlert className="w-4 h-4 text-red-500" />}
                        </div>
                     </div>
                     
                     <div 
                       className="flex items-center justify-between gap-2 mb-4 cursor-pointer group/title"
                       onClick={() => setSelectedSceneForScript(scene)}
                     >
                       <div className="text-xs font-medium text-white/60 group-hover/title:text-emerald-400 transition-colors uppercase tracking-tight truncate">
                         {scene.scriptSceneName}
                       </div>
                       <BookOpen className="w-3.5 h-3.5 text-white/20 group-hover/title:text-emerald-400 transition-all shrink-0" />
                     </div>
                     
                     <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                        <div className="flex items-center gap-3">
                           <div className="flex items-center gap-1 text-[10px] text-white/30">
                              <Sun className="w-3 h-3" /> {scene.timeOfDay}
                           </div>
                           <div className="flex items-center gap-1 text-[10px] text-white/30">
                              <Map className="w-3 h-3" /> {scene.site}
                           </div>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="w-5 h-5 rounded-full overflow-hidden border border-white/10 bg-white/5">
                             <img src={scene.thumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                           </div>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </motion.div>
    );
  };

  const handleAddScene = () => {
    if (!formData.productionScene || !formData.scriptScene) return;

    const existingIndex = project.scenes.findIndex(s => s.scriptScene === formData.scriptScene);
    
    let updatedScenes: Scene[];
    if (existingIndex > -1) {
      updatedScenes = [...project.scenes];
      updatedScenes[existingIndex] = {
        ...updatedScenes[existingIndex],
        ...formData,
      } as Scene;
    } else {
      const newScene: Scene = {
        ...formData as Scene,
        id: `s-${Date.now()}`,
        sceneAssetName: '未命名资产',
        thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?auto=format&fit=crop&q=80&w=1000',
      };
      updatedScenes = [...project.scenes, newScene];
    }

    onUpdateScenes(updatedScenes);
    setIsAddModalOpen(false);
    setFormData({
      productionScene: '',
      scriptScene: '',
      scriptSceneName: '',
      site: '内景',
      timeOfDay: '日',
      weather: '晴',
      season: '春',
      description: '',
      relatedAssetIds: [],
      status: '未开始',
      progress: 0,
    });
  };

  const unmappedScriptScenes = project.scenes.filter(s => s.scriptScene && !s.productionScene);

  return (
    <div className="p-8 space-y-8">
      {/* Warning Banner */}
      <AnimatePresence>
        {unmappedScriptScenes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5" />
                <div className="text-sm font-medium">
                  项目当前有 <span className="font-black underline mx-1">{unmappedScriptScenes.length}</span> 个剧本场次尚未关联制作场次，请及时查漏补缺。
                </div>
              </div>
              <button 
                onClick={() => setSearchQuery('unmapped_dummy_logic')} // Just a placeholder for future filter
                className="px-4 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-[10px] font-bold uppercase tracking-widest transition-all"
              >
                立即处理
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header & Controls */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-display font-bold uppercase tracking-tighter">场次清单管理</h2>
            <div className="h-8 w-px bg-white/10" />
            
            <div className="flex items-center gap-2">
              <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/5 h-10 items-center">
                {(['list', 'kanban', 'card'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${viewMode === mode ? 'bg-white text-black' : 'text-white/20 hover:text-white/40'}`}
                  >
                    {mode === 'list' && <ListIcon className="w-3.5 h-3.5" />}
                    {mode === 'kanban' && <Kanban className="w-3.5 h-3.5" />}
                    {mode === 'card' && <LayoutGrid className="w-3.5 h-3.5" />}
                    <span className="text-[10px] font-bold uppercase tracking-widest">{mode === 'list' ? '列表' : mode === 'kanban' ? '看板' : '卡片'}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/5 h-10 items-center ml-2">
                <div className="px-2 text-[10px] font-bold text-white/20 uppercase tracking-widest font-mono">组</div>
                {groupOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setGroupBy(option.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${groupBy === option.id ? 'bg-emerald-500 text-black' : 'text-white/20 hover:text-white/40'}`}
                    title={`按${option.label}分组`}
                  >
                    <option.icon className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest hidden lg:inline">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black text-xs font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-white/5 uppercase tracking-widest"
            >
              <Plus className="w-4 h-4" />
              新增制作场次
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索制作场次、剧本场景名、资产名..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors placeholder:text-white/20 font-medium"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
            <Filter className="w-4 h-4" />
            全域过滤器
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {viewMode === 'list' && renderListView()}
        {viewMode === 'card' && renderCardView()}
        {viewMode === 'kanban' && renderKanbanView()}
      </AnimatePresence>

      {/* Add Scene Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[500px] bg-[#1a1a1a] border border-white/10 rounded-[24px] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">新增场次</h3>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/5 text-white/20 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                {/* Production Scene Name */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 flex items-center gap-1 w-24 shrink-0">
                    场名称 <HelpCircle className="w-3.5 h-3.5 text-white/20" /> <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text"
                    value={formData.productionScene}
                    onChange={(e) => setFormData(prev => ({ ...prev, productionScene: e.target.value }))}
                    placeholder="请输入场次名称"
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-white/20 placeholder:text-white/10 text-white"
                  />
                </div>

                {/* Script Scene Association (Required) */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 w-24 shrink-0 flex items-center gap-1">
                    剧本场次 <span className="text-red-500">*</span>
                  </label>
                  <div className="flex-1 relative">
                    <select
                      value={formData.scriptScene}
                      onChange={(e) => {
                        const selected = project.scenes.find(s => s.scriptScene === e.target.value);
                        setFormData(prev => ({ 
                          ...prev, 
                          scriptScene: e.target.value,
                          scriptSceneName: selected?.scriptSceneName || ''
                        }));
                      }}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-white/20 appearance-none text-white"
                    >
                      <option value="" className="bg-[#1a1a1a]">请选择剧本场次</option>
                      {project.scenes.map(s => (
                        <option key={s.id} value={s.scriptScene} className="bg-[#1a1a1a]">
                          {s.scriptScene} - {s.scriptSceneName}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                  </div>
                </div>

                {/* Related Assets */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 w-24 shrink-0">关联资产</label>
                  <button className="text-sm text-purple-400 font-medium hover:underline">
                    已关联 {formData.relatedAssetIds?.length || 0} 资产
                  </button>
                </div>

                {/* Site */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 w-24 shrink-0">内外</label>
                  <div className="flex-1 relative">
                    <select
                      value={formData.site}
                      onChange={(e) => setFormData(prev => ({ ...prev, site: e.target.value as any }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-white/20 appearance-none text-white"
                    >
                      <option value="内景" className="bg-[#1a1a1a]">内</option>
                      <option value="外景" className="bg-[#1a1a1a]">外</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                  </div>
                </div>

                {/* Time of Day */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 w-24 shrink-0">时间</label>
                  <div className="flex-1 flex gap-2">
                    <div className="relative flex-1">
                      <select
                        value={formData.timeOfDay}
                        onChange={(e) => setFormData(prev => ({ ...prev, timeOfDay: e.target.value as any }))}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-white/20 appearance-none text-white"
                      >
                        <option value="日" className="bg-[#1a1a1a]">日</option>
                        <option value="夜" className="bg-[#1a1a1a]">夜</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                    </div>
                    {formData.timeOfDay === '夜' && (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/5 text-[10px] text-white/80">
                        夜 <X className="w-3 h-3 cursor-pointer" onClick={() => setFormData(prev => ({ ...prev, timeOfDay: '日' }))} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Weather */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 w-24 shrink-0">天气</label>
                  <div className="flex-1 relative">
                    <select
                      value={formData.weather}
                      onChange={(e) => setFormData(prev => ({ ...prev, weather: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-white/20 appearance-none text-white"
                    >
                      <option value="" className="bg-[#1a1a1a]">请选择</option>
                      <option value="晴" className="bg-[#1a1a1a]">晴</option>
                      <option value="阴" className="bg-[#1a1a1a]">阴</option>
                      <option value="大雨" className="bg-[#1a1a1a]">大雨</option>
                      <option value="小雨" className="bg-[#1a1a1a]">小雨</option>
                      <option value="大雪" className="bg-[#1a1a1a]">大雪</option>
                      <option value="小雪" className="bg-[#1a1a1a]">小雪</option>
                      <option value="微风" className="bg-[#1a1a1a]">微风</option>
                      <option value="狂风" className="bg-[#1a1a1a]">狂风</option>
                      <option value="薄雾" className="bg-[#1a1a1a]">薄雾</option>
                      <option value="浓雾" className="bg-[#1a1a1a]">浓雾</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                  </div>
                </div>

                {/* Season */}
                <div className="flex items-center gap-8">
                  <label className="text-sm text-white/60 w-24 shrink-0">季节</label>
                  <div className="flex-1 relative">
                    <select
                      value={formData.season}
                      onChange={(e) => setFormData(prev => ({ ...prev, season: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:border-white/20 appearance-none text-white"
                    >
                      <option value="" className="bg-[#1a1a1a]">请选择</option>
                      <option value="春" className="bg-[#1a1a1a]">春</option>
                      <option value="夏" className="bg-[#1a1a1a]">夏</option>
                      <option value="秋" className="bg-[#1a1a1a]">秋</option>
                      <option value="冬" className="bg-[#1a1a1a]">冬</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                  </div>
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-white/60">内容提示</label>
                  <textarea 
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="请输入描述"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-white/20 placeholder:text-white/10 text-white resize-none"
                  />
                </div>
              </div>

              <div className="p-8 bg-white/[0.02] border-t border-white/5 flex items-center justify-end gap-4">
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold text-white/40 hover:text-white transition-all uppercase tracking-widest"
                >
                  取消
                </button>
                <button 
                  onClick={handleAddScene}
                  disabled={!formData.productionScene || !formData.scriptScene}
                  className={`px-10 py-2.5 rounded-xl text-sm font-bold transition-all uppercase tracking-widest shadow-xl ${
                    formData.productionScene && formData.scriptScene 
                    ? 'bg-purple-500 text-white hover:bg-purple-400 shadow-purple-500/20' 
                    : 'bg-white/5 text-white/20 cursor-not-allowed'
                  }`}
                >
                  保存
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Script Preview Modal */}
      <AnimatePresence>
        {selectedSceneForScript && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSceneForScript(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[80vh]"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-1">
                      剧本场次 #{selectedSceneForScript.scriptScene} | {selectedSceneForScript.productionScene}
                    </div>
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                      {selectedSceneForScript.scriptSceneName}
                    </h3>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedSceneForScript(null)}
                  className="p-2 rounded-xl hover:bg-white/5 text-white/20 hover:text-white transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 bg-[#0d0d0d]">
                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-white/40 font-mono uppercase">SCRIPT_CONTENT</span>
                    <div className="h-px flex-1 bg-white/5" />
                  </div>
                  <p className="text-white/80 leading-relaxed font-serif text-lg whitespace-pre-wrap">
                    {selectedSceneForScript.scriptContent || "暂无剧本详细内容。"}
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest mb-2 font-mono">SITE</div>
                    <div className="text-sm font-bold text-white/60">{selectedSceneForScript.site}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest mb-2 font-mono">TIME</div>
                    <div className="text-sm font-bold text-white/60">{selectedSceneForScript.timeOfDay}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest mb-2 font-mono">WEATHER</div>
                    <div className="text-sm font-bold text-white/60">{selectedSceneForScript.weather || '标准'}</div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-white/[0.02] border-t border-white/5 flex justify-end">
                <button 
                  onClick={() => setSelectedSceneForScript(null)}
                  className="px-8 py-3 rounded-2xl bg-white text-black text-xs font-bold hover:bg-emerald-400 transition-colors uppercase tracking-widest"
                >
                   关闭预览
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Summary Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/5">
        {[
          { label: '总场次', value: project.scenes.length, trend: 'Total', icon: Clapperboard, color: 'text-purple-400' },
          { label: '处理中', value: project.scenes.filter(s => s.status === '处理中').length, trend: 'Active', icon: Flag, color: 'text-blue-400' },
          { label: 'QC 合格率', value: '88%', trend: 'Quality', icon: ShieldCheck, color: 'text-emerald-400' },
          { label: '预演完结', value: project.scenes.filter(s => s.previzStatus === '已完结').length, trend: 'Previz', icon: Clock, color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-[28px] p-6 border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all">
            <div>
              <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-mono mb-2">{stat.label}</div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-display font-bold tracking-tight">{stat.value}</div>
                <div className={`text-[10px] font-bold ${stat.color} opacity-40 uppercase`}>{stat.trend}</div>
              </div>
            </div>
            <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
