import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';
import PageTransition from '../../components/PageTransition';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Connect With Us</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Contact Ministry</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Reach out for choir bookings, rehearsal invitations, music collaborations, or inquiries in Gweru.
          </p>
        </div>
      </section>

      {/* Main Details and Form */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Information Cards (Left) */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-2xl font-bold text-white">Get in Touch</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              If you have any questions about sheet music purchases, rehearsal slots, or upcoming festivals, feel free to drop us a note or call our secretary offices.
            </p>

            <div className="space-y-4">
              
              <div className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiMapPin />
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-white mb-1">Cathedral Offices</h4>
                  <p className="text-slate-400 leading-normal">
                    St. Theresa Cathedral Offices, Gweru,<br />
                    Midlands Province, Zimbabwe
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiPhone />
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-white mb-1">Phone Enquiries</h4>
                  <p className="text-slate-400 leading-normal">
                    Office Secretary: +263 54 222 3344<br />
                    Chorale Coordinator: +263 77 123 4567
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                  <FiMail />
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-white mb-1">Email Coordinates</h4>
                  <p className="text-slate-400 leading-normal">
                    info@mccsacredmusic.org<br />
                    bookings@mccsacredmusic.org
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Form and Map (Right/Center) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl border border-white/5">
              <h3 className="text-lg font-bold text-white border-b border-white/5 pb-4">Send an Enquiry Message</h3>
              
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <FiCheckCircle className="mx-auto text-secondary text-5xl animate-bounce" />
                  <h4 className="text-white font-bold text-base">Enquiry Sent Successfully!</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting Midlands Catholic Chorale. Our secretary team has received your submission and will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-primary text-navy-900 rounded-xl font-bold text-xs uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-slate-400 font-semibold block">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-1 bg-transparent">
                      <label htmlFor="contact-email" className="text-slate-400 font-semibold block">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 bg-transparent">
                    <label htmlFor="contact-subj" className="text-slate-400 font-semibold block">Subject Inquiry</label>
                    <input
                      id="contact-subj"
                      type="text"
                      placeholder="e.g. Booking Enquiry, Sheet Music support"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-msg" className="text-slate-400 font-semibold block">Message</label>
                    <textarea
                      id="contact-msg"
                      required
                      rows={5}
                      placeholder="Type your message details here..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="py-3 px-6 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-xl font-extrabold uppercase tracking-wider hover:from-white hover:to-white transition-all duration-300 disabled:opacity-50 flex items-center space-x-2"
                  >
                    <FiSend />
                    <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Simulated Map */}
            <div className="aspect-video w-full rounded-3xl overflow-hidden border border-white/5 bg-white/5 flex items-center justify-center text-center p-6 relative">
              <div className="space-y-3 relative z-10 max-w-sm">
                <FiMapPin className="mx-auto text-primary text-4xl animate-bounce" />
                <h3 className="text-white font-bold text-sm">Gweru Cathedral offices</h3>
                <p className="text-xs text-slate-500 leading-normal">
                  Located near the Cathedral of St. Theresa, Gweru city center. Walk-in bookings are welcome from Mon to Fri, 8:00 AM - 4:30 PM.
                </p>
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            </div>
          </div>

        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
