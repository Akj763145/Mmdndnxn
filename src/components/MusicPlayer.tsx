import React, { useEffect } from 'react';
import { PlayerControls } from './PlayerControls';
import { ProgressBar } from './ProgressBar';
import { VolumeControl } from './VolumeControl';
import { TrackInfo } from './TrackInfo';
import { WaveformVisualizer } from './WaveformVisualizer';
import { Playlist } from './Playlist';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { mockTracks } from '../data/mockTracks';

export const MusicPlayer: React.FC = () => {
  const {
    playerState,
    playTrack,
    togglePlayPause,
    playNext,
    playPrevious,
    seekTo,
    setVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat
  } = useAudioPlayer(mockTracks);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'ArrowLeft':
          playPrevious();
          break;
        case 'ArrowRight':
          playNext();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [togglePlayPause, playNext, playPrevious]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-screen">
          {/* Main Player */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 flex-1 border border-white/20 shadow-2xl">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
                  Music Player
                </h1>
                <p className="text-gray-300">Immerse yourself in the sound</p>
              </div>

              {/* Album Art & Visualizer */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative mb-6">
                  {playerState.currentTrack ? (
                    <div className="relative">
                      <img
                        src={playerState.currentTrack.coverUrl}
                        alt={`${playerState.currentTrack.album} cover`}
                        className="w-80 h-80 rounded-2xl shadow-2xl object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
                    </div>
                  ) : (
                    <div className="w-80 h-80 bg-white/10 rounded-2xl animate-pulse" />
                  )}
                </div>

                <WaveformVisualizer 
                  isPlaying={playerState.isPlaying}
                  className="mb-6"
                />
              </div>

              {/* Track Info */}
              <div className="mb-8">
                <TrackInfo track={playerState.currentTrack} />
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <ProgressBar
                  currentTime={playerState.currentTime}
                  duration={playerState.currentTrack?.duration || 0}
                  onSeek={seekTo}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <VolumeControl
                  volume={playerState.volume}
                  isMuted={playerState.isMuted}
                  onVolumeChange={setVolume}
                  onToggleMute={toggleMute}
                />

                <PlayerControls
                  isPlaying={playerState.isPlaying}
                  isShuffled={playerState.isShuffled}
                  repeatMode={playerState.repeatMode}
                  onPlayPause={togglePlayPause}
                  onPrevious={playPrevious}
                  onNext={playNext}
                  onToggleShuffle={toggleShuffle}
                  onToggleRepeat={toggleRepeat}
                />

                <div className="w-32" /> {/* Spacer for balance */}
              </div>
            </div>
          </div>

          {/* Playlist */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 h-full border border-white/20 shadow-2xl overflow-y-auto">
              <Playlist
                tracks={mockTracks}
                currentTrack={playerState.currentTrack}
                isPlaying={playerState.isPlaying}
                onTrackSelect={playTrack}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};