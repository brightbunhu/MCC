import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiYoutube, FiFacebook, FiInstagram, FiMusic } from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-navy-950 border-t border-white/5 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-navy-900 font-bold">
                <FiMusic className="text-xl" />
              </div>
              <span className="font-sans font-extrabold text-lg tracking-wider text-white">
                MCC
              </span>
            </div>
            <p className="text-sm italic text-slate-300">
              "Preaching the Word of God Through Sacred Music"
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Established in 2023, Midlands Catholic Chorale is dedicated to recording and sharing sacred liturgical choral music to inspire faith across Zimbabwe and the world.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://youtube.com" className="w-8 h-8 rounded-full bg-navy-900 border border-slate-700 flex items-center justify-center hover:text-primary hover:border-primary transition-all duration-300">
                <FiYoutube />
              </a>
              <a href="https://facebook.com" className="w-8 h-8 rounded-full bg-navy-900 border border-slate-700 flex items-center justify-center hover:text-primary hover:border-primary transition-all duration-300">
                <FiFacebook />
              </a>
              <a href="https://instagram.com" className="w-8 h-8 rounded-full bg-navy-900 border border-slate-700 flex items-center justify-center hover:text-primary hover:border-primary transition-all duration-300">
                <FiInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">Our History & Team</Link>
              </li>
              <li>
                <Link to="/music" className="hover:text-primary transition-colors">Music Library</Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-primary transition-colors">Liturgical Concerts</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-primary transition-colors">Gallery Media</Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-primary transition-colors">News & Blog</Link>
              </li>
              <li>
                <Link to="/merch" className="hover:text-primary transition-colors">Support Shop</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <FiMapPin className="text-primary mt-1 flex-shrink-0" />
                <span>
                  St. Theresa Cathedral Parish Offices,<br />
                  Gweru, Midlands Province,<br />
                  Zimbabwe
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="text-primary flex-shrink-0" />
                <span>+263 54 222 3344</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="text-primary flex-shrink-0" />
                <span>info@mccsacredmusic.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-6">
              Newsletter
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Subscribe to get updates on sheet music, album releases, and concert tour schedules in Gweru and beyond.
            </p>
            {subscribed ? (
              <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-lg text-secondary text-xs">
                Thank you for subscribing! Keep praising.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-navy-900 border border-slate-700 rounded-lg py-2 pl-4 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-0 top-0 bottom-0 px-3 text-slate-400 hover:text-primary transition-colors"
                    aria-label="Subscribe"
                  >
                    <FiMail />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Midlands Catholic Chorale. All Rights Reserved.</p>
          <p className="mt-2 text-sm"><a href="https://bunhu.biznest.co.zw" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Developed by Bright Bunhu</a></p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/about" className="hover:text-slate-400">Mission & Vision</Link>
            <Link to="/donate" className="hover:text-slate-400">Support the Ministry</Link>
            <Link to="/admin" className="hover:text-slate-400">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
