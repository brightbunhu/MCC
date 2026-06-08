import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiChevronLeft, FiCalendar, FiUser, FiShare2, FiMessageCircle } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const ArticleDetails = () => {
  const { id } = useParams();
  const news = useCMSStore((state) => state.news);

  const post = news.find((p) => p.id === id);

  // Comments local state mock
  const [comments, setComments] = useState([
    { id: 1, name: "Brother Gabriel Hove", date: "2026-06-02 10:15", text: "This is a wonderful development! Having access to digital Catholic choral releases will support our parish choir rehearsals tremendously." },
    { id: 2, name: "Chiedza Mutero", date: "2026-06-03 14:30", text: "Excellent writeup. St. Augustine's quote is a guiding light for vocalists. Praying for the success of Midlands Catholic Chorale's new album." }
  ]);
  const [commentForm, setCommentForm] = useState({ name: '', text: '' });
  const [commentSuccess, setCommentSuccess] = useState(false);

  if (!post) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
          <FiMessageCircle className="mx-auto text-red-500 text-5xl" />
          <h2 className="text-2xl font-bold text-white">Article Not Found</h2>
          <p className="text-slate-400 text-sm">The article you are looking for does not exist or has been removed.</p>
          <Link to="/news" className="inline-block px-6 py-2 bg-primary text-navy-900 rounded-full font-bold text-sm">
            Back to News
          </Link>
        </div>
      </PageTransition>
    );
  }

  // Get related post items
  const related = news.filter((p) => post.relatedPosts?.includes(p.id));

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentForm.name || !commentForm.text) return;
    
    const newComment = {
      id: Date.now(),
      name: commentForm.name,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      text: commentForm.text
    };

    setComments([...comments, newComment]);
    setCommentForm({ name: '', text: '' });
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 4000);
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        {/* Back Link */}
        <Link 
          to="/news" 
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold"
        >
          <FiChevronLeft />
          <span>Back to News & Articles</span>
        </Link>

        {/* Article header */}
        <div className="space-y-4">
          <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-4 text-slate-500 text-xs border-b border-white/5 pb-4">
            <span className="flex items-center gap-1.5">
              <FiCalendar />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <FiUser />
              Authored by: {post.author}
            </span>
          </div>
        </div>

        {/* Cover Art */}
        <div className="aspect-video w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-navy-950">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Core Article text content */}
        <article className="prose prose-invert prose-sm max-w-none text-slate-300 space-y-6 leading-relaxed text-sm">
          {post.content.split('\n\n').map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </article>

        {/* Shared Widgets Mock */}
        <div className="flex justify-between items-center border-y border-white/5 py-4 text-xs text-slate-500">
          <span>Spread the message</span>
          <button className="flex items-center space-x-1 hover:text-primary transition-colors font-bold">
            <FiShare2 />
            <span>Copy Link</span>
          </button>
        </div>

        {/* Comments Mock section */}
        <div className="space-y-8 pt-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <FiMessageCircle className="text-primary" />
            <span>Comments ({comments.length})</span>
          </h2>

          {/* Comment list */}
          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-white">{c.name}</h4>
                  <span className="text-[10px] text-slate-500">{c.date}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          {/* Comment submit form */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white">Join the Conversation</h3>
            
            {commentSuccess && (
              <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-xl text-secondary text-xs">
                Comment posted successfully!
              </div>
            )}

            <form onSubmit={handleCommentSubmit} className="space-y-4 text-xs">
              <div className="space-y-1 bg-transparent">
                <label htmlFor="comment-name" className="text-slate-400 font-semibold block">Full Name</label>
                <input
                  id="comment-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={commentForm.name}
                  onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                  className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="comment-text" className="text-slate-400 font-semibold block">Comment</label>
                <textarea
                  id="comment-text"
                  required
                  rows={4}
                  placeholder="Type your feedback here..."
                  value={commentForm.text}
                  onChange={(e) => setCommentForm({ ...commentForm, text: e.target.value })}
                  className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-primary text-navy-900 rounded-xl font-bold uppercase tracking-wider hover:bg-secondary transition-colors"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>

        {/* Related posts grid recommendations */}
        {related.length > 0 && (
          <div className="space-y-6 pt-12 border-t border-white/5">
            <h2 className="text-xl font-bold text-white">Related Stories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link 
                  key={p.id} 
                  to={`/news/${p.id}`}
                  className="group block bg-navy-950 border border-white/5 rounded-2xl overflow-hidden p-4 hover:border-primary/20 transition-all duration-300"
                >
                  <div className="flex space-x-4 items-center">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[9px] text-secondary font-bold uppercase tracking-wider block mb-1">
                        {p.category}
                      </span>
                      <h4 className="text-xs font-bold text-white group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {p.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </PageTransition>
  );
};

export default ArticleDetails;
