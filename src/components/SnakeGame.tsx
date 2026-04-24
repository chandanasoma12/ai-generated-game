import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Play, RotateCcw, Zap } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'GAME_OVER'>('IDLE');
  
  const snakeRef = useRef<Point[]>([{ x: 10, y: 10 }]);
  const foodRef = useRef<Point>({ x: 5, y: 5 });
  const directionRef = useRef<Point>({ x: 1, y: 0 });
  const lastMoveTimeRef = useRef<number>(0);
  const speedRef = useRef<number>(INITIAL_SPEED);
  const nextDirectionRef = useRef<Point>({ x: 1, y: 0 });

  const generateFood = useCallback((snake: Point[], gridWidth: number, gridHeight: number) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * gridWidth),
        y: Math.floor(Math.random() * gridHeight),
      };
      const isColliding = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isColliding) break;
    }
    foodRef.current = newFood;
  }, []);

  const resetGame = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    directionRef.current = { x: 1, y: 0 };
    nextDirectionRef.current = { x: 1, y: 0 };
    speedRef.current = INITIAL_SPEED;
    setScore(0);
    setGameState('PLAYING');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (directionRef.current.y === 0) nextDirectionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (directionRef.current.y === 0) nextDirectionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (directionRef.current.x === 0) nextDirectionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (directionRef.current.x === 0) nextDirectionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    let frameId: number;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const gameLoop = (timestamp: number) => {
      if (timestamp - lastMoveTimeRef.current > speedRef.current) {
        lastMoveTimeRef.current = timestamp;
        directionRef.current = nextDirectionRef.current;

        const newHead = {
          x: snakeRef.current[0].x + directionRef.current.x,
          y: snakeRef.current[0].y + directionRef.current.y,
        };

        const gridWidth = Math.floor(canvas.width / GRID_SIZE);
        const gridHeight = Math.floor(canvas.height / GRID_SIZE);

        // Collision check
        if (
          newHead.x < 0 || newHead.x >= gridWidth ||
          newHead.y < 0 || newHead.y >= gridHeight ||
          snakeRef.current.some(segment => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          setGameState('GAME_OVER');
          setHighScore(prev => Math.max(prev, score));
          return;
        }

        const newSnake = [newHead, ...snakeRef.current];

        // Food eating
        if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
          setScore(prev => prev + 10);
          speedRef.current = Math.max(50, speedRef.current - SPEED_INCREMENT);
          generateFood(newSnake, gridWidth, gridHeight);
        } else {
          newSnake.pop();
        }

        snakeRef.current = newSnake;
      }

      // Render
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Grid (Subtle)
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= canvas.width; x += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += GRID_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw Food
      ctx.fillStyle = '#d946ef'; // Fuchsia
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#d946ef';
      ctx.beginPath();
      ctx.arc(
        foodRef.current.x * GRID_SIZE + GRID_SIZE / 2,
        foodRef.current.y * GRID_SIZE + GRID_SIZE / 2,
        GRID_SIZE / 2 - 2,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Draw Snake
      snakeRef.current.forEach((segment, index) => {
        const opacity = Math.max(0.2, 1 - (index / snakeRef.current.length) * 0.8);
        ctx.fillStyle = index === 0 ? '#22d3ee' : `rgba(34, 211, 238, ${opacity})`;
        ctx.shadowBlur = index === 0 ? 15 : 5;
        ctx.shadowColor = '#22d3ee';
        
        const padding = index === 0 ? 1 : 2;
        ctx.fillRect(
          segment.x * GRID_SIZE + padding,
          segment.y * GRID_SIZE + padding,
          GRID_SIZE - padding * 2,
          GRID_SIZE - padding * 2
        );
      });

      frameId = requestAnimationFrame(gameLoop);
    };

    frameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(frameId);
  }, [gameState, score, generateFood]);

  // Resize handler
  useEffect(() => {
    const resize = () => {
      if (containerRef.current && canvasRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = Math.floor(width / GRID_SIZE) * GRID_SIZE;
        canvasRef.current.height = Math.floor(height / GRID_SIZE) * GRID_SIZE;
      }
    };

    const observer = new ResizeObserver(resize);
    if (containerRef.current) observer.observe(containerRef.current);
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center">
      <canvas ref={canvasRef} className="block mx-auto" />

      {/* Game UI Overlay - DESIGN MATCH */}
      <div className="absolute bottom-4 left-4 pointer-events-none">
        <span className="px-3 py-1 bg-black/80 border border-cyan-500/50 rounded-full text-[10px] text-cyan-400 font-mono tracking-widest uppercase">
          LVL_{Math.floor(score / 50 + 1).toString().padStart(2, '0')}: {gameState === 'PLAYING' ? 'READY_PLAYER_01' : 'IDLE_STATUS'}
        </span>
      </div>

      <div className="absolute top-4 right-4 text-right pointer-events-none">
        <p className="text-[9px] text-slate-500 font-mono uppercase tracking-[0.2em] mb-1">Score Monitor</p>
        <p className="text-2xl font-mono text-fuchsia-400 font-bold tabular-nums">{score.toString().padStart(5, '0')}</p>
      </div>

      <AnimatePresence>
        {gameState !== 'PLAYING' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-30"
          >
            {gameState === 'IDLE' ? (
              <>
                <motion.div 
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-fuchsia-600 rounded-lg flex items-center justify-center text-3xl font-black mb-6 shadow-2xl"
                >
                  S
                </motion.div>
                <h2 className="text-3xl font-black tracking-tighter text-white mb-2 italic">NEON STRIKE</h2>
                <p className="text-slate-400 text-xs font-mono mb-8 uppercase tracking-widest opacity-60">Neural Uplink Ready</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetGame}
                  className="px-10 py-3 bg-white text-black font-black text-sm rounded-full transition-shadow hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] uppercase tracking-[0.2em]"
                >
                  Initiate Session
                </motion.button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-2 italic">SESSION_TERMINATED</h2>
                <p className="text-xl font-mono text-white mb-8">FINAL_RESULT: {score}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetGame}
                  className="px-10 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white font-black text-sm rounded-full shadow-lg p-0.5"
                >
                  <div className="bg-black hover:bg-black/80 rounded-full px-10 py-3 transition-colors">
                    REBOOT_SYNAPSE
                  </div>
                </motion.button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
