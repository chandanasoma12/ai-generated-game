import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { useMusic } from '../lib/MusicContext';

export default function MusicControls() {
  const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack, progress, currentTime, duration } = useMusic();

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <footer className="mt-8 flex items-center justify-between bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-2xl relative z-30">
      <div className="flex items-center gap-4 w-1/4">
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-fuchsia-600 rounded-lg flex items-center justify-center text-xl font-bold shadow-lg text-white">
          {currentTrack.title[0]}
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-bold text-white tracking-tight">{currentTrack.title}</p>
          <p className="text-[10px] text-slate-500 font-mono italic">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex-1 max-w-lg">
        <div className="flex items-center justify-center gap-8 mb-3">
          <button 
            onClick={prevTrack}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button 
            onClick={nextTrack}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-slate-500 w-8">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_8px_#22d3ee]"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
            />
          </div>
          <span className="text-[10px] font-mono text-slate-500 w-8">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="w-1/4 flex justify-end gap-6">
         <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-slate-500" />
            <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-slate-400"></div>
            </div>
         </div>
      </div>
    </footer>
  );
}
