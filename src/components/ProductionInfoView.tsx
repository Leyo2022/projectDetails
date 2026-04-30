import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Info, 
  Monitor, 
  Calendar, 
  Settings2, 
  Film, 
  CheckCircle2, 
  Users, 
  Grid, 
  FileText, 
  Paperclip, 
  ChevronRight,
  Zap,
  DollarSign,
  Activity,
  Pin,
  PinOff
} from 'lucide-react';
import { Project } from '../types';

interface ProductionInfoViewProps {
  project: Project;
  pinnedFields?: any[];
  onTogglePin?: (field: any) => void;
  onUpdateSettings?: (settings: Partial<Project>) => void;
}

export const ProductionInfoView: React.FC<ProductionInfoViewProps> = ({ 
  project, 
  pinnedFields = [], 
  onTogglePin,
  onUpdateSettings 
}) => {
  const [activeSection, setActiveSection] = useState('basic');
  const [editingSection, setEditingSection] = useState<string | null>(null);

  // Initialize form state with current data
  const [formData, setFormData] = useState({
    title: project.title,
    code: 'NEON-2026',
    nicknames: '霓虹地平线, 赛博之城',
    type: '电影',
    productName: '《霓虹地平线》',
    status: '制作中',
    totalEpisodes: '1',
    episodeDuration: '120',
    budget: '12000000',
    filmingPeriod: '2026.03.01 - 2026.06.30',
    schedule: '2026年跨年档',
    languages: '中文, 英文',
    resolution: '4K',
    frameRate: '24fps',
    producer: 'Sarah Jenkins',
    director: '张艺谋',
    writer: '剧本组 A, 李华',
    starring: '演员 A, 演员 B, 演员 C',
    creativeList: '摄影指导: 罗杰·狄金斯; 美术指导: 叶锦添',
    hasCG: true,
    hasDigitalAssets: project.hasAssets,
    engine: 'Unreal Engine',
    engineVersion: 'UE5.3',
    hasMoCap: true,
    hasPreviz: project.hasPreviz,
    hasRenderFarm: true,
    creator: 'Sarah Jenkins',
    participants: '制作部, 财务部, 法律部',
    businessType: '内部项目',
    clientName: '-',
    clientContact: '-',
    collection: '2026年度重点项目',
    location: '上海, 深圳',
    creationDate: '2026-01-15',
    plannedDelivery: '2026-12-25',
    actualDelivery: '-',
    projectContext: '本项目旨在打造国内首部赛博朋克风格硬科幻电影...',
    remarks: '需加强对数字资产的即时同步管理',
    attachments: '剧本_初稿.pdf, 概念设计图回目.zip',
    references: '《银翼杀手 2049》, 《攻壳机动队》'
  });

  const handleFieldChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const sections = [
    {
      id: 'basic',
      title: '项目基础信息',
      icon: Info,
      description: '定义项目的核心标识和基本属性',
      fields: [
        { label: '项目名称', key: 'title', value: formData.title, type: 'text', edit: '审批后不可编辑', immutable: true },
        { label: '项目代号', key: 'code', value: formData.code, type: 'text', edit: '可编辑' },
        { label: '项目昵称', key: 'nicknames', value: formData.nicknames, type: 'text', edit: '可编辑' },
        { label: '项目类型', key: 'type', value: formData.type, type: 'select', options: ['电影', '剧集', '广告', '虚拟制片', '综艺'], edit: '可编辑' },
        { label: '产品名称', key: 'productName', value: formData.productName, type: 'text', edit: '可编辑' },
        { label: '项目状态', key: 'status', value: formData.status, type: 'select', options: ['筹备中', '制作中', '已暂停', '已归档', '已取消'], edit: '可编辑' },
      ]
    },
    {
      id: 'core',
      title: '制作核心信息',
      icon: Film,
      description: '记录项目制作的关键参数和指标',
      fields: [
        { label: '总集数', key: 'totalEpisodes', value: formData.totalEpisodes, type: 'number', edit: '可编辑' },
        { label: '每集时长 (分钟)', key: 'episodeDuration', value: formData.episodeDuration, type: 'number', edit: '可编辑' },
        { label: '总预算', key: 'budget', value: formData.budget, type: 'currency', edit: '可编辑' },
        { label: '拍摄周期', key: 'filmingPeriod', value: formData.filmingPeriod, type: 'text', edit: '可编辑' },
        { label: '项目档期', key: 'schedule', value: formData.schedule, type: 'text', edit: '可编辑' },
        { label: '语言', key: 'languages', value: formData.languages, type: 'text', edit: '可编辑' },
        { label: '分辨率要求', key: 'resolution', value: formData.resolution, type: 'select', options: ['2K', '4K', '8K', 'HD'], edit: '可编辑' },
        { label: '帧率', key: 'frameRate', value: formData.frameRate, type: 'select', options: ['24fps', '25fps', '30fps', '60fps'], edit: '可编辑' },
      ]
    },
    {
      id: 'tech',
      title: '制作技术信息',
      icon: Monitor,
      description: '记录项目的技术要求和侧边栏模块启用状态',
      fields: [
        { label: '是否有 CG', key: 'hasCG', value: formData.hasCG, type: 'boolean', edit: '可编辑' },
        { 
          label: '资产管理', 
          key: 'hasDigitalAssets', 
          value: formData.hasDigitalAssets, 
          type: 'boolean', 
          edit: project.mediaAssets.length > 0 ? '产生数据不可取消' : '可编辑',
          immutable: project.mediaAssets.length > 0,
          hint: '控制侧边栏“资产管理”模块可见性。若内部已产生资产数据，则不可编辑取消。'
        },
        { label: '使用引擎', key: 'engine', value: formData.engine, type: 'select', options: ['Unreal Engine', 'Unity', 'Custom'], edit: '条件显示' },
        { label: '引擎版本', key: 'engineVersion', value: formData.engineVersion, type: 'text', edit: '条件显示' },
        { label: '动捕需求', key: 'hasMoCap', value: formData.hasMoCap, type: 'boolean', edit: '可编辑' },
        { 
          label: 'Previz 管理', 
          key: 'hasPreviz', 
          value: formData.hasPreviz, 
          type: 'boolean', 
          edit: project.mediaAssets.length > 5 ? '产生数据不可取消' : '可编辑', // Mock condition
          immutable: project.mediaAssets.length > 5,
          hint: '控制侧边栏“Previz”模块可见性。若预演序列已开始制作产生数据，则不可编辑取消。'
        },
        { label: '渲染农场需求', key: 'hasRenderFarm', value: formData.hasRenderFarm, type: 'boolean', edit: '可编辑' },
      ]
    },
    {
      id: 'management',
      title: '项目管理信息',
      icon: Grid,
      description: '记录项目的管理相关信息、时间节点及补充资料',
      fields: [
        { label: '立项人', key: 'creator', value: formData.creator, type: 'text', edit: '可编辑' },
        { label: '参与人', key: 'participants', value: formData.participants, type: 'text', edit: '可编辑' },
        { label: '业务类型', key: 'businessType', value: formData.businessType, type: 'select', options: ['内部项目', '外部项目'], edit: '审批后不可编辑', immutable: true },
        { label: '客户名称', key: 'clientName', value: formData.clientName, type: 'text', edit: '审批后不可编辑', immutable: true },
        { label: '客户对接人', key: 'clientContact', value: formData.clientContact, type: 'text', edit: '可编辑' },
        { label: '所属项目集合', key: 'collection', value: formData.collection, type: 'text', edit: '可编辑' },
        { label: '拍片地点', key: 'location', value: formData.location, type: 'text', edit: '可编辑' },
        { label: '立项日期', key: 'creationDate', value: formData.creationDate, type: 'date', edit: '可编辑' },
        { label: '计划交付日期', key: 'plannedDelivery', value: formData.plannedDelivery, type: 'date', edit: '可编辑' },
        { label: '实际交付日期', key: 'actualDelivery', value: formData.actualDelivery, type: 'date', edit: '可编辑' },
        { label: '项目情况', key: 'projectContext', value: formData.projectContext, type: 'textarea', edit: '可编辑' },
        { label: '备注', key: 'remarks', value: formData.remarks, type: 'textarea', edit: '可编辑' },
        { label: '相关附件', key: 'attachments', value: formData.attachments, type: 'file', edit: '可编辑' },
        { label: '参考作品/竞品', key: 'references', value: formData.references, type: 'text', edit: '可编辑' },
      ]
    }
  ];

  const activeSectionData = sections.find(s => s.id === activeSection);
  const isEditing = editingSection === activeSection;

  const toggleEdit = () => {
    if (isEditing) {
      setEditingSection(null);
    } else {
      setEditingSection(activeSection);
    }
  };

  const saveChanges = () => {
    // Save logic here (e.g., API call)
    if (onUpdateSettings) {
      onUpdateSettings({
        hasAssets: formData.hasDigitalAssets,
        hasPreviz: formData.hasPreviz
      });
    }
    setEditingSection(null);
  };

  return (
    <div className="flex bg-[#050505] h-[calc(100vh-200px)] overflow-hidden">
      {/* Vertical Navigation Sidebar */}
      <div className="w-72 border-r border-white/5 bg-black/40 flex flex-col shrink-0">
        <div className="p-6 border-b border-white/5 bg-white/[0.01]">
          <h2 className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] font-mono">信息模型分类</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all group relative ${
                activeSection === section.id 
                ? 'bg-emerald-500/10 text-emerald-400' 
                : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                activeSection === section.id ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/40 group-hover:bg-white/10 group-hover:text-white'
              }`}>
                <section.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 text-left">
                <div className="text-xs font-bold">{section.title}</div>
              </div>
              {activeSection === section.id && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-emerald-500 rounded-r-full"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Pane */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-black/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-10 max-w-4xl mx-auto"
          >
            {/* Secion Header */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                    {activeSectionData?.icon && <activeSectionData.icon className="w-6 h-6 text-emerald-400" />}
                  </div>
                  <div>
                    <h1 className="text-2xl font-display font-bold tracking-tight">{activeSectionData?.title}</h1>
                    <p className="text-sm text-white/40 mt-1">{activeSectionData?.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {isEditing ? (
                    <>
                      <button 
                        onClick={() => setEditingSection(null)}
                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 transition-all"
                      >
                        取消
                      </button>
                      <button 
                        onClick={saveChanges}
                        className="px-6 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all"
                      >
                        保存更改
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={toggleEdit}
                      className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold hover:bg-white hover:text-black transition-all"
                    >
                      编辑内容
                    </button>
                  )}
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent w-full" />
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {activeSectionData?.fields.map((field, idx) => (
                <div key={idx} className={`space-y-2.5 ${field.type === 'textarea' || field.type === 'file' ? 'col-span-2' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-white/20 uppercase font-mono tracking-widest font-bold">
                        {field.label}
                      </span>
                      {onTogglePin && (
                        <button 
                          onClick={() => onTogglePin(field)}
                          className={`p-1 rounded transition-colors ${
                            pinnedFields.some(f => f.label === field.label)
                            ? 'text-emerald-400 bg-emerald-500/10'
                            : 'text-white/10 hover:text-white/40 hover:bg-white/5'
                          }`}
                        >
                          {pinnedFields.some(f => f.label === field.label) ? <Pin className="w-2.5 h-2.5" /> : <PinOff className="w-2.5 h-2.5" />}
                        </button>
                      )}
                    </div>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-mono ${
                      field.edit.includes('不可编辑') || field.edit.includes('不可取消') ? 'bg-red-500/10 text-red-400/60 border border-red-500/20' : 'bg-white/5 text-white/20 border border-white/10'
                    }`}>
                      {field.edit}
                    </span>
                  </div>

                  {field.hint && (
                    <p className="text-[9px] text-white/30 leading-relaxed italic">
                      {field.hint}
                    </p>
                  )}
                  
                  <div className="min-h-[2.5rem] flex items-center group/field">
                    {isEditing && !field.immutable ? (
                      <div className="w-full">
                        {field.type === 'textarea' ? (
                          <textarea
                            value={field.value as string}
                            onChange={(e) => handleFieldChange(field.key, e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white/80 focus:outline-none focus:border-emerald-500/50 resize-none"
                            rows={4}
                          />
                        ) : field.type === 'select' ? (
                          <select
                            value={field.value as string}
                            onChange={(e) => handleFieldChange(field.key, e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-emerald-500/50 appearance-none"
                          >
                            {field.options?.map(opt => <option key={opt} value={opt} className="bg-[#0a0a0a]">{opt}</option>)}
                          </select>
                        ) : field.type === 'boolean' ? (
                          <button
                            onClick={() => handleFieldChange(field.key, !field.value)}
                            className={`flex items-center gap-3 px-4 py-2 rounded-xl border transition-all ${
                              field.value 
                              ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' 
                              : 'bg-white/5 border-white/10 text-white/40'
                            }`}
                          >
                            <CheckCircle2 className={`w-4 h-4 ${field.value ? 'text-emerald-400' : 'text-white/10'}`} />
                            <span className="text-xs font-bold uppercase tracking-widest">{field.value ? '开启' : '关闭'}</span>
                          </button>
                        ) : (
                          <input
                            type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                            value={field.value as string}
                            onChange={(e) => handleFieldChange(field.key, e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-emerald-500/50"
                          />
                        )}
                      </div>
                    ) : (
                      <>
                        {field.type === 'tag' || (field.type === 'select' && !isEditing) ? (
                          <div className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                            field.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]' : 
                            field.color === 'blue' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.05)]' :
                            'bg-white/5 text-white/60 border border-white/10'
                          }`}>
                            {field.value}
                          </div>
                        ) : field.type === 'boolean' ? (
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className={`w-4 h-4 ${field.value ? 'text-emerald-500/60' : 'text-white/10'}`} />
                            <span className="text-sm font-medium text-white/80">{field.value ? '是' : '否'}</span>
                          </div>
                        ) : field.type === 'textarea' ? (
                          <div className="text-sm text-white/70 leading-relaxed bg-white/[0.02] border border-white/5 p-4 rounded-2xl w-full font-sans">
                            {field.value}
                          </div>
                        ) : field.type === 'file' ? (
                          <div className="flex flex-wrap gap-2 w-full">
                            {(field.value as string).split(', ').map((file, i) => (
                              <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group/item">
                                <Paperclip className="w-3 h-3 text-white/20 group-hover/item:text-emerald-400" />
                                <span className="text-xs text-white/60 group-hover/item:text-white">{file}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className={`text-sm font-medium ${field.value === '-' ? 'text-white/20' : 'text-white/80'}`}>
                            {field.value}
                            {field.type === 'currency' && ' 元'}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Notice */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-16 p-6 rounded-[24px] bg-white/[0.01] border border-white/5 border-dashed flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-amber-500/60" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/60 tracking-tight">数据权限说明</h4>
                  <p className="text-[10px] text-white/20 mt-1 uppercase tracking-tight font-mono">当前视图受数据敏感度策略保护。部分跨部门敏感字段已脱敏。如有疑问，请咨询数字风控台。</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold hover:bg-white text-white hover:text-black transition-all group">
                变更工单
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
