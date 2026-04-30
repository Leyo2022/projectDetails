import React, { useState, useEffect } from 'react';
import { Project, Meeting } from '../types';
import { 
  Plus, 
  Link as LinkIcon, 
  FileText, 
  ExternalLink, 
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  UserCheck,
  BrainCircuit,
  Maximize2,
  X,
  ChevronRight,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

interface MeetingsViewProps {
  project: Project;
}

const USER_EMAIL = "d05009681@gmail.com";

export const MeetingsView: React.FC<MeetingsViewProps> = ({ project }) => {
  const [meetings, setMeetings] = useState<Meeting[]>(project.meetings);
  const [isAdding, setIsAdding] = useState(false);
  const [newMeeting, setNewMeeting] = useState<Partial<Meeting>>({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }),
    source: 'Manual',
    content: '',
    link: ''
  });
  const [isParsing, setIsParsing] = useState(false);
  const [parseStatus, setParseStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  const generateAISummary = async (meetingId: string, content: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `
          你是一位资深的影视制片协调专家。请分析以下会议纪要，并为当前登录账号（邮箱：${USER_EMAIL}）提取核心价值。
          
          要求：
          1. 核心总结：字数严格控制在 200 字以内，总结会议最重要的决定。
          2. 关键知识点与待办：针对该账号角色，列出 3-5 个必须掌握的知识点、风险预警或具体待办事项。
          
          会议内容：
          ${content}
          
          请严格以 JSON 格式返回：
          {
            "summary": "...",
            "actionItems": ["知识点/待办1", "知识点/待办2", ...]
          }
        `,
        config: {
          responseMimeType: "application/json"
        }
      });

      const result = JSON.parse(response.text || "{}");
      
      setMeetings(prev => prev.map(m => 
        m.id === meetingId 
          ? { ...m, summary: result.summary, actionItems: result.actionItems } 
          : m
      ));
    } catch (error) {
      console.error("AI Generation Error:", error);
    }
  };

  const handleAddMeeting = async () => {
    if (!newMeeting.title || !newMeeting.content) return;
    
    const meetingId = `m${Date.now()}`;
    const meeting: Meeting = {
      id: meetingId,
      title: newMeeting.title!,
      date: newMeeting.date!,
      time: newMeeting.time || '00:00',
      source: newMeeting.source as any,
      content: newMeeting.content!,
      link: newMeeting.link,
      participants: ['当前用户']
    };

    setMeetings([meeting, ...meetings]);
    setIsAdding(false);
    setNewMeeting({
      title: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }),
      source: 'Manual',
      content: '',
      link: ''
    });
    setParseStatus('idle');

    // Automatically trigger AI summary for new meetings in background
    generateAISummary(meetingId, meeting.content);
  };

  const simulateParse = () => {
    if (!newMeeting.link) return;
    setIsParsing(true);
    setParseStatus('idle');

    setTimeout(() => {
      setIsParsing(false);
      if (newMeeting.link?.includes('lark') || newMeeting.link?.includes('zoom') || newMeeting.link?.includes('notion')) {
        setParseStatus('success');
        setNewMeeting(prev => ({
          ...prev,
          title: prev.title || '产研协同5月目标对齐 (自动解析)',
          content: prev.content || '讨论了5月份产研协同的核心目标，包括VR交付、UB项目资源占用以及跨部门资源冲突的处理方案。会议重点强调了技术中台的支持力度和后期剪辑的时间节点。'
        }));
      } else {
        setParseStatus('error');
      }
    }, 1500);
  };

  return (
    <div className="p-8 space-y-10">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h3 className="text-2xl font-bold tracking-tight">会议时间线 & 智能洞察</h3>
          <p className="text-sm text-white/40">纵向追踪项目决策流，AI 自动提取核心总结与关注点</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black px-5 py-2.5 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/20"
        >
          <Plus className="w-5 h-5" />
          记录新会议
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-8 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <Plus className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold">新建会议记录</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase mb-2 tracking-widest">会议标题</label>
                  <input 
                    type="text"
                    value={newMeeting.title}
                    onChange={e => setNewMeeting({...newMeeting, title: e.target.value})}
                    placeholder="例如：第42场戏拍摄方案评审"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-mono text-white/40 uppercase mb-2 tracking-widest">召开日期</label>
                    <input 
                      type="date"
                      value={newMeeting.date}
                      onChange={e => setNewMeeting({...newMeeting, date: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-white/40 uppercase mb-2 tracking-widest">时间</label>
                    <input 
                      type="time"
                      value={newMeeting.time}
                      onChange={e => setNewMeeting({...newMeeting, time: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-white/40 uppercase mb-2 tracking-widest">记录来源</label>
                    <select 
                      value={newMeeting.source}
                      onChange={e => setNewMeeting({...newMeeting, source: e.target.value as any})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all appearance-none"
                    >
                      <option value="Manual">手动录入</option>
                      <option value="Lark">飞书 (Lark)</option>
                      <option value="Zoom">Zoom</option>
                      <option value="Notion">Notion</option>
                      <option value="DingTalk">钉钉</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase mb-2 tracking-widest">关联链接 (AI 自动解析)</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                      <input 
                        type="text"
                        value={newMeeting.link}
                        onChange={e => setNewMeeting({...newMeeting, link: e.target.value})}
                        placeholder="粘贴 Lark/Zoom/Notion 链接..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
                      />
                    </div>
                    <button 
                      onClick={simulateParse}
                      disabled={!newMeeting.link || isParsing}
                      className="bg-white/10 hover:bg-white/20 disabled:opacity-50 px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
                    >
                      {isParsing ? <Loader2 className="w-4 h-4 animate-spin" /> : '智能解析'}
                    </button>
                  </div>
                  {parseStatus === 'success' && (
                    <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[11px] text-emerald-400 mt-3 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 解析成功，已自动填充会议核心内容
                    </motion.p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-white/40 uppercase mb-2 tracking-widest">会议详细内容 / 纪要全文</label>
                <textarea 
                  value={newMeeting.content}
                  onChange={e => setNewMeeting({...newMeeting, content: e.target.value})}
                  placeholder="在此输入或粘贴会议纪要..."
                  className="w-full h-[280px] bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-emerald-500/50 resize-none transition-all leading-relaxed"
                />
              </div>
            </div>
            <div className="flex justify-end gap-4 pt-6 border-t border-white/5">
              <button 
                onClick={() => setIsAdding(false)}
                className="px-8 py-2.5 rounded-xl text-sm font-bold text-white/40 hover:text-white transition-colors"
              >
                放弃
              </button>
              <button 
                onClick={handleAddMeeting}
                className="bg-emerald-500 hover:bg-emerald-600 text-black px-10 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
              >
                开始智能分析
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative pb-20">
        {/* Timeline Axis */}
        <div className="absolute left-[120px] top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-white/10 to-transparent" />

        <div className="space-y-20">
          {meetings.map((meeting, index) => (
            <motion.div 
              key={meeting.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex gap-16"
            >
              {/* Date Label on Timeline */}
              <div className="w-[100px] pt-4 text-right">
                <span className="text-[10px] font-mono font-bold text-white/20 uppercase tracking-widest block mb-1">
                  {meeting.date.split('-')[0]}
                </span>
                <span className="text-xl font-display font-black text-white/90 block leading-none mb-1">
                  {meeting.date.split('-').slice(1).join('/')}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400 block">
                  {meeting.time || '10:00'}
                </span>
              </div>

              {/* Timeline Dot */}
              <div className="absolute left-[117px] top-6 w-[7px] h-[7px] rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 z-10" />
              
              <div className="flex-1 group bg-white/[0.02] border border-white/5 rounded-[32px] p-8 hover:border-white/20 transition-all hover:bg-white/[0.04] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8">
                  <Sparkles className="w-12 h-12 text-white/5 rotate-12" />
                </div>

                <div className="flex justify-between items-start mb-10 relative z-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <h4 className="text-2xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors cursor-pointer" onClick={() => setSelectedMeeting(meeting)}>{meeting.title}</h4>
                      <span className={`text-[10px] px-3 py-1 rounded-full font-mono uppercase tracking-widest font-bold border ${
                        meeting.source === 'Manual' ? 'bg-white/5 text-white/40 border-white/10' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}>
                        {meeting.source}
                      </span>
                    </div>
                    <div className="flex items-center gap-8 text-xs text-white/30">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-emerald-500/50" />
                        <span className="font-mono">{meeting.date} {meeting.time}</span>
                      </div>
                      {meeting.link && (
                        <a 
                          href={meeting.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          查看原始文档
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
                  {/* Meeting Content Placeholder/Brief */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-white/30 uppercase tracking-widest">
                      <FileText className="w-4 h-4" />
                      会议核心转写
                    </div>
                    <div className="bg-black/40 rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all cursor-pointer group/content h-[200px]" onClick={() => setSelectedMeeting(meeting)}>
                      <p className="text-sm text-white/50 leading-relaxed line-clamp-6">
                        {meeting.content}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-emerald-400/60 text-xs font-bold opacity-0 group-hover/content:opacity-100 transition-all">
                        点击查看完整报告 <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* AI Insights Summary */}
                  <div className="lg:col-span-3 space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                      <BrainCircuit className="w-4 h-4" />
                      AI 智能知识点 & 个人关注
                    </div>
                    <div className="bg-emerald-500/[0.02] rounded-2xl p-6 border border-emerald-500/10 space-y-6 flex flex-col h-[200px]">
                      {meeting.summary ? (
                        <>
                          <p className="text-sm text-white/80 leading-relaxed font-medium line-clamp-3 italic">“{meeting.summary}”</p>
                          <div className="flex flex-wrap gap-2 mt-auto">
                            {meeting.actionItems?.slice(0, 2).map((item, i) => (
                              <div key={i} className="text-[10px] py-1.5 px-3 rounded-full bg-white/5 border border-white/10 text-white/60">
                                关注点 {i + 1}: {item.split(':')[0]}
                              </div>
                            ))}
                            {meeting.actionItems && meeting.actionItems.length > 2 && (
                              <div className="text-[10px] py-1.5 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                                +{meeting.actionItems.length - 2} 更多事项
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                          <div className="flex gap-1">
                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          </div>
                          <p className="text-xs text-white/20 font-bold uppercase tracking-widest">AI 正在后台进行深度解析...</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Optimized Detailed Modal */}
      <AnimatePresence>
        {selectedMeeting && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMeeting(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              className="relative w-[95vw] h-[90vh] bg-[#0c0c0c] border border-white/10 rounded-[40px] overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-12 py-8 border-b border-white/5 flex justify-between items-end bg-gradient-to-b from-white/[0.02] to-transparent">
                <div className="space-y-4">
                  <div className="flex items-center gap-6">
                    <h3 className="text-4xl font-display font-black text-white tracking-tight">{selectedMeeting.title}</h3>
                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                      {selectedMeeting.source}
                    </div>
                  </div>
                  <div className="flex items-center gap-8 text-white/40">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-emerald-500" />
                      <span className="text-sm font-bold">{selectedMeeting.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-emerald-500" />
                      <span className="text-sm font-bold">{selectedMeeting.time || '13:12'}</span>
                    </div>
                    {selectedMeeting.link && (
                      <a href={selectedMeeting.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                        <LinkIcon className="w-4 h-4" />
                        <span className="text-sm">原始链接</span>
                      </a>
                    )}
                  </div>
                  <div className="flex -space-x-3 pt-2">
                    {selectedMeeting.participants?.map((p, i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-4 border-[#0c0c0c] bg-emerald-500/20 flex items-center justify-center text-[10px] font-bold text-white overflow-hidden" title={p}>
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p}`} alt={p} />
                      </div>
                    ))}
                    <div className="h-10 px-4 rounded-full border-4 border-[#0c0c0c] bg-white/5 flex items-center justify-center text-[10px] font-bold text-white/40 ml-4">
                      {selectedMeeting.participants?.length || 0} 位外部参会者
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedMeeting(null)}
                  className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5 group"
                >
                  <X className="w-8 h-8 text-white/20 group-hover:text-white transition-colors" />
                </button>
              </div>
              
              <div className="flex-1 flex overflow-hidden">
                {/* Left Side: Transcript/Transcript */}
                <div className="w-[45%] border-r border-white/5 flex flex-col bg-[#0c0c0c]">
                  <div className="px-12 py-6 border-b border-white/5 flex items-center justify-between">
                    <h4 className="text-sm font-mono text-white/40 uppercase tracking-widest flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      会议原始转写 (实时抓取)
                    </h4>
                  </div>
                  <div className="flex-1 overflow-y-auto p-12 space-y-10 custom-scrollbar">
                    {selectedMeeting.transcript ? (
                      selectedMeeting.transcript.map((seg, i) => (
                        <div key={i} className="flex gap-6 group">
                          <div className="w-20 shrink-0 text-right">
                            <span className="text-xl font-display font-black text-white/5 group-hover:text-emerald-400/40 transition-colors block leading-none">{seg.time}</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-black text-white/80">{seg.speaker}</span>
                            </div>
                            <p className="text-lg text-white/50 leading-relaxed font-medium group-hover:text-white/80 transition-all">{seg.text}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="space-y-6">
                        <p className="text-lg text-white/60 leading-relaxed font-medium bg-white/5 p-8 rounded-[32px] border border-white/5">
                          {selectedMeeting.content}
                        </p>
                        <div className="p-8 border border-white/5 rounded-[32px] bg-emerald-500/[0.02] flex flex-col items-center justify-center text-center space-y-4">
                          <LinkIcon className="w-12 h-12 text-white/10" />
                          <p className="text-sm text-white/40">已建立链接，正在尝试从原始文档实时同步转写数据...</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: AI Generated Visual Report */}
                <div className="flex-1 flex flex-col bg-[#111111]">
                  <div className="px-12 py-6 border-b border-white/5 flex items-center justify-between">
                    <h4 className="text-sm font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-3">
                      <Sparkles className="w-4 h-4" />
                      AI 智能可视化会议纪要报告 (Built-in Skill)
                    </h4>
                  </div>
                  <div className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-transparent">
                    {/* Visual Highlights */}
                    <div className="bg-white/5 rounded-[40px] border border-white/10 overflow-hidden shadow-2xl group">
                      <div className="aspect-[21/9] relative overflow-hidden">
                        {selectedMeeting.aiReportImageUrl ? (
                          <img src={selectedMeeting.aiReportImageUrl} alt="AI Report" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-emerald-500/20 to-purple-500/20 animate-pulse flex items-center justify-center">
                            <BrainCircuit className="w-20 h-20 text-white/10" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8 right-8">
                          <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-2">核心洞察：资源协调方案</p>
                          <h5 className="text-3xl font-display font-black text-white leading-tight">影视产研协同效率提升 <br /> <span className="text-emerald-400">资源锁定与预警机制</span></h5>
                        </div>
                      </div>
                    </div>

                    {/* Summary Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="md:col-span-2 space-y-4">
                        <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">AI 核心总结 (200字内)</div>
                        <div className="bg-white/5 p-8 rounded-[32px] border border-white/5">
                          <p className="text-xl text-white/90 leading-relaxed font-medium italic">“ {selectedMeeting.summary || 'AI 正在分析核心结论...'} ”</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">会议健康度</div>
                        <div className="bg-white/5 p-8 rounded-[32px] border border-white/5 flex flex-col items-center justify-center text-center space-y-2">
                          <div className="text-4xl font-display font-black text-emerald-400 tracking-tighter">94%</div>
                          <p className="text-[10px] text-white/40 uppercase tracking-widest">决策效率评分</p>
                        </div>
                      </div>
                    </div>

                    {/* Personal Focus Section */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h5 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-3">
                          <UserCheck className="w-4 h-4" /> 个人任务关注点 ({USER_EMAIL})
                        </h5>
                        <span className="text-[10px] text-white/20">更新于 2 分钟前</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedMeeting.actionItems?.map((item, i) => (
                          <div key={i} className="group bg-[#0c0c0c] border border-white/5 rounded-[24px] p-6 hover:border-emerald-500/30 transition-all flex items-start gap-4 shadow-xl">
                            <span className="text-3xl font-display font-black text-white/5 group-hover:text-emerald-500/20 transition-colors">0{i+1}</span>
                            <div className="space-y-2">
                              <p className="text-base text-white/80 font-bold group-hover:text-white transition-colors">{item}</p>
                              <div className="flex items-center gap-4 pt-2">
                                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold uppercase tracking-widest">待办</span>
                                <span className="text-[10px] text-white/20">优先级: 高</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer / Copyright */}
                    <div className="pt-12 border-t border-white/5 flex items-center justify-between text-[10px] text-white/20 font-mono uppercase tracking-widest">
                      <div className="flex items-center gap-4">
                        <span>Powered by AI Synthesis Engine v4.0</span>
                        <span>•</span>
                        <span>自动抓取自 {selectedMeeting.source}</span>
                      </div>
                      <span>© 2026 Production Intelligence System</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
