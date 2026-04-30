import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Box, 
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
  User,
  History,
  Layers,
  Tag,
  MonitorPlay,
  FileText,
  Activity,
  ChevronRight,
  Trash2,
  Settings,
  X,
  Check,
  ChevronDown,
  Eye,
  EyeOff
} from 'lucide-react';
import { Project, Asset } from '../types';
import { AssetModal } from './AssetModal';

interface AssetsViewProps {
  project: Project;
  onUpdateAssets: (assets: Asset[]) => void;
}

type ViewMode = 'list' | 'kanban' | 'card';

interface ColumnConfig {
  id: keyof Asset | 'actions';
  label: string;
  visible: boolean;
  canHide: boolean;
  editable: boolean;
}

export const AssetsView: React.FC<AssetsViewProps> = ({ project, onUpdateAssets }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'全部' | '角色' | '道具' | '场景' | '材质' | '数字资产'>('全部');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [isColumnConfigOpen, setIsColumnConfigOpen] = useState(false);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  const [advancedFilters, setAdvancedFilters] = useState({
    source: '',
    updateMethod: '',
    type: '',
    status: '',
    isUpdatable: '',
    createdTimeStart: '',
    createdTimeEnd: '',
    updatedTimeStart: '',
    updatedTimeEnd: '',
  });

  const [columns, setColumns] = useState<ColumnConfig[]>([
    { id: 'assetId', label: '资产标识', visible: true, canHide: false, editable: false },
    { id: 'assetCode', label: '资产编码', visible: false, canHide: true, editable: true },
    { id: 'name', label: '资产名称', visible: true, canHide: true, editable: true },
    { id: 'scriptNames', label: '剧本资产名称', visible: true, canHide: false, editable: true },
    { id: 'nicknames', label: '资产昵称', visible: true, canHide: false, editable: true },
    { id: 'productionLevel', label: '制作等级', visible: true, canHide: false, editable: true },
    { id: 'productionDifficulty', label: '制作难度', visible: true, canHide: false, editable: true },
    { id: 'type', label: '资产类型', visible: true, canHide: true, editable: false },
    { id: 'subType', label: '资产子类型', visible: false, canHide: true, editable: true },
    { id: 'status', label: '资产状态', visible: true, canHide: true, editable: false },
    { id: 'version', label: '当前版本号', visible: true, canHide: true, editable: false },
    { id: 'versionStatus', label: '版本状态', visible: false, canHide: true, editable: false },
    { id: 'currentStep', label: '制作步骤', visible: true, canHide: false, editable: true },
    { id: 'ownerId', label: '资产负责人', visible: true, canHide: true, editable: true },
    { id: 'artists', label: '制作人员', visible: true, canHide: true, editable: false },
    { id: 'totalWorkHours', label: '资产总工时', visible: true, canHide: true, editable: false },
    { id: 'plannedWorkHours', label: '计划工时', visible: true, canHide: true, editable: true },
    { id: 'tags', label: '资产标签', visible: false, canHide: true, editable: true },
    { id: 'createdAt', label: '创建时间', visible: true, canHide: true, editable: false },
    { id: 'actions', label: '操作', visible: true, canHide: false, editable: false },
  ]);

  const toggleColumn = (id: string) => {
    setColumns(prev => prev.map(col => 
      col.id === id && col.canHide ? { ...col, visible: !col.visible } : col
    ));
  };

  const handleAddAsset = () => {
    setEditingAsset(null);
    setIsModalOpen(true);
  };

  const handleEditAsset = (asset: Asset) => {
    setEditingAsset(asset);
    setIsModalOpen(true);
  };

  const handlePublishAsset = (asset: Asset) => {
    if (asset.status === '已发布') return;
    
    if (window.confirm(`确定要发布资产 "${asset.name}" 吗？这将其状态设为已发布，并生成正式版本。`)) {
      const updatedAsset: Asset = {
        ...asset,
        status: '已发布',
        versionStatus: '已发布',
        version: asset.version?.startsWith('v0') ? 'v1.0.0' : asset.version, // Simple version bump simulation
        updatedAt: new Date().toISOString().replace('T', ' ').split('.')[0]
      };
      handleSaveAsset(updatedAsset);
    }
  };

  const handleSaveAsset = (assetData: Asset) => {
    const existingIndex = project.assets.findIndex(a => a.assetId === assetData.assetId);
    let newAssets: Asset[];
    
    if (existingIndex > -1) {
      newAssets = [...project.assets];
      newAssets[existingIndex] = assetData;
    } else {
      newAssets = [assetData, ...project.assets];
    }
    
    onUpdateAssets(newAssets);
  };

  const handleDeleteAsset = (id: string) => {
    if (window.confirm('确定要弃用并删除该资产吗？此操作不可逆。')) {
      const newAssets = project.assets.filter(a => a.assetId !== id);
      onUpdateAssets(newAssets);
    }
  };

  const filteredAssets = project.assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         asset.assetId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.assetCode?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = activeFilter === '全部' || asset.type === activeFilter;
    
    // Advanced Filters
    const matchesSource = !advancedFilters.source || (advancedFilters.source === '剧本资产' ? (asset.scriptNames?.length || 0) > 0 : true);
    const matchesStatus = !advancedFilters.status || asset.status === advancedFilters.status;
    const matchesAssetType = !advancedFilters.type || asset.type === advancedFilters.type;
    
    // Time filters (simplified string comparison for mock dates)
    const matchesCreated = (!advancedFilters.createdTimeStart || asset.createdAt >= advancedFilters.createdTimeStart) &&
                          (!advancedFilters.createdTimeEnd || asset.createdAt <= advancedFilters.createdTimeEnd);
    const matchesUpdated = (!advancedFilters.updatedTimeStart || (asset.updatedAt || '') >= advancedFilters.updatedTimeStart) &&
                          (!advancedFilters.updatedTimeEnd || (asset.updatedAt || '') <= advancedFilters.updatedTimeEnd);

    return matchesSearch && matchesType && matchesSource && matchesStatus && matchesAssetType && matchesCreated && matchesUpdated;
  });

  const getStatusColor = (status: Asset['status']) => {
    switch (status) {
      case '已发布': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case '审核中': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case '修订中': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case '已弃用': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-white/40 bg-white/5 border-white/10';
    }
  };

  const getAssetIcon = (type: Asset['type']) => {
    switch (type) {
      case '角色': return User;
      case '道具': return Box;
      case '场景': return MonitorPlay;
      case '材质': return Layers;
      case '贴图': return FileText;
      default: return Box;
    }
  };

  const renderListView = () => (
    <motion.div 
      key="list"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="rounded-[32px] border border-white/5 overflow-hidden bg-white/[0.02] backdrop-blur-sm shadow-2xl overflow-x-auto"
    >
      <table className="w-full text-left border-collapse min-w-[1200px]">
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
          {filteredAssets.map((asset) => (
            <tr 
              key={asset.assetId} 
              onClick={() => handleEditAsset(asset)}
              className="group hover:bg-white/[0.03] transition-all cursor-pointer"
            >
              {columns.filter(c => c.visible).map(col => (
                <td key={col.id} className="px-6 py-4">
                  {col.id === 'assetId' && (
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 overflow-hidden relative group/thumb">
                        {asset.thumbnail ? (
                          <img src={asset.thumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : <Box className="w-4 h-4 text-white/20" />}
                      </div>
                      <span className="text-[10px] text-white/20 font-mono">{asset.assetId}</span>
                    </div>
                  )}
                  {col.id === 'assetCode' && <span className="text-xs font-mono text-white/60">{asset.assetCode}</span>}
                  {col.id === 'name' && (
                    <span className="text-sm font-bold text-white/90 truncate max-w-[150px] block group-hover:text-emerald-400 transition-colors uppercase tracking-tight">
                      {asset.name}
                    </span>
                  )}
                  {col.id === 'scriptNames' && <span className="text-xs text-white/40">{asset.scriptNames?.join(', ')}</span>}
                  {col.id === 'nicknames' && <span className="text-xs text-white/40">{asset.nicknames?.join(', ')}</span>}
                  {col.id === 'productionLevel' && (
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                      asset.productionLevel === 'S' ? 'bg-purple-500/10 text-purple-400' :
                      asset.productionLevel === 'A' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-white/5 text-white/40'
                    }`}>
                      {asset.productionLevel}
                    </span>
                  )}
                  {col.id === 'productionDifficulty' && (
                    <span className={`text-[10px] ${
                      asset.productionDifficulty === '高' ? 'text-red-400' :
                      asset.productionDifficulty === '中' ? 'text-amber-400' :
                      'text-emerald-400'
                    }`}>
                      {asset.productionDifficulty}
                    </span>
                  )}
                  {col.id === 'type' && <span className="text-xs text-white/60">{asset.type}</span>}
                  {col.id === 'subType' && <span className="text-xs text-white/40">{asset.subType}</span>}
                  {col.id === 'status' && (
                    <span className={`px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border ${getStatusColor(asset.status)}`}>
                      {asset.status}
                    </span>
                  )}
                  {col.id === 'version' && <span className="text-xs font-mono text-white/60">{asset.version || 'v0.0.0'}</span>}
                  {col.id === 'versionStatus' && <span className="text-[10px] text-white/30">{asset.versionStatus}</span>}
                  {col.id === 'currentStep' && (
                    <div className="flex items-center gap-2">
                       <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
                       <span className="text-[10px] text-emerald-400 font-medium">{asset.currentStep}</span>
                    </div>
                  )}
                  {col.id === 'ownerId' && (
                    <span className="text-xs text-white/60">
                      {project.members.find(m => m.id === asset.ownerId)?.name || '未指定'}
                    </span>
                  )}
                  {col.id === 'artists' && (
                    <div className="flex -space-x-1">
                      {asset.artists?.slice(0, 3).map((_, idx) => (
                        <div key={idx} className="w-5 h-5 rounded-full bg-white/10 border border-[#050505]" />
                      ))}
                      {(asset.artists?.length || 0) > 3 && (
                        <div className="w-5 h-5 rounded-full bg-white/5 border border-[#050505] flex items-center justify-center text-[8px] text-white/40">
                          +{(asset.artists?.length || 0) - 3}
                        </div>
                      )}
                    </div>
                  )}
                  {col.id === 'totalWorkHours' && <span className="text-xs font-mono text-white/60">{asset.totalWorkHours}h</span>}
                  {col.id === 'plannedWorkHours' && <span className="text-xs font-mono text-emerald-400/80">{asset.plannedWorkHours}h</span>}
                  {col.id === 'tags' && (
                    <div className="flex gap-1 flex-wrap">
                      {asset.tags?.slice(0, 2).map((tag, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 rounded bg-white/5 text-[8px] text-white/30">{tag}</span>
                      ))}
                    </div>
                  )}
                  {col.id === 'createdAt' && <span className="text-[10px] text-white/20 font-mono">{asset.createdAt?.split(' ')[0]}</span>}
                  {col.id === 'actions' && (
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleEditAsset(asset); }}
                        className="p-2 text-white/20 hover:text-white transition-colors"
                        title="编辑资产"
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                      {asset.status !== '已发布' && (
                         <button 
                            onClick={(e) => { e.stopPropagation(); handlePublishAsset(asset); }}
                            className="p-2 text-white/20 hover:text-emerald-400 transition-colors"
                            title="发布资产"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                      )}
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDeleteAsset(asset.assetId); }}
                        className="p-2 text-white/20 hover:text-red-500 transition-colors"
                        title="删除资产"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );

  const renderCardView = () => (
    <motion.div 
      key="card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6"
    >
      {filteredAssets.map((asset) => {
        const Icon = getAssetIcon(asset.type);
        return (
          <motion.div
            key={asset.assetId}
            className="glass rounded-[32px] border border-white/5 group hover:border-white/10 transition-all overflow-hidden flex flex-col h-full"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
              <img 
                src={asset.thumbnail || 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000'} 
                alt={asset.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className={`px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border backdrop-blur-md ${getStatusColor(asset.status)}`}>
                  {asset.status}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-white/60 bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-sm">
                  {asset.version || 'v0.0.0'}
                </span>
                <div className="flex -space-x-2">
                  {asset.artists?.slice(0, 3).map((_, idx) => (
                    <div key={idx} className="w-6 h-6 rounded-full border-2 border-[#050505] bg-white/10" />
                  ))}
                </div>
              </div>
            </div>

            <div 
              onClick={() => handleEditAsset(asset)}
              className="p-6 flex flex-col flex-1 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4 min-w-0">
                <div className="min-w-0">
                  <h4 className="text-base font-display font-bold truncate group-hover:text-emerald-400 transition-colors uppercase tracking-tight">{asset.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-white/30 font-mono tracking-tighter uppercase">{asset.assetId}</span>
                    <div className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="text-[10px] text-emerald-400 font-medium">{asset.currentStep}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-3">
                <div className="grid grid-cols-2 gap-4 text-[10px]">
                   <div className="space-y-1">
                      <span className="text-white/20 uppercase tracking-widest font-bold">负责人</span>
                      <div className="text-white/60">{project.members.find(m => m.id === asset.ownerId)?.name || '未指定'}</div>
                   </div>
                   <div className="space-y-1">
                      <span className="text-white/20 uppercase tracking-widest font-bold">制作等级</span>
                      <div className="text-white/60">{asset.productionLevel}</div>
                   </div>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex items-center justify-between text-[10px]">
                   <span className="text-white/40 uppercase tracking-widest font-bold">计划 / 实际工时</span>
                   <span className="font-mono">
                      <span className="text-emerald-400">{asset.plannedWorkHours}h</span>
                      <span className="text-white/20 mx-1">/</span>
                      <span className="text-white/60">{asset.totalWorkHours}h</span>
                   </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
                 <button 
                    onClick={() => handleEditAsset(asset)}
                    className="flex-1 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-bold text-white/40 hover:text-white transition-all uppercase tracking-widest"
                 >
                    编辑 / 详情
                 </button>
                 {asset.status !== '已发布' && (
                    <button 
                        onClick={() => handlePublishAsset(asset)}
                        className="px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-all group/pub"
                        title="发布版本"
                    >
                        <CheckCircle2 className="w-4 h-4 group-hover/pub:scale-110 transition-transform" />
                    </button>
                 )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );

  const renderKanbanView = () => {
    const statuses: Asset['status'][] = ['草稿', '审核中', '修订中', '已发布'];
    return (
      <motion.div 
        key="kanban"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="flex gap-6 overflow-x-auto pb-6 h-[calc(100vh-280px)] min-h-[500px]"
      >
        {statuses.map(status => (
          <div key={status} className="flex flex-col min-w-[320px] max-w-[320px]">
            <div className="flex items-center justify-between mb-4 px-2">
               <div className="flex items-center gap-3">
                  <h3 className="text-xs font-black uppercase tracking-widest text-white/40">{status}</h3>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[10px] font-mono text-white/20">
                    {filteredAssets.filter(a => a.status === status).length}
                  </span>
               </div>
               <button className="p-1 hover:bg-white/5 rounded text-white/20"><Plus className="w-3 h-3" /></button>
            </div>
            
            <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
              {filteredAssets.filter(a => a.status === status).map(asset => (
                <div 
                  key={asset.assetId} 
                  onClick={() => handleEditAsset(asset)}
                  className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 hover:border-emerald-500/30 transition-all cursor-pointer group"
                >
                   <div className="flex items-center gap-3 mb-4">
                      {asset.thumbnail && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 shrink-0">
                          <img src={asset.thumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate uppercase tracking-tight group-hover:text-emerald-400 transition-colors">{asset.name}</div>
                        <div className="text-[9px] text-white/20 font-mono mt-0.5">{asset.assetId}</div>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-3 text-[9px] mb-4">
                      <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                        <div className="text-white/20 uppercase font-bold mb-1 tracking-tighter">负责人</div>
                        <div className="text-white/60 truncate">{project.members.find(m => m.id === asset.ownerId)?.name}</div>
                      </div>
                      <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                        <div className="text-white/20 uppercase font-bold mb-1 tracking-tighter">当前步骤</div>
                        <div className="text-emerald-400/60 truncate font-medium">{asset.currentStep}</div>
                      </div>
                   </div>

                   <div className="flex items-center justify-between">
                      <div className="flex -space-x-1">
                        {asset.artists?.slice(0, 2).map((_, i) => (
                           <div key={i} className="w-4 h-4 rounded-full border border-[#050505] bg-white/10" />
                        ))}
                      </div>
                      <div className="flex items-center gap-1">
                         {asset.status !== '已发布' && (
                            <button 
                               onClick={(e) => { e.stopPropagation(); handlePublishAsset(asset); }}
                               className="p-1 px-2 rounded-lg bg-emerald-500/10 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"
                               title="快速发布"
                            >
                               <Check className="w-3 h-3" />
                            </button>
                         )}
                         <div className="text-[9px] font-mono text-white/20 bg-white/5 px-1.5 py-0.5 rounded">{asset.version || 'v1.0'}</div>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    );
  };

  return (
    <div className="p-8 space-y-8">
      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10">
              {(['全部', '角色', '道具', '场景', '材质', '数字资产'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeFilter === tab 
                      ? 'bg-white text-black shadow-lg' 
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/40'}`}
                title="列表视图"
              >
                <ListIcon className="w-4 h-4" />
                <span className="text-[10px] font-bold">列表</span>
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${viewMode === 'kanban' ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/40'}`}
                title="看板视图"
              >
                <Kanban className="w-4 h-4" />
                <span className="text-[10px] font-bold">看板</span>
              </button>
              <button
                onClick={() => setViewMode('card')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${viewMode === 'card' ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/40'}`}
                title="卡片视图"
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="text-[10px] font-bold">卡片</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group/batch">
              <button 
                className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold text-white/60 hover:bg-white/10 transition-all uppercase tracking-widest group"
              >
                批量操作
                <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <div className="absolute top-full right-0 mt-2 w-48 bg-[#0c0c0c] border border-white/10 rounded-2xl shadow-2xl p-2 z-[80] hidden group-hover/batch:block">
                {[
                  { label: '批量删除', color: 'hover:text-red-400' },
                  { label: '批量同步', color: 'hover:text-emerald-400' },
                  { label: '批量导出', color: 'hover:text-blue-400' },
                  { label: '同步全部', color: 'hover:text-emerald-400', separator: true },
                  { label: '导出全部', color: 'hover:text-blue-400' },
                ].map((item, idx) => (
                  <React.Fragment key={idx}>
                    {item.separator && <div className="h-px bg-white/5 my-1 mx-2" />}
                    <button className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-white/40 ${item.color} hover:bg-white/5 transition-all`}>
                      {item.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            {viewMode === 'list' && (
              <div className="relative">
                <button 
                  onClick={() => setIsColumnConfigOpen(!isColumnConfigOpen)}
                  className={`p-3 rounded-2xl border transition-all ${isColumnConfigOpen ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-white/10 text-white/40 hover:text-white'}`}
                >
                  <Settings className="w-5 h-5" />
                </button>
                
                <AnimatePresence>
                  {isColumnConfigOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-4 w-72 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl p-6 z-[60]"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40">列表显示配置</h4>
                        <button onClick={() => setIsColumnConfigOpen(false)}><X className="w-3 h-3 text-white/20" /></button>
                      </div>
                      <div className="space-y-1 max-h-[300px] overflow-y-auto custom-scrollbar">
                        {columns.map(col => (
                          <button
                            key={col.id}
                            disabled={!col.canHide}
                            onClick={() => toggleColumn(col.id)}
                            className={`w-full flex items-center justify-between p-2 rounded-lg transition-all ${!col.canHide ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/5'}`}
                          >
                            <span className="text-xs font-medium text-white/60">{col.label}</span>
                            {col.visible ? (
                              <Eye className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <EyeOff className="w-3 h-3 text-white/10" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
            <button 
              onClick={handleAddAsset}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black text-xs font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-white/5 uppercase tracking-widest"
            >
              <Plus className="w-4 h-4" />
              新增资产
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
              placeholder="搜索资产名称、ID、制作人员..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors placeholder:text-white/20 font-medium"
            />
          </div>
          <div className="relative">
            <button 
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl border text-sm font-medium transition-all ${isFilterPanelOpen ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
            >
              <Filter className="w-4 h-4" />
              高级筛选
              {Object.values(advancedFilters).some(v => v !== '') && (
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 ml-1" />
              )}
            </button>

            <AnimatePresence>
              {isFilterPanelOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-4 w-[400px] bg-[#0c0c0c] border border-white/10 rounded-[32px] shadow-2xl p-8 z-[70] overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold tracking-tight">筛选器</h3>
                    <div className="flex items-center gap-6">
                      <button 
                        onClick={() => {
                          setAdvancedFilters({
                            source: '',
                            updateMethod: '',
                            type: '',
                            status: '',
                            isUpdatable: '',
                            createdTimeStart: '',
                            createdTimeEnd: '',
                            updatedTimeStart: '',
                            updatedTimeEnd: '',
                          });
                        }}
                        className="text-xs font-bold text-white/40 hover:text-white transition-colors"
                      >
                        清除
                      </button>
                      <button 
                        onClick={() => setIsFilterPanelOpen(false)}
                        className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        确定
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                    {/* Source */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        来源
                      </label>
                      <select 
                        value={advancedFilters.source}
                        onChange={e => setAdvancedFilters({...advancedFilters, source: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                      >
                        <option value="" className="bg-[#0c0c0c]">请选择</option>
                        <option value="剧本资产" className="bg-[#0c0c0c]">剧本资产</option>
                        <option value="本地上传" className="bg-[#0c0c0c]">本地上传</option>
                      </select>
                    </div>

                    {/* Update Method */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        更新方式
                      </label>
                      <select 
                        value={advancedFilters.updateMethod}
                        onChange={e => setAdvancedFilters({...advancedFilters, updateMethod: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                      >
                        <option value="" className="bg-[#0c0c0c]">请选择</option>
                        <option value="手动更新" className="bg-[#0c0c0c]">手动更新</option>
                        <option value="自动提取" className="bg-[#0c0c0c]">自动提取</option>
                      </select>
                    </div>

                    {/* Type */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        类型
                      </label>
                      <select 
                        value={advancedFilters.type}
                        onChange={e => setAdvancedFilters({...advancedFilters, type: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                      >
                        <option value="" className="bg-[#0c0c0c]">请选择</option>
                        <option value="角色" className="bg-[#0c0c0c]">角色</option>
                        <option value="道具" className="bg-[#0c0c0c]">道具</option>
                        <option value="场景" className="bg-[#0c0c0c]">场景</option>
                        <option value="材质" className="bg-[#0c0c0c]">材质</option>
                        <option value="数字资产" className="bg-[#0c0c0c]">数字资产</option>
                      </select>
                    </div>

                    {/* Status */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        状态
                      </label>
                      <select 
                        value={advancedFilters.status}
                        onChange={e => setAdvancedFilters({...advancedFilters, status: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                      >
                        <option value="" className="bg-[#0c0c0c]">请选择</option>
                        <option value="草稿" className="bg-[#0c0c0c]">草稿</option>
                        <option value="审核中" className="bg-[#0c0c0c]">审核中</option>
                        <option value="修订中" className="bg-[#0c0c0c]">修订中</option>
                        <option value="已发布" className="bg-[#0c0c0c]">已发布</option>
                      </select>
                    </div>

                    {/* Is Updatable */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        是否可更新
                      </label>
                      <select 
                        value={advancedFilters.isUpdatable}
                        onChange={e => setAdvancedFilters({...advancedFilters, isUpdatable: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                      >
                        <option value="" className="bg-[#0c0c0c]">请选择</option>
                        <option value="是" className="bg-[#0c0c0c]">是</option>
                        <option value="否" className="bg-[#0c0c0c]">否</option>
                      </select>
                    </div>

                    {/* Created Time Range */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        创建时间
                      </label>
                      <div className="flex items-center gap-3">
                        <input 
                          type="date"
                          value={advancedFilters.createdTimeStart}
                          onChange={e => setAdvancedFilters({...advancedFilters, createdTimeStart: e.target.value})}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-all"
                        />
                        <span className="text-white/20">~</span>
                        <input 
                          type="date"
                          value={advancedFilters.createdTimeEnd}
                          onChange={e => setAdvancedFilters({...advancedFilters, createdTimeEnd: e.target.value})}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-all"
                        />
                      </div>
                    </div>

                    {/* Updated Time Range */}
                    <div className="space-y-3">
                      <label className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest pl-1">
                        <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                        更新时间
                      </label>
                      <div className="flex items-center gap-3">
                        <input 
                          type="date"
                          value={advancedFilters.updatedTimeStart}
                          onChange={e => setAdvancedFilters({...advancedFilters, updatedTimeStart: e.target.value})}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-all"
                        />
                        <span className="text-white/20">~</span>
                        <input 
                          type="date"
                          value={advancedFilters.updatedTimeEnd}
                          onChange={e => setAdvancedFilters({...advancedFilters, updatedTimeEnd: e.target.value})}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-500/50 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Asset Display Area */}
      <AnimatePresence mode="wait">
        {viewMode === 'list' && renderListView()}
        {viewMode === 'card' && renderCardView()}
        {viewMode === 'kanban' && renderKanbanView()}
      </AnimatePresence>

      {/* Asset Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/5">
        {[
          { label: '资产总量', value: project.assets.length, trend: '+2 本周', icon: Box, color: 'text-blue-400' },
          { label: '已发布', value: project.assets.filter(a => a.status === '已发布').length, trend: '80%', icon: CheckCircle2, color: 'text-emerald-400' },
          { label: '修订中', value: project.assets.filter(a => a.status === '修订中').length, trend: '进行中', icon: History, color: 'text-amber-400' },
          { label: '累计投入工时', value: project.assets.reduce((acc, a) => acc + (a.totalWorkHours || 0), 0), trend: '总计', icon: Clock, color: 'text-purple-400' },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-[28px] p-6 border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all">
            <div>
              <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-mono mb-2">{stat.label}</div>
              <div className="flex items-baseline gap-2">
                <div className="text-3xl font-display font-bold tracking-tight">{stat.value}</div>
                <div className={`text-[10px] font-bold ${stat.color} opacity-40`}>{stat.trend}</div>
              </div>
            </div>
            <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      <AssetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAsset}
        asset={editingAsset}
        members={project.members}
      />
    </div>
  );
};
