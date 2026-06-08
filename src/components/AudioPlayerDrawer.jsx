import React, { useRef, useEffect, useState } from 'react';
import { FiPlay, FiPause, FiVolume2, FiVolumeX, FiX, FiSquare } from 'react-icons/fi';
import { useAudioStore } from '../store/useAudioStore';

const AudioPlayerDrawer = () => {
  const currentTrack = useAudioStore((state) => state.currentTrack);
  const currentAlbum = useAudioStore((state) => state.currentAlbum);
  const isPlaying = useAudioStore((state) => state.isPlaying);
  const volume = useAudioStore((state) => state.volume);
  const playTrack = useAudioStore((state) => state.playTrack);
  const togglePlay = useAudioStore((state) => state.togglePlay);
  const setVolume = useAudioStore((state) => state.setVolume);
  const stopTrack = useAudioStore((state) => state.stopTrack);
  const setAudioElement = useAudioStore((state) => state.setAudioElement);

  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(volume);

  useEffect(() => {
    if (audioRef.current) {
      setAudioElement(audioRef.current);
    }
  }, [audioRef, setAudioElement]);

  // Handle play/pause sync manually if the audio elements load or pause states shift
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleAudioEnded = () => {
    stopTrack();
    setCurrentTime(0);
  };

  const handleProgressChange = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleVolumeToggle = () => {
    if (isMuted) {
      setVolume(prevVolume);
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-md border-t border-white/10 px-4 py-3 sm:px-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
      {/* Hidden Native Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleAudioEnded}
      />

      {/* Track info & visualizer */}
      <div className="flex items-center space-x-4 w-full md:w-1/4">
        {currentAlbum && (
          <img
            src={currentAlbum.coverImage}
            alt={currentAlbum.title}
            className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-white/10 shadow-lg"
          />
        )}
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-white truncate">{currentTrack.title}</h4>
          <p className="text-xs text-primary truncate font-semibold">
            {currentAlbum?.title} ({currentAlbum?.type})
          </p>
        </div>
        
        {/* Visualizer bars */}
        {isPlaying && (
          <div className="flex items-end space-x-[2px] h-6 flex-shrink-0 pl-2">
            <div className="visualizer-bar" style={{ animationDelay: '0s' }}></div>
            <div className="visualizer-bar" style={{ animationDelay: '0.2s' }}></div>
            <div className="visualizer-bar" style={{ animationDelay: '0.4s' }}></div>
            <div className="visualizer-bar" style={{ animationDelay: '0.1s' }}></div>
          </div>
        )}
      </div>

      {/* Controls & Progress bar */}
      <div className="flex-1 flex flex-col items-center gap-2 w-full max-w-xl">
        <div className="flex items-center space-x-6">
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-primary text-navy-900 flex items-center justify-center hover:bg-secondary transition-colors glow-primary"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <FiPause className="text-lg" /> : <FiPlay className="text-lg translate-x-[1px]" />}
          </button>
          <button
            onClick={stopTrack}
            className="w-8 h-8 rounded-full bg-navy-800 text-slate-400 flex items-center justify-center hover:bg-navy-700 hover:text-white transition-colors"
            aria-label="Stop"
          >
            <FiSquare className="text-xs" />
          </button>
        </div>

        {/* Progress Slider */}
        <div className="w-full flex items-center space-x-3 text-xs text-slate-400">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleProgressChange}
            className="flex-1 h-1 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume slider & exit */}
      <div className="flex items-center justify-end space-x-4 w-full md:w-1/4">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleVolumeToggle}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Toggle mute"
          >
            {isMuted || volume === 0 ? <FiVolumeX className="text-lg" /> : <FiVolume2 className="text-lg" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-20 h-1 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>
        
        <button
          onClick={stopTrack}
          className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/5 transition-all"
          aria-label="Close Player"
        >
          <FiX className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default AudioPlayerDrawer;
