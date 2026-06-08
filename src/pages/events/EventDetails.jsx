import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiChevronLeft, FiCalendar, FiClock, FiMapPin, FiUserCheck, FiDollarSign, FiUser, FiInfo } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const EventDetails = () => {
  const { id } = useParams();
  const events = useCMSStore((state) => state.events);
  const addDonation = useCMSStore((state) => state.addDonation);

  const event = events.find((e) => e.id === id);

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', tickets: 1 });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!event) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
          <FiCalendar className="mx-auto text-red-500 text-5xl" />
          <h2 className="text-2xl font-bold text-white">Event Not Found</h2>
          <p className="text-slate-400 text-sm">The event you are looking for does not exist or has been removed.</p>
          <Link to="/events" className="inline-block px-6 py-2 bg-primary text-navy-900 rounded-full font-bold text-sm">
            Back to Events
          </Link>
        </div>
      </PageTransition>
    );
  }

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      addDonation({
        name: formData.name,
        amount: 0,
        paymentMethod: `RSVP: ${formData.tickets} Seat(s)`,
        message: `Registered for "${event.title}" via detail page (Phone: ${formData.phone})`,
      });
      setFormData({ name: '', email: '', phone: '', tickets: 1 });
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Back Link */}
        <Link 
          to="/events" 
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold"
        >
          <FiChevronLeft />
          <span>Back to Events Calendar</span>
        </Link>

        {/* Hero banner banner */}
        <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/50 to-transparent" />
          <div className="absolute bottom-6 left-6 md:left-10 right-6 space-y-2">
            <span className={`inline-block border backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              event.status === 'Upcoming' 
                ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                : 'bg-slate-500/10 border-slate-500/20 text-slate-400'
            }`}>
              {event.status} Event
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
              {event.title}
            </h1>
          </div>
        </div>

        {/* Main Details and registration block */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Details column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel p-6 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiCalendar />
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">Date</span>
                  <span className="text-white font-semibold">{event.date}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiClock />
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">Time</span>
                  <span className="text-white font-semibold">{event.time}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiMapPin />
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">Venue</span>
                  <span className="text-white font-semibold truncate max-w-[200px] block">{event.venue}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiDollarSign />
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">Entry Fee</span>
                  <span className="text-white font-semibold">{event.entryFee || 'Free Admission'}</span>
                </div>
              </div>

              {event.contactPerson && (
                <div className="flex items-center space-x-3 sm:col-span-2 border-t border-white/5 pt-4 mt-2">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary text-lg flex-shrink-0">
                    <FiUser />
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold block">Contact Coordinator</span>
                    <span className="text-white font-semibold">{event.contactPerson}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <FiInfo className="text-primary" />
                <span>Description & Guidelines</span>
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {/* Simulated Venue Map Box */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <FiMapPin className="text-primary" />
                <span>Venue Map Location</span>
              </h2>
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-white/5 flex items-center justify-center text-center p-6">
                <div className="space-y-3 relative z-10 max-w-sm">
                  <FiMapPin className="mx-auto text-primary text-4xl animate-bounce" />
                  <h3 className="text-white font-bold text-sm">{event.venue}</h3>
                  <p className="text-xs text-slate-500 leading-normal">
                    Liturgical coordination parking and visitor guides will be sent together with RSVP vouchers.
                  </p>
                </div>
                {/* Visual mesh grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* RSVP column (sidebar) */}
          <div className="lg:col-span-1">
            {event.status === 'Upcoming' ? (
              <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 glow-primary">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-white/5 pb-4">
                  <FiUserCheck className="text-primary" />
                  <span>Join Worship RSVP</span>
                </h3>

                {submitted ? (
                  <div className="text-center py-6 space-y-4">
                    <FiUserCheck className="mx-auto text-secondary text-5xl animate-bounce" />
                    <h4 className="text-white font-bold text-sm">Seat Reserved!</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      We have logged your registration. Vouchers have been formatted.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2 bg-navy-800 text-slate-200 border border-slate-700 hover:text-white rounded-full text-xs font-bold transition-all"
                    >
                      Register Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRsvpSubmit} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label htmlFor="details-rsvp-name" className="text-slate-400 font-semibold block">Full Name</label>
                      <input
                        id="details-rsvp-name"
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-1 bg-transparent">
                      <label htmlFor="details-rsvp-email" className="text-slate-400 font-semibold block">Email Address</label>
                      <input
                        id="details-rsvp-email"
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="details-rsvp-phone" className="text-slate-400 font-semibold block">Phone Number</label>
                      <input
                        id="details-rsvp-phone"
                        type="tel"
                        required
                        placeholder="+263..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="details-rsvp-tickets" className="text-slate-400 font-semibold block">Tickets count</label>
                      <select
                        id="details-rsvp-tickets"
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

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-xl font-extrabold uppercase tracking-wider hover:from-white hover:to-white transition-all duration-300 mt-2 disabled:opacity-50"
                    >
                      {loading ? 'Submitting...' : 'Register RSVP'}
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4 text-slate-400 text-xs text-center border-l-4 border-slate-600">
                <FiInfo className="mx-auto text-slate-500 text-3xl mb-2" />
                <h4 className="text-white font-bold text-sm">Past Event Announcement</h4>
                <p className="leading-relaxed">
                  This liturgical event took place on <span className="text-slate-300 font-semibold">{event.date}</span> and registration is closed.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default EventDetails;
