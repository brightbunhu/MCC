import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiCalendar, FiUser, FiArrowRight, FiBookOpen } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const News = () => {
  const news = useCMSStore((state) => state.news);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Announcements', 'Events', 'Spiritual', 'Articles'];

  const filteredNews = news.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = activeTab === 'All' ? true : post.category === activeTab;
    
    return matchesSearch && matchesCategory;
  });

  // Pull out first post as featured banner if available
  const featuredPost = filteredNews.length > 0 ? filteredNews[0] : null;
  const recentPosts = filteredNews.length > 1 ? filteredNews.slice(1) : filteredNews;

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">News & Stories</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Chorale News & Blog</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Read reflections from our directors, details about our musical milestones, and official announcements.
          </p>
        </div>
      </section>

      {/* Main Blog Area */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Search & Categories Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
          <div className="flex space-x-1 w-full md:w-auto overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex-shrink-0 ${
                  activeTab === cat
                    ? 'bg-primary text-navy-900 glow-primary'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Featured Post Banner */}
        {featuredPost && searchQuery === '' && activeTab === 'All' && (
          <div className="group relative rounded-3xl overflow-hidden border border-white/5 bg-navy-950 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto min-h-[300px] overflow-hidden relative">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>

              <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block">
                    Featured: {featuredPost.category}
                  </span>
                  
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-primary transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {featuredPost.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
                  <div className="flex items-center space-x-4 text-slate-500 text-xs">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiUser />
                      {featuredPost.author}
                    </span>
                  </div>

                  <Link
                    to={`/news/${featuredPost.id}`}
                    className="px-5 py-2.5 bg-primary hover:bg-secondary text-navy-900 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-1.5"
                  >
                    <span>Read Article</span>
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grid List */}
        {filteredNews.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
            <FiBookOpen className="mx-auto text-slate-600 text-5xl mb-4" />
            <p className="text-slate-400 font-bold">No articles found</p>
            <p className="text-xs text-slate-500 mt-1">Try refining your search queries or resetting filters.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white mb-6">
              {searchQuery !== '' || activeTab !== 'All' ? 'Filtered Posts' : 'All Recent Stories'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(searchQuery !== '' || activeTab !== 'All' ? filteredNews : recentPosts).map((post) => (
                <div 
                  key={post.id}
                  className="group bg-navy-950 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/20 transition-all duration-300 flex flex-col justify-between shadow-lg"
                >
                  <div className="aspect-video overflow-hidden bg-navy-950">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                        {post.category}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-4 mt-2 flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-[10px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <FiCalendar />
                          {post.date}
                        </span>
                      </div>
                      <Link
                        to={`/news/${post.id}`}
                        className="text-xs text-primary font-bold flex items-center gap-1"
                      >
                        <span>Read</span>
                        <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </PageTransition>
  );
};

export default News;
