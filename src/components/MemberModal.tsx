import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Briefcase, Building2, Globe, Shield, CreditCard, Link as LinkIcon, Plus, Trash2 } from 'lucide-react';
import { ProjectMember } from '../types';

interface MemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: ProjectMember) => void;
  member?: ProjectMember | null;
  globalInternalMembers?: ProjectMember[];
  globalExternalMembers?: ProjectMember[];
}

export const MemberModal: React.FC<MemberModalProps> = ({ isOpen, onClose, onSave, member, globalInternalMembers, globalExternalMembers }) => {
  const [formData, setFormData] = useState<Partial<ProjectMember>>({
    name: '',
    title: '',
    category: '内部制作人员',
    account: '',
    department: '',
    projectRoles: [],
    unit: '',
    accountStatus: '未开通',
    description: '',
    works: [],
    socialLinks: [],
    invitationStatus: '待邀请'
  });

  const [newWork, setNewWork] = useState('');
  const [newLink, setNewLink] = useState('');

  useEffect(() => {
    if (member) {
      setFormData(member);
    } else {
      setFormData({
        name: '',
        title: '',
        category: '内部制作人员',
        account: '',
        department: '',
        projectRoles: [],
        unit: '',
        accountStatus: '未开通',
        description: '',
        works: [],
        socialLinks: [],
        invitationStatus: '待邀请'
      });
    }
  }, [member, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: member?.id || `m-${Math.random().toString(36).substr(2, 9)}`,
      joinDate: member?.joinDate || new Date().toISOString().split('T')[0],
      lastActive: member?.lastActive || new Date().toISOString().replace('T', ' ').substr(0, 16),
      invitationStatus: member?.invitationStatus || '待邀请'
    } as ProjectMember);
    onClose();
  };

  const handleAddWork = () => {
    if (newWork.trim()) {
      setFormData(prev => ({ ...prev, works: [...(prev.works || []), newWork.trim()] }));
      setNewWork('');
    }
  };

  const handleAddLink = () => {
    if (newLink.trim()) {
      setFormData(prev => ({ ...prev, socialLinks: [...(prev.socialLinks || []), newLink.trim()] }));
      setNewLink('');
    }
  };

  const removeWork = (index: number) => {
    setFormData(prev => ({ ...prev, works: prev.works?.filter((_, i) => i !== index) }));
  };

  const removeLink = (index: number) => {
    setFormData(prev => ({ ...prev, socialLinks: prev.socialLinks?.filter((_, i) => i !== index) }));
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
          className="relative w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div>
              <h2 className="text-2xl font-display font-bold tracking-tight">
                {member ? '编辑成员信息' : '添加新成员'}
              </h2>
              <p className="text-sm text-white/40 mt-1">请填写成员的详细资料，系统将根据分类自动调整字段。</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all">
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
            {/* Category Selector */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-2">人员分类 (创建后不可修改)</label>
              <div className="grid grid-cols-3 gap-4">
                {(['内部制作人员', '外部制作人员', '创作团队'] as const).map(cat => (
                  <button
                    key={cat}
                    type="button"
                    disabled={!!member}
                    onClick={() => setFormData(prev => ({ ...prev, category: cat }))}
                    className={`py-4 rounded-2xl border transition-all text-sm font-bold flex flex-col items-center gap-2 ${
                      formData.category === cat 
                        ? 'bg-white text-black border-white shadow-lg shadow-white/10' 
                        : 'bg-white/5 text-white/40 border-white/10 hover:border-white/20'
                    } ${!!member ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {cat === '内部制作人员' && <Shield className="w-5 h-5" />}
                    {cat === '外部制作人员' && <Globe className="w-5 h-5" />}
                    {cat === '创作团队' && <User className="w-5 h-5" />}
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-8">
              {/* Basic Info */}
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400/60 pb-2 border-b border-emerald-500/10">基础信息</h3>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/40 ml-1">姓名 <span className="text-red-500">*</span></label>
                  {formData.category === '内部制作人员' && !member ? (
                    <select
                      value={formData.id || ''}
                      onChange={e => {
                        const selected = globalInternalMembers?.find(m => m.id === e.target.value);
                        if (selected) {
                          setFormData(prev => ({ ...prev, ...selected, category: '内部制作人员' }));
                        }
                      }}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all"
                    >
                      <option value="">-- 请选择内部成员 --</option>
                      {globalInternalMembers?.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required
                      disabled={formData.category === '内部制作人员'}
                      value={formData.name}
                      onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all disabled:opacity-50"
                      placeholder="输入成员姓名"
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/40 ml-1">职位/头衔</label>
                  <input
                    disabled={formData.category === '内部制作人员' && !!member}
                    value={formData.title}
                    onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all disabled:opacity-50"
                    placeholder={formData.category === '内部制作人员' ? '由 OA 系统同步' : '输入职位/头衔'}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-white/40 ml-1">账号/手机号</label>
                  <input
                    value={formData.account}
                    onChange={e => setFormData(prev => ({ ...prev, account: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all"
                    placeholder="用于登录与身份识别"
                  />
                </div>
              </div>

              {/* Dynamic Categories Section */}
              <div className="space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400/60 pb-2 border-b border-emerald-500/10">
                  {formData.category} 专属必填
                </h3>

                {formData.category === '内部制作人员' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-white/40 ml-1">所属部门 <span className="text-red-500">*</span></label>
                      <input
                        required
                        disabled={!!member || !!formData.id}
                        value={formData.department}
                        onChange={e => setFormData(prev => ({ ...prev, department: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all disabled:opacity-50"
                      />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40 ml-1">项目角色 (多选用逗号分隔)</label>
                        <input
                            value={formData.projectRoles?.join(', ')}
                            onChange={e => setFormData(prev => ({ ...prev, projectRoles: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all"
                            placeholder="如：财务管控, 进度监督"
                        />
                    </div>
                  </div>
                )}

                {formData.category === '外部制作人员' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-white/40 ml-1">所属单位 <span className="text-red-500">*</span></label>
                      <input
                        required
                        value={formData.unit}
                        onChange={e => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all"
                        placeholder="供应商名称或个人"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-white/40 ml-1">账号过期时间</label>
                      <input
                        type="date"
                        value={formData.accountExpiryDate}
                        onChange={e => setFormData(prev => ({ ...prev, accountExpiryDate: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all"
                      />
                    </div>
                  </div>
                )}

                {formData.category === '创作团队' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-white/40 ml-1">创作描述 <span className="text-red-500">*</span></label>
                      <textarea
                        required
                        rows={4}
                        value={formData.description}
                        onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all resize-none"
                        placeholder="主创的艺术背景、代表作描述等"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Advanced Sections */}
              {formData.category === '创作团队' && (
                <div className="col-span-2 grid grid-cols-2 gap-12 pt-8 border-t border-white/5">
                  <div className="space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/60">作品与链接</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40 ml-1">代表作品</label>
                        <div className="flex gap-2">
                          <input
                            value={newWork}
                            onChange={e => setNewWork(e.target.value)}
                            onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddWork())}
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none"
                            placeholder="输入作品名称，按回车添加"
                          />
                          <button type="button" onClick={handleAddWork} className="p-2 bg-white/10 rounded-xl hover:bg-white/20">
                            <Plus className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formData.works?.map((work, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg text-xs flex items-center gap-2">
                              {work}
                              <button type="button" onClick={() => removeWork(idx)} className="hover:text-red-400">
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/60">商务与联系</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40 ml-1">签约状态</label>
                        <select
                          value={formData.contractStatus}
                          onChange={e => setFormData(prev => ({ ...prev, contractStatus: e.target.value as any }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none"
                        >
                          <option value="未签约">未签约</option>
                          <option value="已签约">已签约</option>
                          <option value="意向中">意向中</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40 ml-1">报酬金额 (万元)</label>
                        <input
                          type="number"
                          value={formData.paymentAmount}
                          onChange={e => setFormData(prev => ({ ...prev, paymentAmount: parseFloat(e.target.value) }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-white/40 ml-1">微信 (仅管理员可见)</label>
                        <input
                            value={formData.wechat}
                            onChange={e => setFormData(prev => ({ ...prev, wechat: e.target.value }))}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none"
                        />
                    </div>
                  </div>
                </div>
              )}

              {formData.category === '内部制作人员' && (
                 <div className="col-span-2 grid grid-cols-2 gap-12 pt-8 border-t border-white/5">
                    <div className="space-y-4">
                         <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-white/40 ml-1">工号</label>
                                <input
                                    disabled={!!member}
                                    value={formData.employeeId}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none opacity-50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-white/40 ml-1">职级</label>
                                <input
                                    disabled={!!member}
                                    value={formData.level}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none opacity-50"
                                />
                            </div>
                         </div>
                    </div>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-white/40 ml-1">成本中心</label>
                            <input
                                value={formData.costCenter}
                                onChange={e => setFormData(prev => ({ ...prev, costCenter: e.target.value }))}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none"
                            />
                        </div>
                    </div>
                 </div>
              )}

              <div className="col-span-2 space-y-2 pt-8 border-t border-white/5">
                <label className="text-xs font-medium text-white/40 ml-1">备注说明</label>
                <textarea
                  rows={2}
                  value={formData.remarks}
                  onChange={e => setFormData(prev => ({ ...prev, remarks: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-all resize-none"
                  placeholder="记录特殊说明（如“需签署NDA”）"
                />
              </div>
            </div>

            {member && (
              <div className="space-y-4 pt-4 border-t border-white/5 opacity-40 italic">
                <p className="text-[10px] text-white/40">首次加入：{formData.joinDate} | 最后活跃：{formData.lastActive}</p>
              </div>
            )}
          </form>

          {/* Footer */}
          <div className="p-8 border-t border-white/5 bg-white/[0.02] flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3 rounded-2xl bg-white/5 text-sm font-bold hover:bg-white/10 transition-colors uppercase tracking-widest"
            >
              取消
            </button>
            <button
              onClick={handleSubmit}
              className="px-8 py-3 rounded-2xl bg-white text-black text-sm font-bold hover:bg-emerald-400 transition-colors shadow-xl shadow-white/5 uppercase tracking-widest"
            >
              {member ? '保存更改' : '确认添加'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
