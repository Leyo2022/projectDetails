import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';

interface VideoPreviewProps {
  thumbnail: string;
  videoUrl?: string;
  name: string;
  duration?: string;
  status?: string;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ 
  thumbnail, 
  videoUrl, 
  name, 
  duration, 
  status 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !videoRef.current || !isLoaded) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    
    // Set progress immediately for UI feedback
    setProgress(percentage * 100);
    
    // Scrub video
    if (videoRef.current.duration && isFinite(videoRef.current.duration)) {
      videoRef.current.currentTime = videoRef.current.duration * percentage;
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked, but we're scrubbing anyway
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setProgress(0);
  };

  return (
    <div 
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="aspect-video rounded-2xl bg-white/5 border border-white/10 overflow-hidden relative mb-4 shadow-2xl group-hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
    >
      {/* Static Thumbnail */}
      <img 
        src={thumbnail} 
        alt={name}
        className={`w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${isHovering && isLoaded ? 'opacity-0' : 'opacity-100'}`}
        referrerPolicy="no-referrer"
      />

      {/* Video Preview */}
      {videoUrl && (
        <video
          ref={videoRef}
          src={videoUrl}
          muted
          playsInline
          loop
          onLoadedMetadata={() => setIsLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${isHovering && isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />
      
      {/* Duration Badge */}
      <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold z-10">
        {duration}
      </div>

      {/* Status Badge */}
      <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-emerald-500/80 backdrop-blur-md text-[10px] font-bold text-white shadow-lg z-10">
        {status}
      </div>

      {/* Hover Play Button */}
      <AnimatePresence>
        {!isHovering && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-14 h-14 rounded-full bg-blue-500/20 backdrop-blur-sm flex items-center justify-center border border-white/10">
              <Play className="w-6 h-6 text-white fill-current ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scrubbing Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
        <motion.div 
          className="h-full bg-blue-500 neon-glow-blue"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
        />
      </div>

      {/* Scrubbing Indicator (Vertical Line) */}
      <AnimatePresence>
        {isHovering && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-y-0 w-px bg-white/50 z-20 pointer-events-none"
            style={{ left: `${progress}%` }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
