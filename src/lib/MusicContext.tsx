import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
}

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Electric Echoes',
    artist: 'Synth-Wave Core • AI Gen',
    cover: 'https://picsum.photos/seed/cyber/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: '2',
    title: 'Cybernetic Pulse',
    artist: 'Data-Stream Ambient • AI Gen',
    cover: 'https://picsum.photos/seed/neon/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'Vapor Drive',
    artist: 'Retro-Futurist Low-Fi • AI Gen',
    cover: 'https://picsum.photos/seed/glitch/400/400',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

interface MusicContextType {
  currentIndex: number;
  isPlaying: boolean;
  progress: number;
  duration: number;
  currentTime: number;
  currentTrack: Track;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.url);
      audioRef.current.addEventListener('timeupdate', () => {
        if (audioRef.current) {
          const curr = audioRef.current.currentTime;
          const dur = audioRef.current.duration;
          setCurrentTime(curr);
          setDuration(dur || 0);
          setProgress((curr / dur) * 100 || 0);
        }
      });
      audioRef.current.addEventListener('ended', nextTrack);
    } else {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) audioRef.current.play();
    }

    return () => {
        // Cleanup listener if needed or keep same audio object
    };
  }, [currentIndex]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentIndex(prev => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
  const selectTrack = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  return (
    <MusicContext.Provider value={{ 
      currentIndex, isPlaying, progress, duration, currentTime, currentTrack,
      togglePlay, nextTrack, prevTrack, selectTrack 
    }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) throw new Error('useMusic must be used within MusicProvider');
  return context;
}
