import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiPlay, FiVolume2, FiMusic, FiYoutube } from 'react-icons/fi';
import { FaSpotify, FaApple } from 'react-icons/fa';
import { useCMSStore } from '../../store/useCMSStore';
import { useAudioStore } from '../../store/useAudioStore';
import PageTransition from '../../components/PageTransition';

const MusicLibrary = () => {
  const music = useCMSStore((state) => state.music);
  const playTrack = useAudioStore((state) => state.playTrack);
  const currentTrack = useAudioStore((state) => state.currentTrack);
  const isPlaying = useAudioStore((state) => state.isPlaying);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Album', 'EP', 'Single'];

  const filteredMusic = music.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = activeTab === 'All' ? true : item.type === activeTab;
    
    return matchesSearch && matchesTab;
  });

  const handlePlayFirstTrack = (album) => {
    if (album.tracks && album.tracks.length > 0) {
      playTrack(album.tracks[0], album);
    }
  };

  const isAlbumPlaying = (album) => {
    return isPlaying && currentTrack && album.tracks.some(t => t.id === currentTrack.id);
  };

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Digital Releases</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Choral Music Library</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Listen to our studio recordings, albums, and singles. Connect to Spotify, YouTube, or Apple Music.
          </p>
        </div>
      </section>

      {/* Main Catalog Area */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Search and Tabs Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
          {/* Tab Filters */}
          <div className="flex space-x-1 w-full md:w-auto overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex-shrink-0 ${
                  activeTab === tab
                    ? 'bg-primary text-navy-900 glow-primary'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}s
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search albums or singles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Music Release Grid */}
        {filteredMusic.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
            <FiMusic className="mx-auto text-slate-600 text-5xl mb-4" />
            <p className="text-slate-400 font-bold">No releases found</p>
            <p className="text-xs text-slate-500 mt-1">Try resetting your search query or filter selection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMusic.map((album) => {
              const playingThis = isAlbumPlaying(album);
              return (
                <div 
                  key={album.id}
                  className="group bg-navy-950 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/20 transition-all duration-300 flex flex-col h-full shadow-lg"
                >
                  {/* Image container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                    <img 
                      src={album.coverImage} 
                      alt={album.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => handlePlayFirstTrack(album)}
                        className="w-14 h-14 rounded-full bg-primary text-navy-900 flex items-center justify-center hover:scale-105 transition-all shadow-xl font-bold"
                        aria-label="Play album"
                      >
                        {playingThis ? <FiVolume2 className="text-2xl animate-bounce" /> : <FiPlay className="text-2xl translate-x-[1.5px]" />}
                      </button>
                    </div>
                    {/* Release Type Badge */}
                    <span className="absolute top-4 left-4 bg-navy-900/90 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-secondary">
                      {album.type}
                    </span>
                  </div>

                  {/* Album details */}
                  <div className="p-6 flex flex-col flex-1 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-500 font-semibold">Released: {album.releaseDate}</span>
                      <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors line-clamp-1">
                        {album.title}
                      </h3>
                    </div>
                    
                    <p className="text-xs text-slate-400 leading-relaxed flex-1 line-clamp-3">
                      {album.description}
                    </p>

                    {/* Track count indicator */}
                    <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5 border-t border-white/5 pt-3">
                      <FiMusic />
                      <span>{album.tracks?.length || 0} tracks available</span>
                    </p>

                    {/* Streaming links & detail navigation */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-3">
                      <div className="flex items-center space-x-2.5 text-slate-400">
                        <a 
                          href={album.spotifyUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="hover:text-green-500 transition-colors"
                          title="Spotify"
                        >
                          <FaSpotify className="text-lg" />
                        </a>
                        <a 
                          href={album.appleMusicUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="hover:text-pink-500 transition-colors"
                          title="Apple Music"
                        >
                          <FaApple className="text-lg" />
                        </a>
                        <a 
                          href={album.youtubeUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="hover:text-red-500 transition-colors"
                          title="YouTube"
                        >
                          <FiYoutube className="text-lg" />
                        </a>
                      </div>

                      <Link
                        to={`/music/${album.id}`}
                        className="px-4 py-2 bg-navy-800 hover:bg-navy-700 text-white border border-slate-700 rounded-xl text-xs font-bold transition-colors"
                      >
                        Tracklist & Info
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </PageTransition>
  );
};

export default MusicLibrary;
