import React from 'react';
import { Track } from '../types/music';

interface TrackInfoProps {
  track: Track | null;
}

export const TrackInfo: React.FC<TrackInfoProps> = ({ track }) => {
  if (!track) {
    return (
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-white/10 rounded-lg animate-pulse" />
        <div className="flex-1">
          <div className="h-4 bg-white/10 rounded mb-2 animate-pulse" />
          <div className="h-3 bg-white/10 rounded w-2/3 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <div className="relative group">
        <img
          src={track.coverUrl}
          alt={`${track.album} cover`}
          className="w-16 h-16 rounded-lg shadow-lg object-cover transition-transform duration-200 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-white truncate">
          {track.title}
        </h3>
        <p className="text-gray-300 truncate">
          {track.artist} • {track.album}
        </p>
      </div>
    </div>
  );
};