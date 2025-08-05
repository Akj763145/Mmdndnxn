import { useState, useRef, useEffect, useCallback } from 'react';
import { Track, PlayerState } from '../types/music';

export const useAudioPlayer = (tracks: Track[]) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTrack: null,
    currentTime: 0,
    volume: 0.7,
    isMuted: false,
    isShuffled: false,
    repeatMode: 'none'
  });

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  useEffect(() => {
    audioRef.current = new Audio();
    const audio = audioRef.current;

    const updateTime = () => {
      setPlayerState(prev => ({
        ...prev,
        currentTime: audio.currentTime
      }));
    };

    const handleEnded = () => {
      if (playerState.repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, [playerState.repeatMode]);

  useEffect(() => {
    if (tracks.length > 0 && !playerState.currentTrack) {
      setPlayerState(prev => ({
        ...prev,
        currentTrack: tracks[0]
      }));
    }
  }, [tracks, playerState.currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && playerState.currentTrack) {
      audio.src = playerState.currentTrack.audioUrl;
      audio.volume = playerState.isMuted ? 0 : playerState.volume;
    }
  }, [playerState.currentTrack, playerState.volume, playerState.isMuted]);

  const playTrack = useCallback((track: Track) => {
    const audio = audioRef.current;
    if (!audio) return;

    setPlayerState(prev => ({
      ...prev,
      currentTrack: track,
      isPlaying: true,
      currentTime: 0
    }));

    const trackIndex = tracks.findIndex(t => t.id === track.id);
    if (trackIndex !== -1) {
      setCurrentTrackIndex(trackIndex);
    }

    audio.src = track.audioUrl;
    audio.currentTime = 0;
    audio.play().catch(console.error);
  }, [tracks]);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !playerState.currentTrack) return;

    if (playerState.isPlaying) {
      audio.pause();
      setPlayerState(prev => ({ ...prev, isPlaying: false }));
    } else {
      audio.play().catch(console.error);
      setPlayerState(prev => ({ ...prev, isPlaying: true }));
    }
  }, [playerState.isPlaying, playerState.currentTrack]);

  const playNext = useCallback(() => {
    if (tracks.length === 0) return;

    let nextIndex;
    if (playerState.isShuffled) {
      nextIndex = Math.floor(Math.random() * tracks.length);
    } else {
      nextIndex = (currentTrackIndex + 1) % tracks.length;
    }

    playTrack(tracks[nextIndex]);
  }, [tracks, currentTrackIndex, playerState.isShuffled, playTrack]);

  const playPrevious = useCallback(() => {
    if (tracks.length === 0) return;

    let prevIndex;
    if (playerState.isShuffled) {
      prevIndex = Math.floor(Math.random() * tracks.length);
    } else {
      prevIndex = currentTrackIndex === 0 ? tracks.length - 1 : currentTrackIndex - 1;
    }

    playTrack(tracks[prevIndex]);
  }, [tracks, currentTrackIndex, playerState.isShuffled, playTrack]);

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
      setPlayerState(prev => ({ ...prev, currentTime: time }));
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    const audio = audioRef.current;
    setPlayerState(prev => ({ ...prev, volume, isMuted: false }));
    if (audio) {
      audio.volume = volume;
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    setPlayerState(prev => ({ ...prev, isMuted: !prev.isMuted }));
    if (audio) {
      audio.volume = playerState.isMuted ? playerState.volume : 0;
    }
  }, [playerState.isMuted, playerState.volume]);

  const toggleShuffle = useCallback(() => {
    setPlayerState(prev => ({ ...prev, isShuffled: !prev.isShuffled }));
  }, []);

  const toggleRepeat = useCallback(() => {
    setPlayerState(prev => ({
      ...prev,
      repeatMode: prev.repeatMode === 'none' ? 'all' : prev.repeatMode === 'all' ? 'one' : 'none'
    }));
  }, []);

  return {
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
  };
};