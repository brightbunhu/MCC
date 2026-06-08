import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiClock, FiMapPin, FiUserCheck, FiDollarSign, FiPlus, FiX } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const Events = () => {
  const events = useCMSStore((state) => state.events);
  const addDonation = useCMSStore((state) => state.addDonation); // We can mock RSVP registry logs in donations ledger or transaction store
  
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [selectedEvent, setSelectedEvent] = useState(null); // RSVP modal active event
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', tickets: 1 });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredEvents = events.filter((e) => {
    if (activeTab === 'Upcoming') {
      return e.status === 'Upcoming';
    }
    return e.status === 'Past';
  });

  const handleOpenRsvp = (event) => {
    setSelectedEvent(event);
    setSubmitted(false);
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Simulate pushing RSVP to admin records log by adding a mock donation or transaction detail
      addDonation({
        name: formData.name,
        amount: 0, // RSVP tag
        paymentMethod: `RSVP: ${formData.tickets} Seat(s)`,
        message: `Registered for "${selectedEvent.title}" (Phone: ${formData.phone})`,
      });
      setFormData({ name: '', email: '', phone: '', tickets: 1 });
    }, 1500);
  };

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Liturgical Concerts</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Events Calendar</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Join Midlands Catholic Chorale in worship. Browse our upcoming choral concerts, studio recording audites, and parish mission events.
          </p>
        </div>
      </section>

      {/* Events listing */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex justify-center">
          <div className="bg-white/5 p-1.5 rounded-2xl border border-white/5 inline-flex space-x-1">
            {['Upcoming', 'Past'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? 'bg-primary text-navy-900 glow-primary'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab} Events
              </button>
            ))}
          </div>
        </div>

        {/* List grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
            <FiCalendar className="mx-auto text-slate-600 text-5xl mb-4" />
            <p className="text-slate-400 font-bold">No {activeTab.toLowerCase()} events scheduled</p>
            <p className="text-xs text-slate-500 mt-1">Please check back later or review past concerts.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredEvents.map((evt) => (
              <div 
                key={evt.id}
                className="group bg-navy-950 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/20 transition-all duration-300 flex flex-col shadow-lg"
              >
                {/* Event Cover Banner */}
                <div className="relative aspect-video overflow-hidden bg-navy-900">
                  <img 
                    src={evt.image} 
                    alt={evt.title} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  {/* Status Badge */}
                  <span className={`absolute top-4 left-4 border backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    evt.status === 'Upcoming' 
                      ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                      : 'bg-slate-500/10 border-slate-500/20 text-slate-400'
                  }`}>
                    {evt.status}
                  </span>
                </div>

                {/* Event Contents */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors leading-tight">
                      {evt.title}
                    </h3>
                    
                    {/* Meta coordinates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-400">
                      <p className="flex items-center gap-2">
                        <FiCalendar className="text-primary flex-shrink-0" />
                        <span>{evt.date}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <FiClock className="text-primary flex-shrink-0" />
                        <span>{evt.time}</span>
                      </p>
                      <p className="flex items-center gap-2 sm:col-span-2">
                        <FiMapPin className="text-primary flex-shrink-0" />
                        <span className="truncate">{evt.venue}</span>
                      </p>
                      <p className="flex items-center gap-2 sm:col-span-2">
                        <FiDollarSign className="text-primary flex-shrink-0" />
                        <span>{evt.entryFee || 'Free Admission'}</span>
                      </p>
                    </div>

                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                      {evt.description}
                    </p>
                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                    <Link
                      to={`/events/${evt.id}`}
                      className="text-xs text-secondary font-bold hover:text-primary transition-colors"
                    >
                      View Full Details
                    </Link>

                    {evt.status === 'Upcoming' && (
                      <button
                        onClick={() => handleOpenRsvp(evt)}
                        className="px-4 py-2 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1.5"
                      >
                        <FiUserCheck />
                        <span>RSVP Now</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RSVP Modal Overlay */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Overlay backdrop */}
          <div 
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-md bg-navy-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <FiUserCheck className="text-primary" />
                <span>Reserve Seats</span>
              </h3>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-slate-400 hover:text-white"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <FiUserCheck className="mx-auto text-secondary text-5xl animate-bounce" />
                <h4 className="text-white font-bold text-lg">Registration Confirmed!</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{formData.name || 'Anonymous'}</span>. We have saved your reservation for <span className="text-primary font-bold">"{selectedEvent.title}"</span>. We look forward to praising with you.
                </p>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-2 bg-primary text-navy-900 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-500 font-bold block">Event Selection</span>
                  <p className="text-white font-bold bg-white/5 border border-white/5 px-3 py-2.5 rounded-xl">
                    {selectedEvent.title}
                  </p>
                </div>

                <div className="space-y-1">
                  <label htmlFor="rsvp-name" className="text-slate-400 font-semibold block">Full Name</label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-1 bg-transparent">
                  <label htmlFor="rsvp-email" className="text-slate-400 font-semibold block">Email Address</label>
                  <input
                    id="rsvp-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="rsvp-phone" className="text-slate-400 font-semibold block">Phone Number</label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      required
                      placeholder="+263..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="rsvp-tickets" className="text-slate-400 font-semibold block">Attendees</label>
                    <select
                      id="rsvp-tickets"
                      value={formData.tickets}
                      onChange={(e) => setFormData({ ...formData, tickets: parseInt(e.target.value) })}
                      className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-primary transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n} className="bg-navy-900 text-white">
                          {n} Attendee{n > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-xl font-extrabold uppercase tracking-wider hover:from-white hover:to-white transition-all duration-300 mt-2 disabled:opacity-50"
                >
                  {loading ? 'Submitting RSVP...' : 'Confirm My Attendance'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default Events;
