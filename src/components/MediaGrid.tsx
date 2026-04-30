import React from 'react';
import { motion } from 'motion/react';
import { Folder, FileVideo, MoreVertical, MessageSquare, Clock, HardDrive, Play, ChevronRight } from 'lucide-react';
import { Project, MediaAsset, Folder as FolderType } from '../types';
import { VideoPreview } from './VideoPreview';

interface MediaGridProps {
  project: Project;
  pinnedFields?: any[];
}

export const MediaGrid: React.FC<MediaGridProps> = ({ project }) => {
  return (
    <div className="p-8 space-y-12">
      {/* Media Assets Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
            <FileVideo className="w-4 h-4" /> 核心输出 / 剪辑成片 ({project.mediaAssets?.length || 0})
          </h3>
          <div className="flex items-center gap-4">
            <select className="bg-white/5 border border-white/10 rounded-lg text-xs px-3 py-1.5 text-white/60 outline-none focus:border-blue-500/50">
              <option>按修改时间排序</option>
              <option>按名称排序</option>
              <option>按大小排序</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-8">
          {project.mediaAssets?.map((asset) => (
            <motion.div
              key={asset.id}
              whileHover={{ y: -4 }}
              className="group cursor-pointer flex flex-col"
            >
              {/* Video Preview with Scrubbing */}
              <VideoPreview 
                thumbnail={asset.thumbnail}
                videoUrl={asset.videoUrl}
                name={asset.name}
                duration={asset.duration}
                status={asset.status}
              />

              {/* Metadata */}
              <div className="px-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-bold text-white/90 group-hover:text-blue-400 transition-colors truncate pr-4">
                    {asset.name}
                  </h4>
                  <button className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-white/40" />
                  </button>
                </div>
                
                <div className="flex items-center gap-4 text-[10px] text-white/30 font-mono">
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-3 h-3" />
                    <span>{asset.commentsCount}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <HardDrive className="w-3 h-3" />
                    <span>{asset.size}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>2h ago</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Upload Placeholder */}
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="aspect-video rounded-2xl border-2 border-dashed border-white/10 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
              <Play className="w-5 h-5 text-white/20 group-hover:text-blue-400 rotate-90" />
            </div>
            <span className="text-xs font-bold text-white/20 group-hover:text-blue-400">上传新版本 / 剪辑片段</span>
          </motion.div>
        </div>
      </section>

      {/* Folders Section */}
      {project.folders && project.folders.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
              <Folder className="w-4 h-4" /> 文件夹 ({project.folders.length})
            </h3>
            <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
              查看全部 <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {project.folders.map((folder) => (
              <motion.div
                key={folder.id}
                whileHover={{ y: -4 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] rounded-2xl bg-white/5 border border-white/10 overflow-hidden relative mb-3">
                  {/* Folder Preview Stack */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3/4 h-3/4 bg-white/10 rounded-lg transform -rotate-6 translate-x-2 translate-y-2" />
                    <div className="w-3/4 h-3/4 bg-white/20 rounded-lg transform rotate-3 -translate-x-1 -translate-y-1" />
                    <div className="w-3/4 h-3/4 bg-emerald-500/20 border border-emerald-500/40 rounded-lg flex items-center justify-center relative z-10">
                      <Folder className="w-12 h-12 text-emerald-400" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-bold bg-white text-black px-3 py-1 rounded-full">打开文件夹</span>
                  </div>
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">{folder.name}</h4>
                    <p className="text-[10px] text-white/40 font-mono mt-0.5">{folder.itemsCount} 个项目</p>
                  </div>
                  <button className="p-1 hover:bg-white/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4 text-white/40" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
