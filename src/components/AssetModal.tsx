import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Box, 
  User, 
  MonitorPlay, 
  Layers, 
  FileText, 
  Plus, 
  Globe, 
  Clock, 
  Activity,
  Shield,
  Tag as TagIcon,
  Trash2,
  Info,
  History
} from 'lucide-react';
import { Asset, ProjectMember } from '../types';

interface AssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (asset: Asset) => void;
  asset?: Asset | null;
  members: ProjectMember[];
}

export const AssetModal: React.FC<AssetModalProps> = ({ isOpen, onClose, onSave, asset, members }) => {
  const [formData, setFormData] = useState<Partial<Asset>>({
    name: '',
    assetCode: '',
    scriptNames: [],
    nicknames: [],
    productionLevel: 'B',
    productionDifficulty: '中',
    type: '角色',
    subType: '',
    status: '草稿',
    version: 'v0.1.0',
    versionStatus: '草稿',
    currentStep: '',
    ownerId: '',
    artists: [],
    pipelineId: '',
    tags: [],
    totalWorkHours: 0,
    plannedWorkHours: 0
  });

  const [newTag, setNewTag] = useState('');
  const [newScriptName, setNewScriptName] = useState('');
  const [newNickname, setNewNickname] = useState('');

  useEffect(() => {
    if (asset) {
      setFormData(asset);
    } else {
      setFormData({
        name: '',
        assetCode: '',
        scriptNames: [],
        nicknames: [],
        productionLevel: 'B',
        productionDifficulty: '中',
        type: '角色',
        subType: '',
        status: '草稿',
        version: 'v0.1.0',
        versionStatus: '草稿',
        currentStep: '',
        ownerId: '',
        artists: [],
        pipelineId: '',
        tags: [],
        totalWorkHours: 0,
        plannedWorkHours: 0
      });
    }
  }, [asset, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      assetId: asset?.assetId || `ASSET-${Math.floor(1000 + Math.random() * 9000)}`,
      assetCode: formData.assetCode || `${formData.name}_${Math.floor(Math.random() * 10000)}`,
      projectId: 'proj-882',
      createdAt: asset?.createdAt || new Date().toISOString().replace('T', ' ').split('.')[0],
      createdBy: asset?.createdBy || 'm2',
      updatedAt: new Date().toISOString().replace('T', ' ').split('.')[0],
      updatedBy: 'm2'
    } as Asset);
    onClose();
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags?.includes(newTag.trim())) {
      setFormData(prev => ({ ...prev, tags: [...(prev.tags || []), newTag.trim()] }));
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags?.filter(t => t !== tag) }));
  };

  const handleAddScriptName = () => {
    if (newScriptName.trim() && !formData.scriptNames?.includes(newScriptName.trim())) {
      setFormData(prev => ({ ...prev, scriptNames: [...(prev.scriptNames || []), newScriptName.trim()] }));
      setNewScriptName('');
    }
  };

  const removeScriptName = (name: string) => {
    setFormData(prev => ({ ...prev, scriptNames: prev.scriptNames?.filter(t => t !== name) }));
  };

  const handleAddNickname = () => {
    if (newNickname.trim() && !formData.nicknames?.includes(newNickname.trim())) {
      setFormData(prev => ({ ...prev, nicknames: [...(prev.nicknames || []), newNickname.trim()] }));
      setNewNickname('');
    }
  };

  const removeNickname = (name: string) => {
    setFormData(prev => ({ ...prev, nicknames: prev.nicknames?.filter(t => t !== name) }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Box className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold tracking-tight">
                  {asset ? '资产详细信息管理' : '新资产入库'}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-white/40">标准化资产管理协议 v2.0 已就绪</span>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest">Enterprise Asset Hub</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all">
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-10 space-y-12 scroll-smooth custom-scrollbar">
            {/* Core Identification Section */}
            <section className="space-y-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400/60 pb-2 border-b border-white/5">基本信息识别</h3>
              <div className="grid grid-cols-12 gap-10">
                <div className="col-span-12 lg:col-span-8 space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产名称 (标准名称)</label>
                      <input
                        required
                        value={formData.name}
                        onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-emerald-500/30 transition-all font-medium"
                        placeholder="如：中年男性"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产编码 (唯一代码)</label>
                       <input
                         value={formData.assetCode}
                         onChange={e => setFormData(prev => ({ ...prev, assetCode: e.target.value }))}
                         className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-emerald-500/30 transition-all font-mono"
                         placeholder="ZhongNianNanXing_A001B"
                       />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">剧本资产名称 (可多个)</label>
                      <div className="flex gap-2">
                        <input
                          value={newScriptName}
                          onChange={e => setNewScriptName(e.target.value)}
                          onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddScriptName())}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                          placeholder="输入剧本称呼，按回车..."
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.scriptNames?.map(name => (
                          <span key={name} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] flex items-center gap-2">
                            {name}
                            <button type="button" onClick={() => removeScriptName(name)} className="hover:text-red-400">
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">项目内昵称 (可多个)</label>
                      <div className="flex gap-2">
                        <input
                          value={newNickname}
                          onChange={e => setNewNickname(e.target.value)}
                          onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddNickname())}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                          placeholder="输入别名，按回车..."
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.nicknames?.map(name => (
                          <span key={name} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] flex items-center gap-2">
                            {name}
                            <button type="button" onClick={() => removeNickname(name)} className="hover:text-red-400">
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-[32px] p-8 space-y-6">
                   <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">制作资产等级 (Quality Level)</label>
                      <div className="grid grid-cols-5 gap-2">
                        {(['S', 'A', 'B', 'C', 'D'] as const).map(level => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setFormData(p => ({ ...p, productionLevel: level }))}
                            className={`py-2 rounded-xl text-sm font-black font-mono transition-all border ${
                              formData.productionLevel === level 
                                ? 'bg-emerald-500 text-black border-emerald-500' 
                                : 'bg-white/5 text-white/20 border-white/10 hover:border-white/20'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                   </div>

                   <div className="space-y-4">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">制作难度评价 (Difficulty)</label>
                      <div className="flex gap-2">
                        {(['低', '中', '高'] as const).map(diff => (
                          <button
                            key={diff}
                            type="button"
                            onClick={() => setFormData(p => ({ ...p, productionDifficulty: diff }))}
                            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all border ${
                              formData.productionDifficulty === diff 
                                ? 'bg-amber-500 text-black border-amber-500' 
                                : 'bg-white/5 text-white/20 border-white/10 hover:border-white/20'
                            }`}
                          >
                            {diff}
                          </button>
                        ))}
                      </div>
                   </div>
                </div>
              </div>
            </section>

            {/* Categorization and Steps */}
            <section className="space-y-8">
               <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/60 pb-2 border-b border-white/5">类别与制作流向</h3>
               <div className="grid grid-cols-5 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产类型 (只读)</label>
                    <select
                      disabled={!!asset}
                      value={formData.type}
                      onChange={e => setFormData(prev => ({ ...prev, type: e.target.value as any }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none disabled:opacity-50 appearance-none font-bold italic"
                    >
                      {['角色', '道具', '场景', '材质', '贴图', '数字资产', '其他'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产状态</label>
                    <select
                      value={formData.status}
                      onChange={e => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                      className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none font-bold ${
                        formData.status === '已发布' ? 'text-emerald-400' : 
                        formData.status === '审核中' ? 'text-amber-400' : 'text-white'
                      }`}
                    >
                      {['草稿', '审核中', '修订中', '已发布', '已弃用'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产子类型</label>
                    <input
                      value={formData.subType}
                      onChange={e => setFormData(prev => ({ ...prev, subType: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none"
                      placeholder="如：交通工具"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">当前制作步骤</label>
                    <input
                      value={formData.currentStep}
                      onChange={e => setFormData(prev => ({ ...prev, currentStep: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none font-medium text-emerald-400"
                      placeholder="如：模型初稿"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产负责人 (Owner)</label>
                    <select
                        required
                        value={formData.ownerId}
                        onChange={e => setFormData(prev => ({ ...prev, ownerId: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none"
                      >
                        <option value="">分配负责人...</option>
                        {members.map(m => (
                          <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                    </select>
                  </div>
               </div>
               
               <div className="grid grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">计划工时 (Man-Hours)</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={formData.plannedWorkHours}
                        onChange={e => setFormData(prev => ({ ...prev, plannedWorkHours: Number(e.target.value) }))}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none pr-12 font-mono"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white/20">H</span>
                    </div>
                  </div>
                   <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">实际总工时 (只读)</label>
                    <div className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-sm text-white/40 font-mono flex items-center gap-2">
                       {formData.totalWorkHours} <span className="text-[8px]">HOURS</span>
                    </div>
                  </div>
                  <div className="col-span-2 space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">关联制作场次 (自动统计)</label>
                     <div className="w-full h-12 bg-white/5 border border-white/5 rounded-2xl flex items-center px-4 gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
                        {formData.usedInScenes?.map(sid => (
                           <span key={sid} className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-bold border border-blue-500/20">CH.{sid.replace('s', '')}</span>
                        )) || <span className="text-[10px] text-white/10 italic">暂无关联场次</span>}
                     </div>
                  </div>
               </div>
            </section>

            {/* Tags and Pipeline Section */}
            <section className="space-y-8">
               <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400/60 pb-2 border-b border-white/5">项目属性与工作流</h3>
               <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">资产标签库</label>
                    <div className="flex gap-2">
                      <input
                        value={newTag}
                        onChange={e => setNewTag(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm focus:outline-none"
                        placeholder="新增标签..."
                      />
                      <button type="button" onClick={handleAddTag} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 text-white/60">
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.tags?.map(tag => (
                        <span key={tag} className="px-4 py-1.5 bg-white/5 text-white/60 border border-white/10 rounded-xl text-[11px] font-bold flex items-center gap-2">
                          <TagIcon className="w-3 h-3 opacity-30" />
                          {tag}
                          <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-400">
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-1">关联制作管线 (Pipeline Integration)</label>
                    <select
                      value={formData.pipelineId}
                      onChange={e => setFormData(prev => ({ ...prev, pipelineId: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none font-bold tracking-tight"
                    >
                      <option value="">请选择管线模板...</option>
                      <option value="pipe-car-v2">AAA 角色建模管线 3.0</option>
                      <option value="pipe-env-v3">影视级大场景资产管线 1.2</option>
                      <option value="pipe-props-v1">工业化道具制作管线 4.0</option>
                    </select>
                    <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-3">
                       <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                       <p className="text-[10px] text-blue-500/60 leading-relaxed font-medium">配置管线将自动生成该资产的各个制作环节（LOD0-3, 材质, 贴图）对应的子任务。</p>
                    </div>
                  </div>
               </div>
            </section>
          </form>

          {/* Footer */}
          <div className="p-10 border-t border-white/5 bg-white/[0.01] flex items-center justify-end gap-6">
             <div className="flex-1 flex items-center gap-8 text-[9px] text-white/20 font-mono uppercase tracking-[0.2em] font-bold">
                <div className="flex items-center gap-2">
                   <Clock className="w-3 h-3" />
                   ENTRY：{formData.createdAt}
                </div>
                {asset && (
                  <div className="flex items-center gap-2">
                     <History className="w-3 h-3" />
                     COMMIT：{formData.updatedAt}
                  </div>
                )}
             </div>

            <button
              type="button"
              onClick={onClose}
              className="px-10 py-4 rounded-2xl bg-white/5 text-xs font-bold hover:bg-white/10 transition-colors uppercase tracking-[0.2em] font-mono"
            >
              取消
            </button>
            {formData.status !== '已发布' && (
              <button
                type="button"
                onClick={() => {
                   setFormData(prev => ({ 
                      ...prev, 
                      status: '已发布', 
                      versionStatus: '已发布',
                      version: prev.version?.startsWith('v0') ? 'v1.0.0' : prev.version 
                   }));
                }}
                className="px-10 py-4 rounded-2xl border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/10 transition-all uppercase tracking-[0.2em] font-mono"
              >
                快速发布 (PUBLISH)
              </button>
            )}
            <button
              onClick={handleSubmit}
              className="px-10 py-4 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-black text-xs font-bold hover:scale-105 transition-all shadow-xl shadow-emerald-500/20 uppercase tracking-[0.2em] font-mono transform active:scale-95"
            >
              {asset ? '同步并签入 (SYNC)' : '资产入库 (INSERT)'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
