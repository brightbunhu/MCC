import React, { useState } from 'react';
import { 
  FiGrid, FiMusic, FiCalendar, FiBookOpen, FiCamera, 
  FiShoppingBag, FiDollarSign, FiUsers, FiPlus, FiTrash2, FiEdit2, FiCheck, FiX 
} from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const AdminDashboard = () => {
  // Pull stores data & modifiers
  const music = useCMSStore((state) => state.music);
  const addMusic = useCMSStore((state) => state.addMusic);
  const deleteMusic = useCMSStore((state) => state.deleteMusic);
  const editMusic = useCMSStore((state) => state.editMusic);

  const events = useCMSStore((state) => state.events);
  const addEvent = useCMSStore((state) => state.addEvent);
  const deleteEvent = useCMSStore((state) => state.deleteEvent);
  const editEvent = useCMSStore((state) => state.editEvent);

  const news = useCMSStore((state) => state.news);
  const addNews = useCMSStore((state) => state.addNews);
  const deleteNews = useCMSStore((state) => state.deleteNews);
  const editNews = useCMSStore((state) => state.editNews);

  const gallery = useCMSStore((state) => state.gallery);
  const addGalleryItem = useCMSStore((state) => state.addGalleryItem);
  const deleteGalleryItem = useCMSStore((state) => state.deleteGalleryItem);

  const merchandise = useCMSStore((state) => state.merchandise);
  const addMerchandise = useCMSStore((state) => state.addMerchandise);
  const deleteMerchandise = useCMSStore((state) => state.deleteMerchandise);
  const editMerchandise = useCMSStore((state) => state.editMerchandise);

  const donations = useCMSStore((state) => state.donations);
  const users = useCMSStore((state) => state.users);
  const deleteUser = useCMSStore((state) => state.deleteUser);
  const editUserRole = useCMSStore((state) => state.editUserRole);

  const [activeTab, setActiveTab] = useState('Overview');

  // Generic Modal States
  const [modalType, setModalType] = useState(null); // 'music' | 'event' | 'news' | 'gallery' | 'merch'
  const [editingId, setEditingId] = useState(null); // for edit payloads

  // Form states
  const [musicForm, setMusicForm] = useState({ title: '', type: 'Album', releaseDate: '', description: '', coverImage: '', spotifyUrl: '', youtubeUrl: '', appleMusicUrl: '', trackName: '', tracks: [] });
  const [eventForm, setEventForm] = useState({ title: '', date: '', time: '', venue: '', description: '', image: '', status: 'Upcoming', entryFee: '', contactPerson: '' });
  const [newsForm, setNewsForm] = useState({ title: '', category: 'Announcements', author: '', summary: '', content: '', image: '' });
  const [galleryForm, setGalleryForm] = useState({ title: '', category: 'Church Events', imageUrl: '' });
  const [merchForm, setMerchForm] = useState({ name: '', price: '', category: 'T-Shirts', image: '', description: '', stock: '', sizes: 'S, M, L, XL' });

  // Calculate Metrics
  const totalDonationsSum = donations.reduce((sum, item) => sum + item.amount, 0);
  const rsvpCount = donations.filter(item => item.paymentMethod.startsWith('RSVP')).length;

  const sidebarLinks = [
    { name: 'Overview', icon: <FiGrid /> },
    { name: 'Music Manager', icon: <FiMusic /> },
    { name: 'Events Manager', icon: <FiCalendar /> },
    { name: 'News Manager', icon: <FiBookOpen /> },
    { name: 'Gallery Manager', icon: <FiCamera /> },
    { name: 'Merchandise Manager', icon: <FiShoppingBag /> },
    { name: 'Users Manager', icon: <FiUsers /> }
  ];

  // Modals operations
  const handleOpenAddModal = (type) => {
    setModalType(type);
    setEditingId(null);
    if (type === 'music') setMusicForm({ title: '', type: 'Album', releaseDate: '', description: '', coverImage: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80', spotifyUrl: 'https://spotify.com', youtubeUrl: 'https://youtube.com', appleMusicUrl: 'https://apple.com', trackName: '', tracks: [] });
    if (type === 'event') setEventForm({ title: '', date: '', time: '', venue: '', description: '', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80', status: 'Upcoming', entryFee: '', contactPerson: '' });
    if (type === 'news') setNewsForm({ title: '', category: 'Announcements', author: 'MCC Editor', summary: '', content: '', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80' });
    if (type === 'gallery') setGalleryForm({ title: '', category: 'Church Events', imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80' });
    if (type === 'merch') setMerchForm({ name: '', price: '', category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80', description: '', stock: '', sizes: 'S, M, L, XL' });
  };

  const handleOpenEditModal = (type, item) => {
    setModalType(type);
    setEditingId(item.id);
    if (type === 'music') setMusicForm({ ...item, trackName: '', tracks: item.tracks || [] });
    if (type === 'event') setEventForm({ ...item });
    if (type === 'news') setNewsForm({ ...item });
    if (type === 'merch') setMerchForm({ ...item, price: String(item.price), stock: String(item.stock), sizes: item.sizes.join(', ') });
  };

  const handleSaveModal = (e) => {
    e.preventDefault();
    if (modalType === 'music') {
      if (editingId) editMusic(editingId, musicForm);
      else addMusic(musicForm);
    }
    if (modalType === 'event') {
      if (editingId) editEvent(editingId, eventForm);
      else addEvent(eventForm);
    }
    if (modalType === 'news') {
      if (editingId) editNews(editingId, newsForm);
      else addNews(newsForm);
    }
    if (modalType === 'gallery') {
      addGalleryItem(galleryForm);
    }
    if (modalType === 'merch') {
      const parsed = {
        ...merchForm,
        sizes: merchForm.sizes.split(',').map(s => s.trim())
      };
      if (editingId) editMerchandise(editingId, parsed);
      else addMerchandise(parsed);
    }
    setModalType(null);
  };

  // Add tracks helper for music forms
  const handleAddTrackToForm = () => {
    if (!musicForm.trackName) return;
    const newTr = {
      id: `tr-${Date.now()}`,
      title: musicForm.trackName,
      duration: "3:45",
      fileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    };
    setMusicForm({
      ...musicForm,
      tracks: [...musicForm.tracks, newTr],
      trackName: ''
    });
  };

  return (
    <PageTransition>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-navy-950 border border-white/5 rounded-3xl p-6 shadow-lg">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">MCC Admin Dashboard</h1>
            <p className="text-slate-400 text-xs mt-1">
              CMS Mock Panel: Update music releases, events schedule, news, or gallery uploads. Changes apply immediately.
            </p>
          </div>
          <span className="bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Active Session: Developer Mode
          </span>
        </div>

        {/* Dashboard grid body */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 space-y-2">
            <div className="glass-panel p-4 rounded-3xl space-y-1">
              {sidebarLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => setActiveTab(link.name)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === link.name
                      ? 'bg-primary text-navy-900 glow-primary'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="text-base">{link.icon}</span>
                  <span>{link.name}</span>
                </button>
              ))}
            </div>
            <div className="p-4 bg-white/5 border border-white/5 rounded-3xl text-[10px] text-slate-500 leading-normal">
              <span className="font-bold text-white block mb-1">Architecture note:</span>
              Phase 3 backend will implement JWT auth routes (admin/editor permissions) backed by PostgreSQL schema.
            </div>
          </div>

          {/* Core Panel Content */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* TAB: OVERVIEW */}
            {activeTab === 'Overview' && (
              <div className="space-y-8">
                {/* Stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { title: 'Releases', val: music.length, color: 'text-primary' },
                    { title: 'Events', val: events.length, color: 'text-secondary' },
                    { title: 'Donations Sum', val: `$${totalDonationsSum.toFixed(0)}`, color: 'text-green-400' },
                    { title: 'RSVP Seats', val: rsvpCount, color: 'text-accent' }
                  ].map((stat, idx) => (
                    <div key={idx} className="glass-panel p-5 rounded-2xl text-center space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{stat.title}</span>
                      <h3 className={`text-2xl font-black ${stat.color}`}>{stat.val}</h3>
                    </div>
                  ))}
                </div>

                {/* Live transaction log ledger */}
                <div className="glass-panel p-6 rounded-3xl space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <FiDollarSign className="text-primary" />
                    <span>Live Transaction & RSVP Registry Log</span>
                  </h3>
                  
                  <div className="overflow-x-auto rounded-2xl border border-white/5">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 bg-navy-950 uppercase text-slate-400 tracking-wider">
                          <th className="py-3 px-4 font-bold">Donor / User</th>
                          <th className="py-3 px-4 font-bold">Registration / Method</th>
                          <th className="py-3 px-4 font-bold text-right">Amount (USD)</th>
                          <th className="py-3 px-4 font-bold">Message</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {donations.map((don) => (
                          <tr key={don.id} className="text-slate-300 hover:bg-white/5">
                            <td className="py-3 px-4 font-bold">{don.name}</td>
                            <td className="py-3 px-4 text-slate-400 font-semibold">{don.paymentMethod}</td>
                            <td className="py-3 px-4 text-right font-extrabold text-white">${don.amount.toFixed(2)}</td>
                            <td className="py-3 px-4 text-slate-400 italic font-medium truncate max-w-[180px]">{don.message}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: MUSIC MANAGER */}
            {activeTab === 'Music Manager' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Music Releases Catalogue</h3>
                  <button 
                    onClick={() => handleOpenAddModal('music')}
                    className="flex items-center space-x-1 px-4 py-2 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold transition-all"
                  >
                    <FiPlus />
                    <span>Add Release</span>
                  </button>
                </div>

                <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 bg-navy-950 uppercase text-slate-400 tracking-wider">
                          <th className="py-4 px-6 font-bold">Cover</th>
                          <th className="py-4 px-6 font-bold">Title</th>
                          <th className="py-4 px-6 font-bold">Type</th>
                          <th className="py-4 px-6 font-bold">Release Date</th>
                          <th className="py-4 px-6 font-bold">Tracks</th>
                          <th className="py-4 px-6 font-bold text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {music.map((item) => (
                          <tr key={item.id} className="text-slate-300 hover:bg-white/5">
                            <td className="py-4 px-6">
                              <img src={item.coverImage} alt="" className="w-10 h-10 object-cover rounded-lg" />
                            </td>
                            <td className="py-4 px-6 font-bold text-white">{item.title}</td>
                            <td className="py-4 px-6 font-semibold text-primary">{item.type}</td>
                            <td className="py-4 px-6 text-slate-400">{item.releaseDate}</td>
                            <td className="py-4 px-6 text-slate-400">{item.tracks?.length || 0}</td>
                            <td className="py-4 px-6 text-center space-x-2.5">
                              <button 
                                onClick={() => handleOpenEditModal('music', item)}
                                className="text-slate-400 hover:text-primary transition-colors inline-block"
                              >
                                <FiEdit2 />
                              </button>
                              <button 
                                onClick={() => deleteMusic(item.id)}
                                className="text-slate-400 hover:text-red-400 transition-colors inline-block"
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: EVENTS MANAGER */}
            {activeTab === 'Events Manager' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Ministry Events Manager</h3>
                  <button 
                    onClick={() => handleOpenAddModal('event')}
                    className="flex items-center space-x-1 px-4 py-2 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold transition-all"
                  >
                    <FiPlus />
                    <span>Add Event</span>
                  </button>
                </div>

                <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 bg-navy-950 uppercase text-slate-400 tracking-wider">
                          <th className="py-4 px-6 font-bold">Title</th>
                          <th className="py-4 px-6 font-bold">Date</th>
                          <th className="py-4 px-6 font-bold">Venue</th>
                          <th className="py-4 px-6 font-bold">Fee</th>
                          <th className="py-4 px-6 font-bold">Status</th>
                          <th className="py-4 px-6 font-bold text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {events.map((evt) => (
                          <tr key={evt.id} className="text-slate-300 hover:bg-white/5">
                            <td className="py-4 px-6 font-bold text-white">{evt.title}</td>
                            <td className="py-4 px-6 text-slate-400">{evt.date}</td>
                            <td className="py-4 px-6 text-slate-400 truncate max-w-[120px]">{evt.venue}</td>
                            <td className="py-4 px-6 text-slate-400">{evt.entryFee || 'Free'}</td>
                            <td className="py-4 px-6 font-semibold">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider ${
                                evt.status === 'Upcoming' ? 'bg-green-500/10 text-green-400' : 'bg-slate-500/10 text-slate-400'
                              }`}>
                                {evt.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-center space-x-2.5">
                              <button 
                                onClick={() => handleOpenEditModal('event', evt)}
                                className="text-slate-400 hover:text-primary transition-colors inline-block"
                              >
                                <FiEdit2 />
                              </button>
                              <button 
                                onClick={() => deleteEvent(evt.id)}
                                className="text-slate-400 hover:text-red-400 transition-colors inline-block"
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: NEWS MANAGER */}
            {activeTab === 'News Manager' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">News Manager</h3>
                  <button 
                    onClick={() => handleOpenAddModal('news')}
                    className="flex items-center space-x-1 px-4 py-2 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold transition-all"
                  >
                    <FiPlus />
                    <span>Create Post</span>
                  </button>
                </div>

                <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 bg-navy-950 uppercase text-slate-400 tracking-wider">
                          <th className="py-4 px-6 font-bold">Title</th>
                          <th className="py-4 px-6 font-bold">Category</th>
                          <th className="py-4 px-6 font-bold">Author</th>
                          <th className="py-4 px-6 font-bold">Date</th>
                          <th className="py-4 px-6 font-bold text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {news.map((item) => (
                          <tr key={item.id} className="text-slate-300 hover:bg-white/5">
                            <td className="py-4 px-6 font-bold text-white truncate max-w-[150px]">{item.title}</td>
                            <td className="py-4 px-6 text-slate-400 font-semibold">{item.category}</td>
                            <td className="py-4 px-6 text-slate-400">{item.author}</td>
                            <td className="py-4 px-6 text-slate-400">{item.date}</td>
                            <td className="py-4 px-6 text-center space-x-2.5">
                              <button 
                                onClick={() => handleOpenEditModal('news', item)}
                                className="text-slate-400 hover:text-primary transition-colors inline-block"
                              >
                                <FiEdit2 />
                              </button>
                              <button 
                                onClick={() => deleteNews(item.id)}
                                className="text-slate-400 hover:text-red-400 transition-colors inline-block"
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: GALLERY MANAGER */}
            {activeTab === 'Gallery Manager' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Gallery Uploads</h3>
                  <button 
                    onClick={() => handleOpenAddModal('gallery')}
                    className="flex items-center space-x-1 px-4 py-2 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold transition-all"
                  >
                    <FiPlus />
                    <span>Upload Image</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                  {gallery.map((img) => (
                    <div key={img.id} className="group relative rounded-xl overflow-hidden border border-white/5 bg-navy-950 aspect-square">
                      <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-navy-950/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                        <button
                          onClick={() => deleteGalleryItem(img.id)}
                          className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:scale-105 transition-all text-sm"
                          title="Delete photo"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: MERCHANDISE MANAGER */}
            {activeTab === 'Merchandise Manager' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Merchandise Catalogue</h3>
                  <button 
                    onClick={() => handleOpenAddModal('merch')}
                    className="flex items-center space-x-1 px-4 py-2 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold transition-all"
                  >
                    <FiPlus />
                    <span>Add Product</span>
                  </button>
                </div>

                <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 bg-navy-950 uppercase text-slate-400 tracking-wider">
                          <th className="py-4 px-6 font-bold">Image</th>
                          <th className="py-4 px-6 font-bold">Product Name</th>
                          <th className="py-4 px-6 font-bold">Category</th>
                          <th className="py-4 px-6 font-bold text-right">Price (USD)</th>
                          <th className="py-4 px-6 font-bold text-right">Stock</th>
                          <th className="py-4 px-6 font-bold text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {merchandise.map((prod) => (
                          <tr key={prod.id} className="text-slate-300 hover:bg-white/5">
                            <td className="py-4 px-6">
                              <img src={prod.image} alt="" className="w-10 h-10 object-cover rounded-lg" />
                            </td>
                            <td className="py-4 px-6 font-bold text-white">{prod.name}</td>
                            <td className="py-4 px-6 text-slate-400 font-semibold">{prod.category}</td>
                            <td className="py-4 px-6 text-right font-extrabold text-white">${prod.price.toFixed(2)}</td>
                            <td className="py-4 px-6 text-right font-semibold text-slate-400">{prod.stock}</td>
                            <td className="py-4 px-6 text-center space-x-2.5">
                              <button 
                                onClick={() => handleOpenEditModal('merch', prod)}
                                className="text-slate-400 hover:text-primary transition-colors inline-block"
                              >
                                <FiEdit2 />
                              </button>
                              <button 
                                onClick={() => deleteMerchandise(prod.id)}
                                className="text-slate-400 hover:text-red-400 transition-colors inline-block"
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: USERS MANAGER */}
            {activeTab === 'Users Manager' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Administrator Role Configurations</h3>

                <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 bg-navy-950 uppercase text-slate-400 tracking-wider">
                          <th className="py-4 px-6 font-bold">Admin Member</th>
                          <th className="py-4 px-6 font-bold">Email</th>
                          <th className="py-4 px-6 font-bold">Access Role</th>
                          <th className="py-4 px-6 font-bold text-center">Toggle Role</th>
                          <th className="py-4 px-6 font-bold text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {users.map((usr) => (
                          <tr key={usr.id} className="text-slate-300 hover:bg-white/5">
                            <td className="py-4 px-6 font-bold text-white">{usr.name}</td>
                            <td className="py-4 px-6 text-slate-400">{usr.email}</td>
                            <td className="py-4 px-6 font-semibold">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider ${
                                usr.role === 'Super Admin' ? 'bg-primary/20 text-primary' : usr.role === 'Content Editor' ? 'bg-secondary/20 text-secondary' : 'bg-accent/20 text-accent'
                              }`}>
                                {usr.role}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-center">
                              <select
                                value={usr.role}
                                onChange={(e) => editUserRole(usr.id, e.target.value)}
                                className="bg-navy-900 border border-slate-700 rounded-lg py-1 px-2.5 text-[10px] text-white focus:outline-none focus:border-primary cursor-pointer"
                              >
                                <option value="Super Admin">Super Admin</option>
                                <option value="Content Editor">Content Editor</option>
                                <option value="Event Manager">Event Manager</option>
                              </select>
                            </td>
                            <td className="py-4 px-6 text-center">
                              <button 
                                onClick={() => deleteUser(usr.id)}
                                className="text-slate-400 hover:text-red-400 transition-colors inline-block"
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* CRUD Overlay Modals */}
      {modalType && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div onClick={() => setModalType(null)} className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm" />
          
          <div className="relative w-full max-w-lg bg-navy-900 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                {editingId ? 'Edit' : 'Add New'} {modalType === 'music' ? 'Music release' : modalType === 'event' ? 'Liturgical Event' : modalType === 'news' ? 'Article Post' : modalType === 'gallery' ? 'Photo upload' : 'Product Inventory'}
              </h3>
              <button onClick={() => setModalType(null)} className="text-slate-400 hover:text-white">
                <FiX className="text-xl" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4 text-xs">
              
              {/* Form fields: MUSIC */}
              {modalType === 'music' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="music-title" className="text-slate-400 font-semibold block">Title</label>
                      <input id="music-title" type="text" required value={musicForm.title} onChange={e => setMusicForm({ ...musicForm, title: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-primary" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="music-type" className="text-slate-400 font-semibold block">Release Type</label>
                      <select id="music-type" value={musicForm.type} onChange={e => setMusicForm({ ...musicForm, type: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-primary">
                        <option value="Album">Album</option>
                        <option value="EP">EP</option>
                        <option value="Single">Single</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="music-date" className="text-slate-400 font-semibold block">Release Date</label>
                    <input id="music-date" type="date" required value={musicForm.releaseDate} onChange={e => setMusicForm({ ...musicForm, releaseDate: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="music-desc" className="text-slate-400 font-semibold block">Description</label>
                    <textarea id="music-desc" rows={2} required value={musicForm.description} onChange={e => setMusicForm({ ...musicForm, description: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1 bg-transparent">
                    <label htmlFor="music-img" className="text-slate-400 font-semibold block">Artwork URL</label>
                    <input id="music-img" type="url" required value={musicForm.coverImage} onChange={e => setMusicForm({ ...musicForm, coverImage: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-primary" />
                  </div>
                  {/* Mock track additions */}
                  <div className="space-y-2 border-t border-white/5 pt-3">
                    <span className="text-slate-400 font-bold block">Tracklist Creation</span>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Enter track title" value={musicForm.trackName} onChange={e => setMusicForm({ ...musicForm, trackName: e.target.value })} className="flex-1 bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-primary" />
                      <button type="button" onClick={handleAddTrackToForm} className="px-4 py-2 bg-navy-800 hover:bg-navy-700 border border-slate-700 text-white rounded-xl">Add Track</button>
                    </div>
                    <ul className="space-y-1 max-h-20 overflow-y-auto bg-white/5 rounded-xl p-2.5">
                      {musicForm.tracks.map((tr, i) => (
                        <li key={i} className="flex justify-between items-center text-[10px] text-slate-300">
                          <span>{i+1}. {tr.title}</span>
                          <button type="button" onClick={() => setMusicForm({ ...musicForm, tracks: musicForm.tracks.filter(t => t.id !== tr.id) })} className="text-red-400">Remove</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* Form fields: EVENT */}
              {modalType === 'event' && (
                <>
                  <div className="space-y-1">
                    <label htmlFor="evt-title" className="text-slate-400 font-semibold block">Event Title</label>
                    <input id="evt-title" type="text" required value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="evt-date" className="text-slate-400 font-semibold block">Date</label>
                      <input id="evt-date" type="date" required value={eventForm.date} onChange={e => setEventForm({ ...eventForm, date: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="evt-time" className="text-slate-400 font-semibold block">Time Range</label>
                      <input id="evt-time" type="text" required placeholder="14:00 - 17:00" value={eventForm.time} onChange={e => setEventForm({ ...eventForm, time: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="evt-venue" className="text-slate-400 font-semibold block">Venue Address</label>
                    <input id="evt-venue" type="text" required value={eventForm.venue} onChange={e => setEventForm({ ...eventForm, venue: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="evt-fee" className="text-slate-400 font-semibold block">Entry Ticket Fee</label>
                      <input id="evt-fee" type="text" placeholder="e.g. Free, $5" value={eventForm.entryFee} onChange={e => setEventForm({ ...eventForm, entryFee: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1 bg-transparent">
                      <label htmlFor="evt-status" className="text-slate-400 font-semibold block">Schedule Status</label>
                      <select id="evt-status" value={eventForm.status} onChange={e => setEventForm({ ...eventForm, status: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none">
                        <option value="Upcoming">Upcoming</option>
                        <option value="Past">Past</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="evt-desc" className="text-slate-400 font-semibold block">Description</label>
                    <textarea id="evt-desc" rows={2} required value={eventForm.description} onChange={e => setEventForm({ ...eventForm, description: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none resize-none" />
                  </div>
                </>
              )}

              {/* Form fields: NEWS */}
              {modalType === 'news' && (
                <>
                  <div className="space-y-1 bg-transparent">
                    <label htmlFor="ns-title" className="text-slate-400 font-semibold block">Article Title</label>
                    <input id="ns-title" type="text" required value={newsForm.title} onChange={e => setNewsForm({ ...newsForm, title: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="ns-cat" className="text-slate-400 font-semibold block">Category</label>
                      <select id="ns-cat" value={newsForm.category} onChange={e => setNewsForm({ ...newsForm, category: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white focus:outline-none">
                        <option value="Announcements">Announcements</option>
                        <option value="Events">Events</option>
                        <option value="Spiritual">Spiritual</option>
                        <option value="Articles">Articles</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="ns-author" className="text-slate-400 font-semibold block">Author Name</label>
                      <input id="ns-author" type="text" required value={newsForm.author} onChange={e => setNewsForm({ ...newsForm, author: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="ns-sum" className="text-slate-400 font-semibold block">Summary Paragraph</label>
                    <input id="ns-sum" type="text" required value={newsForm.summary} onChange={e => setNewsForm({ ...newsForm, summary: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="ns-content" className="text-slate-400 font-semibold block">Main Rich Content</label>
                    <textarea id="ns-content" rows={4} required value={newsForm.content} onChange={e => setNewsForm({ ...newsForm, content: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white resize-none" />
                  </div>
                </>
              )}

              {/* Form fields: GALLERY */}
              {modalType === 'gallery' && (
                <>
                  <div className="space-y-1 bg-transparent">
                    <label htmlFor="gal-title" className="text-slate-400 font-semibold block">Photo Title</label>
                    <input id="gal-title" type="text" required value={galleryForm.title} onChange={e => setGalleryForm({ ...galleryForm, title: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                  </div>
                  <div className="space-y-1 bg-transparent">
                    <label htmlFor="gal-cat" className="text-slate-400 font-semibold block">Category</label>
                    <select id="gal-cat" value={galleryForm.category} onChange={e => setGalleryForm({ ...galleryForm, category: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white">
                      <option value="Concerts">Concerts</option>
                      <option value="Church Events">Church Events</option>
                      <option value="Rehearsals">Rehearsals</option>
                      <option value="Community Outreach">Community Outreach</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="gal-url" className="text-slate-400 font-semibold block">Image URL</label>
                    <input id="gal-url" type="url" required value={galleryForm.imageUrl} onChange={e => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                  </div>
                </>
              )}

              {/* Form fields: MERCH */}
              {modalType === 'merch' && (
                <>
                  <div className="space-y-1 bg-transparent">
                    <label htmlFor="mch-name" className="text-slate-400 font-semibold block">Product Name</label>
                    <input id="mch-name" type="text" required value={merchForm.name} onChange={e => setMerchForm({ ...merchForm, name: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="mch-cat" className="text-slate-400 font-semibold block">Category</label>
                      <select id="mch-cat" value={merchForm.category} onChange={e => setMerchForm({ ...merchForm, category: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white">
                        <option value="T-Shirts">T-Shirts</option>
                        <option value="Hoodies">Hoodies</option>
                        <option value="Caps">Caps</option>
                        <option value="Mugs">Mugs</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="mch-price" className="text-slate-400 font-semibold block">Price (USD)</label>
                      <input id="mch-price" type="number" required placeholder="15" value={merchForm.price} onChange={e => setMerchForm({ ...merchForm, price: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="mch-stock" className="text-slate-400 font-semibold block">Stock Qty</label>
                      <input id="mch-stock" type="number" required placeholder="50" value={merchForm.stock} onChange={e => setMerchForm({ ...merchForm, stock: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="mch-sizes" className="text-slate-400 font-semibold block">Sizes (Comma separated)</label>
                      <input id="mch-sizes" type="text" placeholder="S, M, L, XL" value={merchForm.sizes} onChange={e => setMerchForm({ ...merchForm, sizes: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="mch-desc" className="text-slate-400 font-semibold block">Description</label>
                    <textarea id="mch-desc" rows={2} required value={merchForm.description} onChange={e => setMerchForm({ ...merchForm, description: e.target.value })} className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2 px-3 text-white resize-none" />
                  </div>
                </>
              )}

              {/* Action Buttons */}
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-xl font-extrabold uppercase tracking-wider hover:from-white hover:to-white transition-all duration-300 mt-2"
              >
                Save Record changes
              </button>

            </form>
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default AdminDashboard;
