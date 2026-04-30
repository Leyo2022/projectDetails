import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Search, 
  Layout, 
  History, 
  Star, 
  Plus, 
  Upload,
  Info,
  Layers,
  Monitor,
  Video,
  Database
} from 'lucide-react';

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail: string;
}

const SYSTEM_TEMPLATES: Template[] = [
  { id: 'sys-1', name: '大制作电影模板', category: '电影', description: '适用于高预算、多场景的电影项目，包含完整的后期流程。', thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=400' },
  { id: 'sys-2', name: '广告创意模板', category: '广告', description: '注重快速迭代与客户反馈，优化短周期制作流。', thumbnail: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=400' },
  { id: 'sys-3', name: '虚拟制片标准化模板', category: '虚拟制片', description: '深度集成 UE5 流程，包含动捕与预演节点。', thumbnail: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=400' },
  { id: 'sys-4', name: '网剧短视频模板', category: '剧集', description: '适用于集数多、更新快的剧集项目。', thumbnail: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=400' },
];

const HISTORY_TEMPLATES: Template[] = [
  { id: 'hist-1', name: '霓虹地平线 复用版', category: '电影', description: '基于《霓虹地平线》项目的配置克隆。', thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400' },
];

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [templateTab, setTemplateTab] = useState<'system' | 'history' | 'followed'>('system');
  const [systemCategory, setSystemCategory] = useState<string>('全部');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const categories = ['全部', '电影', '剧集', '广告', '虚拟制片', '综艺'];

  const getFilteredTemplates = () => {
    if (templateTab === 'history') return HISTORY_TEMPLATES;
    if (templateTab === 'followed') return []; // Mock empty for followed
    
    // System templates filtering
    if (systemCategory === '全部') return SYSTEM_TEMPLATES;
    return SYSTEM_TEMPLATES.filter(t => t.category === systemCategory);
  };

  const filteredTemplates = getFilteredTemplates();
  const [formData, setFormData] = useState({
    // Step 1
    title: '',
    // Step 2
    code: '',
    nicknames: [''],
    requester: 'd05009681@gmail.com',
    role: '项目经理',
    department: '创意制作部',
    applyDate: new Date().toISOString().split('T')[0],
    businessType: 'internal',
    clientName: '',
    clientContact: '',
    producer: '',
    director: '',
    startDate: '',
    endDate: '',
    description: '',
    // Step 3
    projectType: '电影',
    productName: '',
    languages: [],
    duration: '',
    shootingRange: { start: '', end: '' },
    hasCG: false,
    hasDigitalAssets: false,
    engine: '',
    engineVersion: '',
    hasMoCap: false,
    hasPreviz: true,
    hasRenderFarm: false,
    resolution: '4K',
    frameRate: '24fps',
    status: '策划中',
    collection: '',
    location: '',
    remarks: '',
    attachments: [],
    references: ''
  });

  const nextStep = () => setStep(s => Math.min(s + 3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/10 rounded-[40px] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Plus className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-display font-bold">创建新项目</h2>
              <p className="text-xs text-white/40 font-mono tracking-widest uppercase mt-0.5">Step {step} of 3 • {step === 1 ? '模板与标识' : step === 2 ? '基础信息' : '技术与管理'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6 text-white/40" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="px-12 py-4 flex items-center justify-between">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step >= s ? 'bg-emerald-500 text-black' : 'bg-white/5 text-white/20 border border-white/10'
              }`}>
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-colors ${
                step >= s ? 'text-white' : 'text-white/20'
              }`}>
                {s === 1 ? '模板选择' : s === 2 ? '基础信息' : '技术配置'}
              </span>
              {s < 3 && <div className="w-24 h-px bg-white/5 mx-4" />}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-12 py-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">1.1 项目标题与模板库</label>
                  <input 
                    type="text" 
                    placeholder="请输入正式项目标题 (必填)"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-2xl font-display font-bold placeholder:text-white/10 focus:outline-none focus:border-emerald-500/50 transition-all shadow-inner"
                  />
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">1.2 选择初始模板</label>
                      <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
                        {[
                          { id: 'system', label: '系统模板', icon: Layout },
                          { id: 'history', label: '历史项目', icon: History },
                          { id: 'followed', label: '我关注的项目', icon: Star },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setTemplateTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                              templateTab === tab.id ? 'bg-white text-black' : 'text-white/40 hover:text-white'
                            }`}
                          >
                            <tab.icon className="w-3 h-3" />
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {templateTab === 'system' && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide"
                      >
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSystemCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all shrink-0 ${
                              systemCategory === cat 
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                              : 'text-white/30 hover:text-white/60 border border-transparent'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {filteredTemplates.length > 0 ? (
                      filteredTemplates.map((tmpl) => (
                        <div 
                          key={tmpl.id}
                          onClick={() => setSelectedTemplate(tmpl.id)}
                          className={`group relative rounded-3xl overflow-hidden cursor-pointer border-2 transition-all p-1 ${
                            selectedTemplate === tmpl.id ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                          }`}
                        >
                          <div className="aspect-[21/9] rounded-2xl overflow-hidden relative">
                            <img src={tmpl.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-4 left-4">
                              <span className="px-2 py-0.5 rounded-full bg-black/40 border border-white/20 text-[8px] font-bold uppercase tracking-widest text-white/60">{tmpl.category}</span>
                            </div>
                          </div>
                          <div className="p-4">
                            <h4 className="font-bold text-sm mb-1">{tmpl.name}</h4>
                            <p className="text-xs text-white/40 leading-relaxed line-clamp-2">{tmpl.description}</p>
                          </div>
                          {selectedTemplate === tmpl.id && (
                            <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-black">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="col-span-2 py-20 flex flex-col items-center justify-center text-white/20 border-2 border-dashed border-white/5 rounded-[40px]">
                        <Layout className="w-12 h-12 mb-4 opacity-10" />
                        <p className="text-sm font-bold uppercase tracking-widest text-white/20">暂无相关模板</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-2 gap-8"
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目代号</label>
                    <input 
                      type="text" 
                      placeholder="如: NEON-2026"
                      value={formData.code}
                      onChange={(e) => handleInputChange('code', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目昵称</label>
                    <input 
                      type="text" 
                      placeholder="多个以逗号分隔"
                      value={formData.nicknames.join(',')}
                      onChange={(e) => handleInputChange('nicknames', e.target.value.split(','))}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">计划交付日期 <span className="text-red-400">*</span></label>
                      <input 
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange('endDate', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500/50 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">业务类型</label>
                      <div className="flex bg-white/5 rounded-2xl p-1 border border-white/10">
                        <button 
                          onClick={() => handleInputChange('businessType', 'internal')}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${formData.businessType === 'internal' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
                        >
                          内部项目
                        </button>
                        <button 
                          onClick={() => handleInputChange('businessType', 'external')}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${formData.businessType === 'external' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
                        >
                          外部项目
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {formData.businessType === 'external' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 pt-4 border-t border-white/5">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">客户名称 <span className="text-red-400">*</span></label>
                        <input 
                          type="text" 
                          placeholder="选择或输入客户库名称"
                          value={formData.clientName}
                          onChange={(e) => handleInputChange('clientName', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">客户对接人</label>
                        <input 
                          type="text" 
                          placeholder="姓名 + 手机号"
                          value={formData.clientContact}
                          onChange={(e) => handleInputChange('clientContact', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目导演</label>
                      <input 
                        type="text" 
                        placeholder="选择导演"
                        value={formData.director}
                        onChange={(e) => handleInputChange('director', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目制片</label>
                      <input 
                        type="text" 
                        placeholder="选择制片"
                        value={formData.producer}
                        onChange={(e) => handleInputChange('producer', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目立项人</label>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">D</div>
                        <div>
                          <p className="text-sm font-bold text-white/80">{formData.requester}</p>
                          <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">{formData.role} • {formData.department}</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-white/20 uppercase font-mono tracking-widest">只读</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目概况</label>
                    <textarea 
                      rows={5}
                      placeholder="项目背景、目标、特殊要求等..."
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 pb-12"
              >
                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">项目类型</label>
                    <select 
                      value={formData.projectType}
                      onChange={(e) => handleInputChange('projectType', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                    >
                      {['电影', '剧集', '广告', '虚拟制片', '综艺', '宣传片'].map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">预估片长 (分钟)</label>
                    <input 
                      type="number" 
                      placeholder="0"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">分辨率</label>
                    <select 
                      value={formData.resolution}
                      onChange={(e) => handleInputChange('resolution', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                    >
                      {['2K', '4K', '8K', 'HD'].map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: '是否有 CG', field: 'hasCG', icon: Monitor },
                    { label: '数字资产需求', field: 'hasDigitalAssets', icon: Database },
                    { label: '动作捕捉', field: 'hasMoCap', icon: Layers },
                    { label: '预演需求', field: 'hasPreviz', icon: Video },
                  ].map((toggle) => (
                    <button
                      key={toggle.field}
                      onClick={() => handleInputChange(toggle.field, !formData[toggle.field as keyof typeof formData])}
                      className={`flex flex-col items-center justify-center gap-3 p-6 rounded-3xl border-2 transition-all ${
                        formData[toggle.field as keyof typeof formData] 
                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' 
                        : 'bg-white/5 border-white/5 text-white/20 hover:border-white/10'
                      }`}
                    >
                      <toggle.icon className="w-6 h-6" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{toggle.label}</span>
                    </button>
                  ))}
                </div>

                {formData.hasCG && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">使用引擎</label>
                      <select 
                        value={formData.engine}
                        onChange={(e) => handleInputChange('engine', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                      >
                        <option value="">选择引擎</option>
                        <option value="UE5">Unreal Engine 5</option>
                        <option value="Unity">Unity</option>
                        <option value="Custom">自定义</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">版本号</label>
                      <input 
                        type="text" 
                        placeholder="如: UE 5.3.2"
                        value={formData.engineVersion}
                        onChange={(e) => handleInputChange('engineVersion', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50"
                      />
                    </div>
                  </motion.div>
                )}

                <div className="space-y-4">
                   <label className="text-xs font-bold uppercase tracking-widest text-white/40">附件与资料</label>
                   <div className="border-2 border-dashed border-white/10 rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all cursor-pointer group">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                        <Upload className="w-8 h-8 text-white/20 group-hover:text-emerald-400" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-white/60 group-hover:text-emerald-400">点击或将文件拖拽至此处</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-widest mt-1 font-mono">支持 剧本、参考图、合同文档 (单文件 ≤ 50MB)</p>
                      </div>
                   </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
                  <Info className="w-5 h-5 text-orange-400 shrink-0" />
                  <p className="text-[10px] text-orange-400/80 leading-relaxed font-bold tracking-tight">
                    * 项目信息提交后将进入审批流。审批通过前，您可以提前开始项目概览与看板配置，但在审批完成前暂不支持创建具体制作任务。
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <button className="text-xs font-mono text-white/40 hover:text-white transition-colors underline underline-offset-4">
              保存草稿
            </button>
          </div>
          <div className="flex items-center gap-4">
            {step > 1 && (
              <button 
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                上一步
              </button>
            )}
            <button 
              onClick={step === 3 ? () => onSubmit(formData) : nextStep}
              disabled={step === 1 && !formData.title}
              className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold transition-all shadow-lg ${
                step === 1 && !formData.title 
                ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                : 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-emerald-500/20'
              }`}
            >
              {step === 3 ? '提交创建' : '下一步'}
              {step < 3 && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
