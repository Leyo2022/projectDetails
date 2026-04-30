import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Sparkles, Send, History, X } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface AICopilotProps {
  mode?: 'floating' | 'embedded';
}

export const AICopilot: React.FC<AICopilotProps> = ({ mode = 'floating' }) => {
  const [isOpen, setIsOpen] = useState(mode === 'embedded');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "您好！我是您的 Cine-AI 创意副驾驶。今天我能为您在《霓虹地平线》的项目管理中提供什么帮助？" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `你是一个专业的影视制作 AI 助手。当前项目是《霓虹地平线》。
        项目阶段：拍摄中。健康指数：88%。
        核心主创：导演-张艺谋，制片人-Sarah Jenkins，摄影指导-罗杰·狄金斯。
        当前拍摄场次：第43场“天台对峙”，进度65%。
        关键资产：定制概念跑车(就绪)，外星生物模型(制作中)。
        最近会议：1. 剧本围读会议 (2026-03-15) - 讨论了第42场戏的飞车追逐细节。 2. 美术风格定调 (2026-03-10) - 确定了赛博朋克风格主色调。
        用户说：${userText}
        请用中文回答，保持专业、高效的制片人语气。如果用户问到具体的人员、场景、资产或会议内容，请根据上述信息回答。`,
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "抱歉，我无法处理该请求。" }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "连接 AI 核心失败。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const ChatContent = (
    <div className={`flex flex-col h-full ${mode === 'embedded' ? 'bg-white/[0.02] rounded-3xl border border-white/5 overflow-hidden' : ''}`}>
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Sparkles className="w-4 h-4 text-black" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm">Cine-AI 创意副驾驶</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest">在线</span>
            </div>
          </div>
        </div>
        {mode === 'floating' && (
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <X className="w-5 h-5 text-white/40" />
          </button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] p-4 rounded-2xl text-xs leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-white text-black rounded-tr-none shadow-xl' 
                : 'bg-white/5 border border-white/10 text-white/80 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-white/10 bg-black/20">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="询问任何关于项目的问题..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-xs focus:outline-none focus:border-emerald-500/50 transition-colors placeholder:text-white/20"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-white text-black hover:bg-emerald-400 transition-colors disabled:opacity-50 shadow-lg"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-4 text-[9px] text-white/20 uppercase tracking-widest font-mono">
          <button className="hover:text-white transition-colors flex items-center gap-1">
            <History className="w-3 h-3" /> 历史记录
          </button>
          <button className="hover:text-white transition-colors flex items-center gap-1">
            <MessageSquare className="w-3 h-3" /> 日志
          </button>
        </div>
      </div>
    </div>
  );

  if (mode === 'embedded') {
    return ChatContent;
  }

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl z-50 group"
      >
        <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            className="fixed top-0 right-0 bottom-0 w-[400px] glass border-l border-white/10 z-[60] flex flex-col"
          >
            {ChatContent}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
