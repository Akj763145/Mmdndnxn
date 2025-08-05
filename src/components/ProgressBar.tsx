import React from 'react';

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentTime,
  duration,
  onSeek
}) => {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    onSeek(newTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center space-x-3">
      <span className="text-sm text-gray-300 font-medium min-w-[40px]">
        {formatTime(currentTime)}
      </span>
      <div
        className="flex-1 h-2 bg-white/20 rounded-full cursor-pointer group"
        onClick={handleClick}
      >
        <div
          className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full relative transition-all duration-200 group-hover:shadow-lg group-hover:shadow-purple-500/25"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </div>
      </div>
      <span className="text-sm text-gray-300 font-medium min-w-[40px]">
        {formatTime(duration)}
      </span>
    </div>
  );
};