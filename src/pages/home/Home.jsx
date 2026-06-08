import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMusic, FiCalendar, FiTrendingUp, FiHeart, FiPlay, FiArrowRight } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import { useAudioStore } from '../../store/useAudioStore';
import PageTransition from '../../components/PageTransition';
import HeroSection from '../../components/HeroSection';
import team2 from '../../assets/team2 photo.webp';


const Home = () => {
  const events = useCMSStore((state) => state.events);
  const music = useCMSStore((state) => state.music);
  const testimonials = useCMSStore((state) => state.testimonials);
  const gallery = useCMSStore((state) => state.gallery);
  const playTrack = useAudioStore((state) => state.playTrack);

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Get closest upcoming event for countdown
  const upcomingEvents = events
    .filter(e => e.status === 'Upcoming' && new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  
  const targetEvent = upcomingEvents[0] || null;
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!targetEvent) return;

    const calculateTimeLeft = () => {
      const difference = +new Date(targetEvent.date) - +new Date();
      let timeLeftTemp = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        timeLeftTemp = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      setTimeLeft(timeLeftTemp);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetEvent]);

  // Handle playing first track of featured album
  const handlePlayFeatured = () => {
    if (music.length > 0 && music[0].tracks.length > 0) {
      playTrack(music[0].tracks[0], music[0]);
    }
  };

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. DYNAMIC COUNTDOWN TIMER */}
      {targetEvent && (
        <section className="relative z-10 -mt-16 max-w-5xl mx-auto px-4">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 glow-primary">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-xs text-primary font-bold uppercase tracking-widest flex items-center justify-center lg:justify-start space-x-2">
                <FiCalendar />
                <span>Next Upcoming Event</span>
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">
                {targetEvent.title}
              </h2>
              <p className="text-xs text-slate-400">
                Venue: {targetEvent.venue}
              </p>
            </div>

            <div className="flex items-center space-x-4 sm:space-x-6">
              {[
                { label: 'Days', val: timeLeft.days },
                { label: 'Hours', val: timeLeft.hours },
                { label: 'Mins', val: timeLeft.minutes },
                { label: 'Secs', val: timeLeft.seconds }
              ].map((t, idx) => (
                <div key={idx} className="flex flex-col items-center bg-navy-900/80 border border-white/5 rounded-xl px-4 py-2.5 w-16 sm:w-20">
                  <span className="text-xl sm:text-2xl font-extrabold text-primary">
                    {String(t.val).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">
                    {t.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to={`/events/${targetEvent.id}`}
              className="px-6 py-3 bg-navy-800 hover:bg-navy-700 border border-slate-700 text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all"
            >
              <span>Event Details</span>
              <FiArrowRight />
            </Link>
          </div>
        </section>
      )}

      {/* 3. FEATURED MUSIC SPOTLIGHT */}
      {music.length > 0 && (
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Artwork Banner */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl group-hover:opacity-100 transition-opacity" />
              <img
                src={music[0].coverImage}
                alt={music[0].title}
                className="relative z-10 w-full aspect-square object-cover rounded-3xl shadow-2xl border border-white/10 group-hover:scale-[1.01] transition-transform duration-300"
              />
            </div>

            {/* Release details */}
            <div className="space-y-6">
              <span className="text-xs text-secondary font-bold uppercase tracking-widest">
                Featured Release
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                {music[0].title}
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                {music[0].description}
              </p>

              {/* Tracks preview list (top 3) */}
              <div className="space-y-3 bg-white/5 border border-white/5 rounded-2xl p-4">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Track Previews</h3>
                {music[0].tracks.slice(0, 3).map((track, index) => (
                  <div 
                    key={track.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-slate-500 w-4 font-semibold">{index + 1}</span>
                      <button
                        onClick={() => playTrack(track, music[0])}
                        className="w-8 h-8 rounded-full bg-navy-800 hover:bg-primary hover:text-navy-900 flex items-center justify-center text-primary transition-all"
                      >
                        <FiPlay className="text-xs translate-x-[1px]" />
                      </button>
                      <span className="text-sm font-semibold text-white">{track.title}</span>
                    </div>
                    <span className="text-xs text-slate-400">{track.duration}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center space-x-4 pt-2">
                <Link
                  to={`/music/${music[0].id}`}
                  className="px-6 py-3 bg-primary text-navy-900 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-secondary transition-all"
                >
                  View Full Album
                </Link>
                <Link
                  to="/music"
                  className="px-6 py-3 bg-transparent border border-slate-700 text-slate-300 hover:text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Explore All Music
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. STATISTICS */}
      <section className="bg-navy-950 py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { id: '1', title: 'Established', count: '2023' },
              { id: '2', title: 'Studio Releases', count: '4+' },
              { id: '3', title: 'Choristers', count: '45+' },
              { id: '4', title: 'Outreach Missions', count: '12+' }
            ].map((stat) => (
              <div key={stat.id} className="space-y-1">
                <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {stat.count}
                </h3>
                <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest">
                  {stat.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MISSION & VISION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Our Spiritual Foundation</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">The Pillars of MCC Ministry</h2>
          <p className="text-slate-400 text-sm">
            We are rooted in Catholic liturgy and tradition, using music as an instrument to feed souls and glorify God.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-2xl">
              <FiTrendingUp />
            </div>
            <h3 className="text-xl font-bold text-white">Our Mission</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              To spread the Word of God and promote Catholic evangelism through premium recordings of sacred choral compositions. We aim to support liturgies and offer inspirational music that nourishes spiritual growth within the Diocese of Gweru and beyond.
            </p>
          </div>

          <div className="glass-panel p-8 sm:p-10 rounded-3xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary text-2xl">
              <FiHeart />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              To become a globally recognized center of excellence for African Catholic sacred music. We strive to build a spiritual fraternity of vocalists and musicians, establishing digital channels that secure a lasting legacy of rich liturgical arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-navy-950 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
            <span className="text-xs text-accent font-bold uppercase tracking-widest">Words of Encouragement</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Testimonials & Reviews</h2>
            
            <div className="min-h-[160px] flex flex-col justify-center">
              <p className="text-lg md:text-xl text-slate-300 italic leading-relaxed">
                "{testimonials[activeTestimonial].comment}"
              </p>
              <div className="mt-6 flex items-center justify-center space-x-3">
                <img
                  src={testimonials[activeTestimonial].avatar}
                  alt={testimonials[activeTestimonial].name}
                  className="w-10 h-10 rounded-full object-cover border border-primary"
                />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white">{testimonials[activeTestimonial].name}</h4>
                  <p className="text-xs text-slate-500">{testimonials[activeTestimonial].role}</p>
                </div>
              </div>
            </div>

            {/* Testimonials controls */}
            <div className="flex justify-center space-x-2 pt-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeTestimonial === idx ? 'bg-primary w-6' : 'bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. GALLERY PREVIEW */}
      {gallery.length > 0 && (
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-xs text-primary font-bold uppercase tracking-widest">Media Gallery</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">Moments in Ministry</h2>
            </div>
            <Link
              to="/gallery"
              className="px-6 py-3 bg-navy-800 hover:bg-navy-700 border border-slate-700 text-slate-300 hover:text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all"
            >
              View Full Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.slice(0, 3).map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-2xl border border-white/5 aspect-video">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] text-primary uppercase font-bold tracking-widest mb-1">{item.category}</span>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. DONATION BILLBOARD */}
      <section className="bg-gradient-to-r from-primary to-secondary dark:from-navy-950 dark:to-navy-900 border-t border-white/5 py-24 text-center text-primary dark:text-white">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Support Sacred Music</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Partner With Our Liturgical Mission
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Your generous contributions enable Midlands Catholic Chorale to finance professional audio recordings, sheet music production, and rural community concert outposts.
          </p>
          <div className="pt-4">
            <Link
              to="/donate"
              className="px-10 py-4 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-full font-extrabold text-sm uppercase tracking-wider glow-primary hover:scale-105 transition-all duration-300"
            >
              Make a Donation
            </Link>

          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
