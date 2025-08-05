import React from 'react';
import { Play, Pause } from 'lucide-react';
import { Track } from '../types/music';

interface PlaylistProps {
  tracks: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  onTrackSelect: (track: Track) => void;
}

export const Playlist: React.FC<PlaylistProps> = ({
  tracks,
  currentTrack,
  isPlaying,
  onTrackSelect
}) => {
  const formatDuration = (duration: number) => {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-2">
      <h2 className="text-xl font-bold text-white mb-4">Now Playing</h2>
      {tracks.map((track) => {
        const isCurrentTrack = currentTrack?.id === track.id;
        const isCurrentlyPlaying = isCurrentTrack && isPlaying;

        return (
          <div
            key={track.id}
            onClick={() => onTrackSelect(track)}
            className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/10 group ${
              isCurrentTrack ? 'bg-white/20' : ''
            }`}
          >
            <div className="relative">
              <img
                src={track.coverUrl}
                alt={`${track.album} cover`}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                {isCurrentlyPlaying ? (
                  <Pause className="w-4 h-4 text-white" />
                ) : (
                  <Play className="w-4 h-4 text-white ml-0.5" />
                )}
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <p className={`font-medium truncate ${
                isCurrentTrack ? 'text-white' : 'text-gray-200'
              }`}>
                {track.title}
              </p>
              <p className="text-sm text-gray-400 truncate">
                {track.artist}
              </p>
            </div>
            
            <div className="text-sm text-gray-400">
              {formatDuration(track.duration)}
            </div>
          </div>
        );
      })}
    </div>
  );
};