import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiPlay, FiVolume2, FiMusic, FiChevronLeft, FiShare2, FiYoutube } from 'react-icons/fi';
import { FaSpotify, FaApple } from 'react-icons/fa';
import { useCMSStore } from '../../store/useCMSStore';
import { useAudioStore } from '../../store/useAudioStore';
import PageTransition from '../../components/PageTransition';

const MusicDetails = () => {
  const { id } = useParams();
  const music = useCMSStore((state) => state.music);
  const playTrack = useAudioStore((state) => state.playTrack);
  const currentTrack = useAudioStore((state) => state.currentTrack);
  const isPlaying = useAudioStore((state) => state.isPlaying);

  const album = music.find((m) => m.id === id);

  if (!album) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
          <FiMusic className="mx-auto text-red-500 text-5xl" />
          <h2 className="text-2xl font-bold text-white">Album Not Found</h2>
          <p className="text-slate-400 text-sm">The release you are looking for does not exist or has been deleted.</p>
          <Link to="/music" className="inline-block px-6 py-2 bg-primary text-navy-900 rounded-full font-bold text-sm">
            Back to Library
          </Link>
        </div>
      </PageTransition>
    );
  }

  const isTrackPlaying = (trackId) => {
    return isPlaying && currentTrack && currentTrack.id === trackId;
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Back Link */}
        <Link 
          to="/music" 
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold"
        >
          <FiChevronLeft />
          <span>Back to Library</span>
        </Link>

        {/* Album Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Cover Art */}
          <div className="lg:col-span-1">
            <img 
              src={album.coverImage} 
              alt={album.title} 
              className="w-full aspect-square object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>

          {/* Details & description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {album.type}
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                {album.title}
              </h1>
              <p className="text-xs text-slate-500 font-semibold">
                Release Date: {album.releaseDate} &bull; {album.tracks?.length || 0} Tracks Available
              </p>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {album.description}
            </p>

            {/* Quick Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  if (album.tracks && album.tracks.length > 0) {
                    playTrack(album.tracks[0], album);
                  }
                }}
                className="flex items-center space-x-2 px-6 py-3 bg-primary text-navy-900 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-secondary transition-colors"
              >
                <FiPlay className="text-sm" />
                <span>Play Release Preview</span>
              </button>

              {/* Streaming Widget Links */}
              <div className="flex items-center space-x-3 bg-white/5 border border-white/5 px-4 py-2 rounded-full">
                <a 
                  href={album.spotifyUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-slate-400 hover:text-green-500 transition-colors flex items-center space-x-1 text-xs"
                  title="Spotify"
                >
                  <FaSpotify className="text-base" />
                  <span className="hidden sm:inline font-bold">Spotify</span>
                </a>
                <span className="text-slate-700">|</span>
                <a 
                  href={album.appleMusicUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-slate-400 hover:text-pink-500 transition-colors flex items-center space-x-1 text-xs"
                  title="Apple Music"
                >
                  <FaApple className="text-base" />
                  <span className="hidden sm:inline font-bold">Apple Music</span>
                </a>
                <span className="text-slate-700">|</span>
                <a 
                  href={album.youtubeUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-slate-400 hover:text-red-500 transition-colors flex items-center space-x-1 text-xs"
                  title="YouTube"
                >
                  <FiYoutube className="text-base" />
                  <span className="hidden sm:inline font-bold">YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Track list Table Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <FiMusic className="text-primary" />
            <span>Track List</span>
          </h2>

          <div className="overflow-x-auto glass-panel rounded-2xl border border-white/5">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-navy-950 text-xs uppercase text-slate-400 tracking-wider">
                  <th className="py-4 px-6 font-bold w-16">#</th>
                  <th className="py-4 px-6 font-bold">Title</th>
                  <th className="py-4 px-6 font-bold w-32 text-center">Action</th>
                  <th className="py-4 px-6 font-bold w-24 text-right">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {album.tracks?.map((track, index) => {
                  const playing = isTrackPlaying(track.id);
                  return (
                    <tr 
                      key={track.id} 
                      className={`hover:bg-white/5 transition-colors ${playing ? 'bg-primary/5 text-primary' : 'text-slate-300'}`}
                    >
                      <td className="py-4 px-6 font-bold text-xs">
                        {playing ? (
                          <FiVolume2 className="text-primary text-base animate-pulse" />
                        ) : (
                          String(index + 1).padStart(2, '0')
                        )}
                      </td>
                      <td className="py-4 px-6 font-semibold">
                        {track.title}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => playTrack(track, album)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto transition-all ${
                            playing
                              ? 'bg-primary text-navy-900 glow-primary'
                              : 'bg-navy-800 text-slate-400 hover:bg-primary hover:text-navy-900'
                          }`}
                        >
                          <FiPlay className="text-xs translate-x-[1px]" />
                        </button>
                      </td>
                      <td className="py-4 px-6 text-right font-medium text-xs">
                        {track.duration}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Future Integrations Message */}
        <div className="p-6 rounded-2xl border border-white/5 bg-white/5 text-slate-400 text-xs leading-relaxed max-w-2xl">
          <span className="font-bold text-white block mb-1">Future streaming integration details:</span>
          In Phase 2, this album details page will hook directly into our PostgreSQL backend to load embedded Spotify/Apple iframe players and lyrics stylesheets dynamically managed via the admin dashboard.
        </div>
      </div>
    </PageTransition>
  );
};

export default MusicDetails;
