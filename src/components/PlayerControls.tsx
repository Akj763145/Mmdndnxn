import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1 } from 'lucide-react';

interface PlayerControlsProps {
  isPlaying: boolean;
  isShuffled: boolean;
  repeatMode: 'none' | 'one' | 'all';
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  isShuffled,
  repeatMode,
  onPlayPause,
  onPrevious,
  onNext,
  onToggleShuffle,
  onToggleRepeat
}) => {
  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 'one':
        return <Repeat1 className="w-5 h-5" />;
      case 'all':
        return <Repeat className="w-5 h-5" />;
      default:
        return <Repeat className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex items-center justify-center space-x-4">
      <button
        onClick={onToggleShuffle}
        className={`p-2 rounded-full transition-all duration-200 hover:scale-110 ${
          isShuffled
            ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
            : 'bg-white/10 hover:bg-white/20 text-gray-300'
        }`}
      >
        <Shuffle className="w-5 h-5" />
      </button>

      <button
        onClick={onPrevious}
        className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110 text-gray-300"
      >
        <SkipBack className="w-6 h-6" />
      </button>

      <button
        onClick={onPlayPause}
        className="p-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition-all duration-200 hover:scale-105 shadow-lg shadow-purple-500/25 text-white"
      >
        {isPlaying ? (
          <Pause className="w-8 h-8" />
        ) : (
          <Play className="w-8 h-8 ml-1" />
        )}
      </button>

      <button
        onClick={onNext}
        className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110 text-gray-300"
      >
        <SkipForward className="w-6 h-6" />
      </button>

      <button
        onClick={onToggleRepeat}
        className={`p-2 rounded-full transition-all duration-200 hover:scale-110 ${
          repeatMode !== 'none'
            ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
            : 'bg-white/10 hover:bg-white/20 text-gray-300'
        }`}
      >
        {getRepeatIcon()}
      </button>
    </div>
  );
};