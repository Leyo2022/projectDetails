import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Phone, 
  MoreVertical, 
  Search, 
  Filter, 
  MessageCircle, 
  Share2, 
  Building2, 
  Briefcase, 
  LayoutGrid, 
  List, 
  UserCheck, 
  AlertCircle,
  Edit2,
  ExternalLink,
  ShieldCheck,
  Clock,
  Unlock,
  Trash2
} from 'lucide-react';
import { Project, ProjectMember } from '../types';
import { MemberModal } from './MemberModal';
import { GLOBAL_INTERNAL_MEMBERS, GLOBAL_EXTERNAL_MEMBERS } from '../constants';

interface ProjectMembersViewProps {
  project: Project;
  onUpdateMembers: (members: ProjectMember[]) => void;
}

export const ProjectMembersView: React.FC<ProjectMembersViewProps> = ({ project, onUpdateMembers }) => {
  const [activeCategory, setActiveCategory] = useState<'全部' | '内部制作人员' | '外部制作人员' | '创作团队'>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<ProjectMember | null>(null);

  const handleAddMember = () => {
    setEditingMember(null);
    setIsModalOpen(true);
  };

  const handleEditMember = (member: ProjectMember) => {
    setEditingMember(member);
    setIsModalOpen(true);
  };

  const handleSaveMember = (memberData: ProjectMember) => {
    const existingIndex = project.members.findIndex(m => m.id === memberData.id);
    let newMembers: ProjectMember[];
    
    if (existingIndex > -1) {
      newMembers = [...project.members];
      newMembers[existingIndex] = memberData;
    } else {
      newMembers = [memberData, ...project.members];
    }
    
    onUpdateMembers(newMembers);
  };

  const handleDeleteMember = (id: string) => {
    if (window.confirm('确定要移除该成员吗？')) {
      const newMembers = project.members.filter(m => m.id !== id);
      onUpdateMembers(newMembers);
    }
  };

  const filteredMembers = project.members.filter(member => {
    const matchesCategory = activeCategory === '全部' || member.category === activeCategory;
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['全部', '内部制作人员', '外部制作人员', '创作团队'];

  return (
    <div className="p-8 space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-white text-black shadow-lg' 
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/40'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/40'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button 
            onClick={handleAddMember}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black text-xs font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-white/5"
          >
            <UserPlus className="w-4 h-4" />
            添加成员
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索姓名、职位或部门..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors placeholder:text-white/20"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
            <Filter className="w-4 h-4" />
            高级筛选
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredMembers.map((member) => (
              <motion.div
                key={member.id}
                layout
                className="glass rounded-[32px] p-6 border border-white/5 group hover:border-white/10 transition-all relative overflow-hidden flex flex-col h-full"
              >
                {/* Status Indicator Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  member.category === '创作团队' ? 'bg-blue-500/50' :
                  member.category === '内部制作人员' ? 'bg-emerald-500/50' :
                  'bg-amber-500/50'
                }`} />

                <div className="absolute top-0 right-0 p-6 flex items-center gap-2">
                  <button 
                    onClick={() => handleEditMember(member)}
                    className="p-2 text-white/20 hover:text-white transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteMember(member.id)}
                    className="p-2 text-white/20 hover:text-white transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-400/40 hover:text-red-400" />
                  </button>
                </div>

                {/* Card Header (Shared) */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center shadow-inner relative shrink-0">
                    {member.avatar ? (
                      <img src={member.avatar} alt={member.name} className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      <span className="text-xl font-display font-bold text-white/40">{member.name[0]}</span>
                    )}
                    {member.accountStatus === '未开通' && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full border-2 border-[#050505] flex items-center justify-center">
                        <AlertCircle className="w-2.5 h-2.5 text-black" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-lg font-display font-bold tracking-tight truncate">{member.name}</h4>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border ${
                        member.category === '创作团队' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        member.category === '内部制作人员' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>
                        {member.category}
                      </span>
                      {member.title && (
                        <span className="text-[10px] text-white/40 font-mono truncate">{member.title}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content (Category Specific) */}
                <div className="flex-1 space-y-4 mb-8">
                  {member.category === '内部制作人员' ? (
                    <>
                      <div className="space-y-1">
                        <p className="text-[10px] text-white/20 uppercase font-mono tracking-widest">所属部门</p>
                        <p className="text-xs text-white/80 font-medium">{member.department}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-white/20 uppercase font-mono tracking-widest">项目角色</p>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {member.projectRoles?.slice(0, 2).map(role => (
                            <span key={role} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-white/60">
                              {role}
                            </span>
                          ))}
                          {(member.projectRoles?.length || 0) > 2 && (
                            <span className="text-[9px] text-white/20">+{member.projectRoles!.length - 2}</span>
                          )}
                        </div>
                      </div>
                    </>
                  ) : member.category === '外部制作人员' ? (
                    <>
                      <div className="space-y-1">
                        <p className="text-[10px] text-white/20 uppercase font-mono tracking-widest">所属单位</p>
                        <p className="text-xs text-white/80 font-medium truncate">{member.unit || '个人'}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Unlock className={`w-3 h-3 ${member.accountStatus === '已开通' ? 'text-emerald-400' : 'text-amber-500'}`} />
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${member.accountStatus === '已开通' ? 'text-emerald-400/80' : 'text-amber-500/80'}`}>
                            {member.accountStatus}
                          </span>
                        </div>
                        {member.sharedDrive && (
                          <a href={member.sharedDrive} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all">
                            <Share2 className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-1">
                        <p className="text-[10px] text-white/20 uppercase font-mono tracking-widest">创作描述</p>
                        <p className="text-xs text-white/60 leading-relaxed line-clamp-2 italic">
                          "{member.description}"
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-[10px] text-white/20 uppercase font-mono tracking-widest mb-1">代表作</p>
                          <p className="text-[10px] text-white/80 font-medium truncate">{member.works?.[0]}</p>
                        </div>
                        {member.contractStatus && (
                          <div className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase border ${
                            member.contractStatus === '已签约' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-white/5 text-white/40 border-white/10'
                          }`}>
                            {member.contractStatus}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* Shared Footer Info */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between opacity-40">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      <span className="text-[9px] font-mono">{member.lastActive}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  {member.category === '外部制作人员' && member.accountStatus === '未开通' ? (
                    <button className="flex-1 py-3 rounded-2xl bg-amber-500 text-black text-[10px] font-bold uppercase tracking-widest hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20">
                      创建账号
                    </button>
                  ) : (
                  <button 
                    onClick={() => handleEditMember(member)}
                    className="flex-1 py-3 rounded-2xl bg-white/5 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors border border-white/5 ml-0"
                  >
                    查看详情
                  </button>
                  )}
                  <button className="flex-1 py-3 rounded-2xl bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-400 transition-colors shadow-lg shadow-white/5">
                    发送消息
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="rounded-[32px] border border-white/5 overflow-hidden bg-white/[0.02] backdrop-blur-sm shadow-2xl"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/5">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">姓名 / 账户</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">分类</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">职位 / 头衔</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">主要属性 / 描述</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">项目角色</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">状态</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 font-mono">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="group hover:bg-white/[0.03] transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 overflow-hidden relative">
                          {member.avatar ? (
                            <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-sm font-bold text-white/20">{member.name[0]}</span>
                          )}
                          {member.accountStatus === '未开通' && (
                            <div className="absolute top-0 right-0 w-2 h-2 bg-amber-500 rounded-full border border-[#050505]" />
                          )}
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <span className="text-sm font-bold text-white/90 block truncate">{member.name}</span>
                          <span className="text-[10px] text-white/20 font-mono block truncate">{member.account || '未绑定账号'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border ${
                        member.category === '创作团队' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        member.category === '内部制作人员' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>
                        {member.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs text-white/60">{member.title}</span>
                    </td>
                    <td className="px-6 py-4">
                      {member.category === '创作团队' ? (
                        <div className="text-xs text-white/40 truncate max-w-[200px] italic">"{member.description}"</div>
                      ) : member.category === '内部制作人员' ? (
                        <div className="text-[10px] text-white/40 font-mono uppercase tracking-widest">{member.department}</div>
                      ) : (
                        <div className="text-[10px] text-white/40 font-mono uppercase tracking-widest truncate max-w-[150px]">{member.unit || '个人'}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-[150px]">
                        {member.projectRoles?.map(role => (
                          <span key={role} className="text-[8px] px-1 bg-white/5 rounded text-white/40 border border-white/5">{role}</span>
                        )) || <span className="text-[10px] text-white/10">-</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {member.category === '外部制作人员' ? (
                        <div className="flex items-center gap-1.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${member.accountStatus === '已开通' ? 'bg-emerald-500' : member.accountStatus === '已禁用' ? 'bg-red-500' : 'bg-amber-500'}`} />
                          <span className={`text-[10px] font-bold uppercase tracking-widest ${member.accountStatus === '已开通' ? 'text-emerald-500/60' : 'text-white/20'}`}>
                            {member.accountStatus}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-0.5 opacity-20 group-hover:opacity-100 transition-opacity">
                          <span className="text-[9px] font-mono text-white/60">活跃于</span>
                          <span className="text-[9px] font-mono">{member.lastActive.split(' ')[0]}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {member.category === '外部制作人员' && member.accountStatus === '未开通' ? (
                          <button 
                            onClick={() => handleEditMember(member)}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 text-black text-[10px] font-bold uppercase tracking-widest hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20 whitespace-nowrap"
                          >
                            创建账号
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleEditMember(member)}
                            className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/40 hover:text-white hover:bg-white/10 transition-all"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/40 hover:text-white/40 hover:text-red-400 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredMembers.length === 0 && (
              <div className="p-20 flex flex-col items-center justify-center gap-4 text-center">
                <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-white/10">
                  <Users className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-white/60 font-bold mb-1">未找到匹配成员</h4>
                  <p className="text-xs text-white/20">请尝试更换搜索词或筛选分类</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <MemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveMember}
        member={editingMember}
        globalInternalMembers={GLOBAL_INTERNAL_MEMBERS}
        globalExternalMembers={GLOBAL_EXTERNAL_MEMBERS}
      />
    </div>
  );
};
