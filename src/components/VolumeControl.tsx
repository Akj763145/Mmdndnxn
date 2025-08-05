import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface VolumeControlProps {
  volume: number;
  isMuted: boolean;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
}

export const VolumeControl: React.FC<VolumeControlProps> = ({
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute
}) => {
  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newVolume = Math.max(0, Math.min(1, clickX / rect.width));
    onVolumeChange(newVolume);
  };

  return (
    <div className="flex items-center space-x-3 group">
      <button
        onClick={onToggleMute}
        className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-gray-300" />
        ) : (
          <Volume2 className="w-5 h-5 text-gray-300" />
        )}
      </button>
      <div
        className="w-20 h-2 bg-white/20 rounded-full cursor-pointer"
        onClick={handleVolumeClick}
      >
        <div
          className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full relative transition-all duration-200 group-hover:shadow-lg group-hover:shadow-blue-500/25"
          style={{ width: `${isMuted ? 0 : volume * 100}%` }}
        >
          <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </div>
      </div>
    </div>
  );
};