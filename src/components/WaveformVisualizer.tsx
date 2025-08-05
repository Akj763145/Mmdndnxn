import React, { useEffect, useRef } from 'react';

interface WaveformVisualizerProps {
  isPlaying: boolean;
  className?: string;
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({ 
  isPlaying, 
  className = '' 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bars = 32;
    const barWidth = canvas.width / bars;
    let animationTime = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < bars; i++) {
        const barHeight = isPlaying 
          ? Math.abs(Math.sin(animationTime * 0.02 + i * 0.5)) * canvas.height * 0.8 + 10
          : Math.random() * 20 + 5;
        
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, '#EC4899');
        gradient.addColorStop(0.5, '#6366F1');
        gradient.addColorStop(1, '#06B6D4');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(
          i * barWidth + 2,
          canvas.height - barHeight,
          barWidth - 4,
          barHeight
        );
      }
      
      if (isPlaying) {
        animationTime++;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={80}
      className={`rounded-lg ${className}`}
    />
  );
};