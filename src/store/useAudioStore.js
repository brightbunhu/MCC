import { create } from 'zustand';

export const useAudioStore = create((set, get) => ({
  currentTrack: null,
  currentAlbum: null,
  isPlaying: false,
  volume: 0.8,
  audioElement: null,

  setAudioElement: (element) => set({ audioElement: element }),

  playTrack: (track, album) => {
    const { audioElement, currentTrack } = get();
    
    if (currentTrack && currentTrack.id === track.id) {
      get().togglePlay();
      return;
    }

    set({ currentTrack: track, currentAlbum: album, isPlaying: true });
    
    if (audioElement) {
      audioElement.src = track.fileUrl;
      audioElement.play().catch(err => console.log("Audio playback error:", err));
    }
  },

  togglePlay: () => {
    const { isPlaying, audioElement } = get();
    if (!audioElement) return;

    if (isPlaying) {
      audioElement.pause();
      set({ isPlaying: false });
    } else {
      audioElement.play().catch(err => console.log("Audio play error:", err));
      set({ isPlaying: true });
    }
  },

  setVolume: (vol) => {
    const { audioElement } = get();
    if (audioElement) {
      audioElement.volume = vol;
    }
    set({ volume: vol });
  },

  stopTrack: () => {
    const { audioElement } = get();
    if (audioElement) {
      audioElement.pause();
      audioElement.src = '';
    }
    set({ currentTrack: null, currentAlbum: null, isPlaying: false });
  }
}));
