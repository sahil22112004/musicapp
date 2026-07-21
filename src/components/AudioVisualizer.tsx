import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  barCount?: number;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isPlaying, barCount = 32 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const barWidth = (width / barCount) - 2;

      phase += 0.08;

      for (let i = 0; i < barCount; i++) {
        let barHeight = 4; // default resting height
        
        if (isPlaying) {
          // Dynamic sine + pseudo-random spectrum animation
          const sin1 = Math.sin(phase + i * 0.3);
          const sin2 = Math.cos(phase * 1.5 + i * 0.2);
          const factor = Math.abs(sin1 * 0.6 + sin2 * 0.4);
          barHeight = Math.max(6, factor * (height * 0.85));
        }

        const x = i * (barWidth + 2);
        const y = height - barHeight;

        // Gradient from Purple to Cyan to Pink
        const gradient = ctx.createLinearGradient(0, height, 0, 0);
        gradient.addColorStop(0, 'rgba(139, 92, 246, 0.8)');
        gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.9)');
        gradient.addColorStop(1, 'rgba(236, 72, 153, 1)');

        ctx.fillStyle = gradient;
        
        // Rounded bar top
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, [3, 3, 0, 0]);
        ctx.fill();

        // Top cap glow dot if playing
        if (isPlaying && barHeight > 15) {
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#EC4899';
          ctx.fillRect(x, y, barWidth, 2);
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, barCount]);

  return (
    <div className="visualizer-container" style={{ width: '100%', height: '60px', display: 'flex', alignItems: 'center' }}>
      <canvas
        ref={canvasRef}
        width={400}
        height={60}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
};
