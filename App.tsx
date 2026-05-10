/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Grid, 
  Layout, 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  User, 
  Plus, 
  CheckCircle2, 
  TrendingUp,
  Share2,
  Sparkles,
  Zap,
  Eye,
  Camera
} from 'lucide-react';

// --- Types ---

interface Post {
  id: number;
  type: 'image' | 'video' | 'carousel';
  imageUrl: string;
  caption: string;
  likes: string;
  comments: string;
  viralFactor: string;
  strategy: string;
}

interface Story {
  id: number;
  username: string;
  imageUrl: string;
  viewed: boolean;
}

// --- Mock Data ---

const STORIES: Story[] = [
  { id: 1, username: 'your_brand', imageUrl: 'https://picsum.photos/seed/p1/200/200', viewed: false },
  { id: 2, username: 'design_daily', imageUrl: 'https://picsum.photos/seed/p2/200/200', viewed: false },
  { id: 3, username: 'tech_minimal', imageUrl: 'https://picsum.photos/seed/p3/200/200', viewed: true },
  { id: 4, username: 'lux_lifestyle', imageUrl: 'https://picsum.photos/seed/p4/200/200', viewed: false },
  { id: 5, username: 'viral_hacks', imageUrl: 'https://picsum.photos/seed/p5/200/200', viewed: true },
];

const GRID_POSTS: Post[] = [
  { 
    id: 1, 
    type: 'image', 
    imageUrl: 'https://picsum.photos/seed/arch/800/800', 
    caption: 'Architecture that breathes. 🌿 The future of sustainable urban living is closer than we think.', 
    likes: '12.4k', 
    comments: '432',
    viralFactor: 'Aesthetic Perfection',
    strategy: 'High-contrast architectural shot with a curiosity-driven caption about sustainability.'
  },
  { 
    id: 2, 
    type: 'carousel', 
    imageUrl: 'https://picsum.photos/seed/tech/800/800', 
    caption: '5 Tools that will double your productivity in 2024. Swipe to see the secret sauce. 🚀', 
    likes: '45.2k', 
    comments: '1.2k',
    viralFactor: 'High Utility',
    strategy: 'Educational carousel. The cover image is minimalist to encourage clicks on the "value" promise.'
  },
  { 
    id: 3, 
    type: 'video', 
    imageUrl: 'https://picsum.photos/seed/nature/800/800', 
    caption: 'Chasing sunsets in the Dolomites. A reminder that the world is waiting for you. ✨', 
    likes: '89.1k', 
    comments: '890',
    viralFactor: 'Emotional Resonance',
    strategy: 'Relatable but aspirational travel clip. High "save" potential for future travel planning.'
  },
  { 
    id: 4, 
    type: 'image', 
    imageUrl: 'https://picsum.photos/seed/interior/800/800', 
    caption: 'Morning light in the studio. Where the magic happens. ☕️🎨', 
    likes: '8.7k', 
    comments: '124',
    viralFactor: 'Behind the Scenes',
    strategy: 'Humanizing the brand. People connect with people, not just products.'
  },
  { 
    id: 5, 
    type: 'image', 
    imageUrl: 'https://picsum.photos/seed/workspace/800/800', 
    caption: 'Minimalism isn\'t about having nothing. It\'s about having everything you need. 🖤', 
    likes: '102k', 
    comments: '2.3k',
    viralFactor: 'Polarizing Opinion',
    strategy: 'The centerpiece of the grid. Strong visual and a "hook" caption that invites debate in comments.'
  },
  { 
    id: 6, 
    type: 'video', 
    imageUrl: 'https://picsum.photos/seed/food/800/800', 
    caption: 'The secret to the perfect espresso. ☕️ It starts with the beans, but it ends with the technique.', 
    likes: '34.5k', 
    comments: '567',
    viralFactor: 'Satisfying Content',
    strategy: 'ASMR-style process video. High watch time and completion rate boosts reel algorithm.'
  },
  { 
    id: 7, 
    type: 'carousel', 
    imageUrl: 'https://picsum.photos/seed/fashion/800/800', 
    caption: 'Autumn essentials. What are you wearing this season? 👇', 
    likes: '15.9k', 
    comments: '982',
    viralFactor: 'Direct Engagement',
    strategy: 'Call to action (CTA) in the caption asking a simple question to drive comment volume.'
  },
  { 
    id: 8, 
    type: 'image', 
    imageUrl: 'https://picsum.photos/seed/car/800/800', 
    caption: 'Precision in every detail. Engineering meets art. 🏁', 
    likes: '22.1k', 
    comments: '341',
    viralFactor: 'Niche Excellence',
    strategy: 'Targeting a specific subculture (automotive/design) to build authority in that domain.'
  },
  { 
    id: 9, 
    type: 'image', 
    imageUrl: 'https://picsum.photos/seed/night/800/800', 
    caption: 'Lights out. Dream big. See you in the morning. 🌙', 
    likes: '5.2k', 
    comments: '88',
    viralFactor: 'Consistency & Closure',
    strategy: 'A "goodnight" post that builds community routine and maintains grid aesthetic.'
  },
];

// --- Components ---

function StoryCircle({ story }: { story: Story; key?: React.Key }) {
  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div className={`p-[1px] rounded-full ${story.viewed ? 'bg-brand-border' : 'bg-gradient-to-tr from-brand-gold to-brand-text'}`}>
        <div className="p-1 bg-brand-bg rounded-full">
          <img 
            src={story.imageUrl} 
            alt={story.username} 
            className="w-16 h-16 rounded-full object-cover grayscale-[0.2]"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <span className="text-[10px] text-brand-muted uppercase tracking-widest font-medium max-w-[64px] truncate">{story.username}</span>
    </div>
  );
}

function PostThumbnail({ post, onClick }: { post: Post; onClick: () => void; key?: React.Key }) {
  return (
    <motion.div 
      whileHover={{ scale: 0.98 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative aspect-square cursor-pointer group overflow-hidden bg-brand-surface border border-brand-border"
    >
      <img 
        src={post.imageUrl} 
        alt="Post preview" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-bg/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-brand-text font-bold">
        <div className="flex items-center gap-2">
          <Heart size={20} className="fill-brand-text" />
          <span>{post.likes}</span>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle size={20} className="fill-brand-text" />
          <span>{post.comments}</span>
        </div>
      </div>
      {post.type === 'carousel' && <div className="absolute top-3 right-3 text-brand-text drop-shadow-md"><Layout size={18} /></div>}
      {post.type === 'video' && <div className="absolute top-3 right-3 text-brand-text drop-shadow-md"><Zap size={18} /></div>}
    </motion.div>
  );
}

function DetailView({ post, onClose }: { post: Post, onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-brand-bg/95 flex items-center justify-center p-4 md:p-10 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-brand-surface w-full max-w-5xl rounded-lg overflow-hidden flex flex-col md:flex-row border border-brand-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Content Area */}
        <div className="md:w-3/5 bg-brand-bg flex items-center justify-center border-r border-brand-border">
          <img 
            src={post.imageUrl} 
            alt="Full content" 
            className="max-h-[80vh] w-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Info Area */}
        <div className="md:w-2/5 flex flex-col h-full bg-brand-surface">
          <div className="p-4 border-b border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-bg overflow-hidden border border-brand-border">
                <img src="https://picsum.photos/seed/self/100/100" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-sm text-brand-text">viral_designer_pro</span>
                <CheckCircle2 size={12} className="text-brand-text fill-brand-text" />
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-brand-border rounded-full transition-colors text-brand-text">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div className="space-y-4">
              <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full bg-brand-bg shrink-0 overflow-hidden border border-brand-border">
                  <img src="https://picsum.photos/seed/self/100/100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <p className="text-sm text-brand-text">
                  <span className="font-bold mr-2">viral_designer_pro</span>
                  {post.caption}
                </p>
              </div>
            </div>

            <div className="bg-brand-bg p-4 rounded-lg space-y-3 border border-brand-border">
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-muted flex items-center gap-2">
                <TrendingUp size={14} /> 
                Viral Strategy
              </h3>
              <div>
                 <p className="text-xs font-semibold text-brand-muted">Viral Factor:</p>
                 <p className="text-sm text-brand-text">{post.viralFactor}</p>
              </div>
              <div>
                 <p className="text-xs font-semibold text-brand-muted">Implementation:</p>
                 <p className="text-sm text-brand-text italic font-serif">{post.strategy}</p>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-brand-border space-y-3 bg-brand-surface text-brand-text">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Heart size={24} className="hover:text-brand-muted cursor-pointer transition-colors" />
                <MessageCircle size={24} className="hover:text-brand-muted cursor-pointer transition-colors" />
                <Send size={24} className="hover:text-brand-muted cursor-pointer transition-colors" />
              </div>
              <Bookmark size={24} className="hover:text-brand-muted cursor-pointer transition-colors" />
            </div>
            <div className="space-y-1">
              <p className="font-bold text-sm">{post.likes} likes</p>
              <p className="text-[10px] text-brand-muted uppercase tracking-widest">May 10, 2024</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// --- Main App ---

export default function App() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  return (
    <div className="min-h-screen bg-brand-bg font-sans text-brand-text selection:bg-brand-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-bg/90 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-screen-lg mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-serif italic tracking-tighter">The Archive.</h1>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-semibold text-brand-muted">
            <a href="#" className="text-brand-text">Designer</a>
            <a href="#" className="hover:text-brand-text transition-colors">Analytics</a>
            <a href="#" className="hover:text-brand-text transition-colors">Scheduler</a>
          </div>
          <button className="flex items-center gap-2 bg-brand-text text-brand-bg px-5 py-1.5 rounded-sm text-xs font-bold transition-transform active:scale-95 shadow-lg shadow-white/5">
            <Sparkles size={14} />
            <span>GENERATE</span>
          </button>
        </div>
      </header>

      <main className="max-w-screen-lg mx-auto py-12 px-6 space-y-12">
        {/* Profile Header */}
        <section className="flex flex-col md:flex-row items-start gap-12 md:gap-16 py-4">
          <div className="relative group shrink-0 mx-auto md:mx-0">
            <div className="w-32 h-32 md:w-36 md:h-36 rounded-full p-[1px] bg-gradient-to-tr from-brand-gold to-brand-text">
              <div className="w-full h-full rounded-full bg-brand-bg p-1.5">
                <img 
                  src="https://picsum.photos/seed/self/400/400" 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover grayscale-[0.2]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-7 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <h2 className="text-xl font-medium tracking-tight">the.archive_official</h2>
              <div className="flex items-center gap-2">
                <button className="bg-brand-text text-brand-bg px-6 py-1.5 rounded-lg text-sm font-semibold transition-colors">Following</button>
                <button className="bg-brand-surface text-brand-text px-6 py-1.5 rounded-lg text-sm font-semibold border border-brand-border transition-colors hover:bg-brand-border">Message</button>
              </div>
            </div>

            <div className="flex justify-center md:justify-start gap-10 text-sm">
              <p><strong>952</strong> posts</p>
              <p><strong>1.4M</strong> followers</p>
              <p><strong>412</strong> following</p>
            </div>

            <div className="space-y-1 max-w-md">
              <h3 className="font-semibold text-brand-text uppercase tracking-widest text-[11px]">The Archive | Aesthetic Curation</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Documenting the intersection of brutalist architecture, high-fashion, and cinematic light. Curated by Julian Voss.
              </p>
              <a href="#" className="text-sm font-medium text-blue-400 block pt-2">thearchive.com/studio</a>
            </div>
          </div>
        </section>

        {/* Stories Section */}
        <section className="flex items-center gap-10 overflow-x-auto pb-4 no-scrollbar border-y border-brand-border/30 py-8">
          {STORIES.map(story => (
            <StoryCircle key={story.id} story={story} />
          ))}
          <div className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer">
             <div className="p-1 px-4 flex items-center justify-center bg-brand-surface hover:bg-brand-border transition-colors w-16 h-16 rounded-full border border-brand-border">
                <Plus size={24} className="text-brand-muted" />
             </div>
             <span className="text-[10px] text-brand-muted uppercase tracking-widest font-medium">New</span>
          </div>
        </section>

        {/* Grid Navigation Tabs */}
        <div className="border-t border-brand-border flex justify-center gap-16">
          <button className="flex items-center gap-2 py-5 border-t border-brand-text -mt-[1px] text-brand-text font-semibold uppercase tracking-[0.2em] text-[10px]">
             <Grid size={12} />
             Posts
          </button>
          <button className="flex items-center gap-2 py-5 text-brand-muted font-semibold uppercase tracking-[0.2em] text-[10px] hover:text-brand-text transition-colors">
             <Layout size={12} />
             Saved
          </button>
          <button className="flex items-center gap-2 py-5 text-brand-muted font-semibold uppercase tracking-[0.2em] text-[10px] hover:text-brand-text transition-colors">
             <User size={12} />
             Tagged
          </button>
        </div>

        {/* Content Grid */}
        <section className="grid grid-cols-3 gap-1 px-0 md:px-4">
          {GRID_POSTS.map(post => (
            <PostThumbnail 
              key={post.id} 
              post={post} 
              onClick={() => setSelectedPost(post)} 
            />
          ))}
        </section>

        {/* Strategy Breakdown Card */}
        <section className="bg-brand-surface text-brand-text rounded-lg p-10 md:p-16 space-y-10 relative overflow-hidden group border border-brand-border">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] -mr-32 -mt-32 transition-colors duration-1000 group-hover:bg-brand-gold/10" />
          
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-2 text-brand-muted font-bold uppercase tracking-[0.2em] text-[10px]">
              <Eye size={12} />
              The Breakdown
            </div>
            <h2 className="text-4xl font-serif italic tracking-tight">Why this grid will go viral</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center bg-brand-bg">
                <Sparkles size={20} className="text-brand-gold" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Aesthetic Cohesion</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">
                Using a consistent color palette (neutral tones) across all 9 posts ensures the first impression of the profile is premium and trustworthy.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center bg-brand-bg">
                <Zap size={20} className="text-brand-gold" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Algorithm Pacing</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">
                Strategic alternation between static images, high-value carousels, and engaging reels maximizes watch time and save rates.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center bg-brand-bg">
                <MessageCircle size={20} className="text-brand-gold" />
              </div>
              <h3 className="font-bold uppercase tracking-widest text-xs">Hook Points</h3>
              <p className="text-brand-muted text-sm leading-relaxed font-light">
                Every 3rd post is a "Broad Appeal" magnet designed to reach the Explore page, while the middle posts convert visitors into followers.
              </p>
            </div>
          </div>

          <button className="w-full bg-brand-bg text-brand-text py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-border border border-brand-border transition-colors flex items-center justify-center gap-3">
             <Camera size={18} />
             Download Content Calendar
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-brand-border py-16 px-6 bg-brand-bg">
        <div className="max-w-screen-lg mx-auto flex flex-col items-center gap-10 text-brand-muted text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
             <a href="#" className="hover:text-brand-text transition-colors">Meta</a>
             <a href="#" className="hover:text-brand-text transition-colors">About</a>
             <a href="#" className="hover:text-brand-text transition-colors">Blog</a>
             <a href="#" className="hover:text-brand-text transition-colors">Jobs</a>
             <a href="#" className="hover:text-brand-text transition-colors">Help</a>
             <a href="#" className="hover:text-brand-text transition-colors">Privacy</a>
             <a href="#" className="hover:text-brand-text transition-colors">Terms</a>
          </div>
          <p className="opacity-50 tracking-[0.3em]">© 2024 The Archive | Powered by AI Studio</p>
        </div>
      </footer>

      {/* Detailed View Modal */}
      <AnimatePresence>
        {selectedPost && (
          <DetailView 
            post={selectedPost} 
            onClose={() => setSelectedPost(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
