import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import { useMusic, TRACKS } from '../lib/MusicContext';

interface MusicPlayerProps {
  variant?: 'playlist';
}

export default function MusicPlayer({ variant = 'playlist' }: MusicPlayerProps) {
  const { currentIndex, isPlaying, selectTrack } = useMusic();

  return (
    <div className="space-y-3">
      {TRACKS.map((track, index) => {
        const isActive = currentIndex === index;
        return (
          <motion.div
            key={track.id}
            onClick={() => selectTrack(index)}
            className={`group cursor-pointer p-3 rounded-xl border transition-all ${
              isActive 
                ? 'bg-cyan-500/10 border-cyan-500/20' 
                : 'hover:bg-slate-800/50 border-transparent'
            }`}
          >
            <p className={`text-[10px] font-bold mb-1 font-mono uppercase tracking-widest ${isActive ? 'text-cyan-400' : 'text-slate-600'}`}>
              {index + 1 < 10 ? `0${index + 1}` : index + 1} / {isActive ? 'NOW PLAYING' : 'READY'}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-slate-400'}`}>{track.title}</p>
                <p className="text-[11px] text-slate-500 italic font-mono">{track.artist}</p>
              </div>
              {isActive && isPlaying && (
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
