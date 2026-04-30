import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  Video, 
  Cpu, 
  Users, 
  Save, 
  Shield, 
  Globe, 
  Zap,
  HardDrive,
  Camera,
  Activity
} from 'lucide-react';
import { Project } from '../types';

interface ProjectSettingsViewProps {
  project: Project;
}

export const ProjectSettingsView: React.FC<ProjectSettingsViewProps> = ({ project }) => {
  const [activeSection, setActiveSection] = useState('general');

  const sections = [
    { id: 'general', label: '基础信息', icon: Settings },
    { id: 'specs', label: '制作规格', icon: Video },
    { id: 'workflow', label: 'AI 工作流', icon: Cpu },
    { id: 'team', label: '团队权限', icon: Users },
  ];

  return (
    <div className="p-8 max-w-5xl">
      <div className="flex gap-12">
        {/* Sub-navigation */}
        <div className="w-48 shrink-0 space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeSection === section.id 
                  ? 'bg-white/10 text-white shadow-lg' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <section.icon className="w-4 h-4" />
              {section.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-8">
          {activeSection === 'general' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <section className="space-y-4">
                <h3 className="text-lg font-bold">项目基础信息</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">项目名称</label>
                    <input 
                      type="text" 
                      defaultValue={project.title}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">项目 ID</label>
                    <input 
                      type="text" 
                      defaultValue={project.id}
                      disabled
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm opacity-50 cursor-not-allowed font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">项目描述</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                    placeholder="输入项目背景、目标或核心概念..."
                  />
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold">视觉资产</h3>
                <div className="p-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] flex flex-col items-center gap-4 group hover:bg-white/[0.04] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6 text-white/20" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">更换封面图片</p>
                    <p className="text-xs text-white/20 mt-1">建议尺寸: 1920x1080px, 最大 5MB</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeSection === 'specs' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <section className="space-y-6">
                <h3 className="text-lg font-bold">拍摄与输出规格</h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white/60">
                      <Zap className="w-4 h-4" />
                      <span className="text-sm font-medium">目标分辨率</span>
                    </div>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500/50">
                      <option>4K DCI (4096 x 2160)</option>
                      <option>8K VV (8192 x 4320)</option>
                      <option>UHD (3840 x 2160)</option>
                      <option>HD (1920 x 1080)</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white/60">
                      <Activity className="w-4 h-4" />
                      <span className="text-sm font-medium">基准帧率</span>
                    </div>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500/50">
                      <option>23.976 fps</option>
                      <option>24.000 fps</option>
                      <option>25.000 fps</option>
                      <option>29.97 fps</option>
                      <option>60.00 fps</option>
                    </select>
                  </div>
                </div>
              </section>

              <section className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-blue-400 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-blue-400 mb-1">色彩空间锁定</h4>
                    <p className="text-xs text-white/40 leading-relaxed">
                      当前项目已锁定为 ACEScg 工作流。更改色彩空间将触发所有媒体资产的重新代理转换，这可能需要较长时间。
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeSection === 'workflow' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <section className="space-y-6">
                <h3 className="text-lg font-bold">AI 自动化设置</h3>
                <div className="space-y-4">
                  {[
                    { title: '自动剧本拆解', desc: '上传剧本后自动识别场景、角色与道具。', enabled: true },
                    { title: '智能素材归档', desc: '根据场次与镜头号自动重命名并分类素材。', enabled: true },
                    { title: '实时渲染优化', desc: 'AI 预测渲染瓶颈并自动分配 GPU 资源。', enabled: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                      <div>
                        <div className="text-sm font-bold">{item.title}</div>
                        <div className="text-xs text-white/40 mt-1">{item.desc}</div>
                      </div>
                      <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${item.enabled ? 'bg-emerald-500' : 'bg-white/10'}`}>
                        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${item.enabled ? 'left-6' : 'left-1'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-3 text-white/60">
                  <HardDrive className="w-4 h-4" />
                  <span className="text-sm font-medium">代理生成策略</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {['ProRes 422 Proxy', 'H.264 Low-Res', 'No Proxy'].map((type) => (
                    <button key={type} className="px-4 py-3 rounded-xl border border-white/10 text-xs font-medium hover:bg-white/5 transition-all">
                      {type}
                    </button>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeSection === 'team' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">团队成员</h3>
                  <button className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-emerald-400 transition-colors">
                    邀请成员
                  </button>
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'Sarah Jenkins', role: 'Owner', email: 'sarah@cineflow.ai' },
                    { name: 'David Chen', role: 'Editor', email: 'david@cineflow.ai' },
                    { name: 'Elena Rossi', role: 'VFX Lead', email: 'elena@cineflow.ai' },
                  ].map((member, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10" />
                        <div>
                          <div className="text-sm font-bold">{member.name}</div>
                          <div className="text-xs text-white/40">{member.email}</div>
                        </div>
                      </div>
                      <div className="text-xs font-mono text-white/20 uppercase tracking-widest">{member.role}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-lg font-bold">外部共享</h3>
                <div className="flex items-center justify-between p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                  <div className="flex gap-4">
                    <Globe className="w-6 h-6 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-emerald-400 mb-1">公开审阅链接</h4>
                      <p className="text-xs text-white/40 leading-relaxed">
                        启用后，任何人都可以通过链接查看项目进度，但无法进行修改。
                      </p>
                    </div>
                  </div>
                  <div className="w-10 h-5 rounded-full bg-white/10 relative cursor-pointer">
                    <div className="absolute top-1 left-1 w-3 h-3 rounded-full bg-white" />
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* Action Footer */}
          <div className="pt-8 border-t border-white/5 flex justify-end gap-4">
            <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-white/40 hover:text-white transition-colors">
              取消更改
            </button>
            <button className="px-6 py-2.5 rounded-xl bg-emerald-500 text-black text-sm font-bold hover:bg-emerald-400 transition-all flex items-center gap-2">
              <Save className="w-4 h-4" />
              保存项目设置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
