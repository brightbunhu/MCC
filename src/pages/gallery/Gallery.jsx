import React, { useState, useEffect } from 'react';
import { FiSearch, FiCamera, FiX, FiChevronLeft, FiChevronRight, FiZoomIn } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const Gallery = () => {
  const gallery = useCMSStore((state) => state.gallery);

  const [activeTab, setActiveTab] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null); // index of active image in currently filtered list

  const tabs = ['All', 'Concerts', 'Church Events', 'Rehearsals', 'Community Outreach'];

  const filteredGallery = gallery.filter((item) => {
    return activeTab === 'All' ? true : item.category === activeTab;
  });

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const newIdx = lightboxIndex === 0 ? filteredGallery.length - 1 : lightboxIndex - 1;
    setLightboxIndex(newIdx);
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const newIdx = lightboxIndex === filteredGallery.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(newIdx);
  };

  // Keyboard navigation support for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') handlePrevImage(e);
      if (e.key === 'ArrowRight') handleNextImage(e);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery]);

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Media Album</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Chorale Gallery</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            A visual documentation of our performances, section rehearsals, parish support masses, and missionary outreaches.
          </p>
        </div>
      </section>

      {/* Gallery Board */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Categories Bar */}
        <div className="flex justify-center bg-white/5 p-2 rounded-2xl border border-white/5 max-w-2xl mx-auto overflow-x-auto no-scrollbar">
          <div className="flex space-x-1">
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
                {tab === 'All' ? 'All Images' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-Style Grid */}
        {filteredGallery.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
            <FiCamera className="mx-auto text-slate-600 text-5xl mb-4" />
            <p className="text-slate-400 font-bold">No images found</p>
            <p className="text-xs text-slate-500 mt-1">Check back later for newly uploaded memories.</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance] box-border">
            {filteredGallery.map((item, index) => (
              <div 
                key={item.id}
                onClick={() => handleOpenLightbox(index)}
                className="break-inside-avoid relative overflow-hidden rounded-2xl border border-white/5 bg-navy-950 group cursor-zoom-in"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full object-cover rounded-2xl group-hover:scale-[1.01] transition-transform duration-300"
                  loading="lazy"
                />
                
                {/* Visual Hover Mask */}
                <div className="absolute inset-0 bg-navy-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-primary uppercase font-bold tracking-widest">{item.category}</span>
                      <h3 className="text-xs font-bold text-white leading-normal mt-0.5">{item.title}</h3>
                      <p className="text-[9px] text-slate-500 mt-0.5">{item.date}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-sm flex-shrink-0">
                      <FiZoomIn />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal Slider */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex items-center justify-center p-4 select-none">
          {/* Close button top right */}
          <button
            onClick={handleCloseLightbox}
            className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 focus:outline-none z-10"
            aria-label="Close Lightbox"
          >
            <FiX className="text-3xl" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={handlePrevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-primary/50 transition-all focus:outline-none z-10"
            aria-label="Previous Image"
          >
            <FiChevronLeft className="text-2xl" />
          </button>

          {/* Core Image Display */}
          <div className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center space-y-4">
            <img 
              src={filteredGallery[lightboxIndex].imageUrl} 
              alt={filteredGallery[lightboxIndex].title} 
              className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10 shadow-2xl"
            />
            <div className="text-center space-y-1 px-4">
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                {filteredGallery[lightboxIndex].category}
              </span>
              <h3 className="text-sm font-bold text-white">{filteredGallery[lightboxIndex].title}</h3>
              <p className="text-[10px] text-slate-500">{filteredGallery[lightboxIndex].date}</p>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-primary/50 transition-all focus:outline-none z-10"
            aria-label="Next Image"
          >
            <FiChevronRight className="text-2xl" />
          </button>

          {/* Image index indicator bottom */}
          <div className="absolute bottom-6 text-xs text-slate-500 font-medium">
            {lightboxIndex + 1} / {filteredGallery.length}
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default Gallery;
