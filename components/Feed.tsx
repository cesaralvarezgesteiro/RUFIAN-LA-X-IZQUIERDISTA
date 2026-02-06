import React, { useState, useEffect } from 'react';
import { Post, User } from '../types';
import { generateFeedContent, analyzeAndReply } from '../services/geminiService';
import { MessageCircle, Repeat2, Heart, BarChart2, Share, Image, FileText, Smile, Calendar, MapPin } from 'lucide-react';

interface FeedProps {
  currentUser: User;
}

const Feed: React.FC<FeedProps> = ({ currentUser }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const generatedPosts = await generateFeedContent();
      setPosts(generatedPosts);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const handlePost = async () => {
    if (!newPostContent.trim()) return;
    
    setIsPosting(true);

    const newPost: Post = {
      id: `local-${Date.now()}`,
      content: newPostContent,
      author: currentUser,
      timestamp: 'Ahora',
      likes: 0,
      reposts: 0,
      replies: 0,
    };

    // Optimistic update
    setPosts(prev => [newPost, ...prev]);
    const contentToAnalyze = newPostContent;
    setNewPostContent('');
    setIsPosting(false);

    // AI Reaction (The Algorithm)
    const reply = await analyzeAndReply(contentToAnalyze);
    if (reply) {
       const aiReplyPost: Post = {
         id: `ai-reply-${Date.now()}`,
         content: reply,
         author: {
           id: 'rufian_algo',
           name: 'Algoritmo Rufián',
           handle: '@consciencia_clase',
           avatar: 'https://picsum.photos/seed/algo/100/100',
           isVerified: true
         },
         timestamp: '1m',
         likes: 666,
         reposts: 10,
         replies: 0
       };
       // Add reply after a short delay to simulate typing
       setTimeout(() => {
         setPosts(prev => {
            // insert after the user's post
            const idx = prev.findIndex(p => p.id === newPost.id);
            const newPosts = [...prev];
            newPosts.splice(idx + 1, 0, aiReplyPost);
            return newPosts;
         });
       }, 2000);
    }
  };

  return (
    <div className="flex-1 w-full max-w-[600px] border-x border-rufian-border min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-rufian-base/80 backdrop-blur-md border-b border-rufian-border px-4 py-3 cursor-pointer">
        <h1 className="text-xl font-bold">Inicio</h1>
        <div className="flex mt-4 border-b border-rufian-border">
             <div className="flex-1 hover:bg-rufian-surface transition text-center py-4 relative font-bold">
                Para ti
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-rufian-accent rounded-full"></div>
             </div>
             <div className="flex-1 hover:bg-rufian-surface transition text-center py-4 text-rufian-dim font-medium">
                Siguiendo
             </div>
        </div>
      </div>

      {/* Composer */}
      <div className="px-4 py-3 border-b border-rufian-border flex space-x-4">
        <img src={currentUser.avatar} className="w-10 h-10 rounded-full flex-shrink-0" alt="avatar" />
        <div className="flex-1">
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="¿Qué está pasando, camarada?"
            className="w-full bg-transparent text-xl placeholder-rufian-dim border-none outline-none resize-none min-h-[60px]"
            rows={2}
          />
          <div className="flex justify-between items-center mt-2 border-t border-rufian-border/30 pt-3">
             <div className="flex space-x-1 text-rufian-accent">
                <button className="p-2 hover:bg-rufian-accent/10 rounded-full transition"><Image size={20}/></button>
                <button className="p-2 hover:bg-rufian-accent/10 rounded-full transition"><FileText size={20}/></button>
                <button className="p-2 hover:bg-rufian-accent/10 rounded-full transition"><Smile size={20}/></button>
                <button className="p-2 hover:bg-rufian-accent/10 rounded-full transition"><Calendar size={20}/></button>
                <button className="p-2 hover:bg-rufian-accent/10 rounded-full transition"><MapPin size={20}/></button>
             </div>
             <button 
                onClick={handlePost}
                disabled={!newPostContent.trim() || isPosting}
                className="bg-rufian-accent text-white px-5 py-2 rounded-full font-bold disabled:opacity-50 hover:bg-rufian-accentHover transition"
             >
               {isPosting ? 'Rufando...' : 'Rufar'}
             </button>
          </div>
        </div>
      </div>

      {/* Post List */}
      {loading ? (
        <div className="p-10 text-center text-rufian-accent">
            <span className="loading-pulse font-bold text-xl">Despertando la consciencia de clase...</span>
        </div>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="p-4 border-b border-rufian-border hover:bg-[#080808] transition cursor-pointer">
            <div className="flex space-x-3">
              <img src={post.author.avatar} className="w-10 h-10 rounded-full flex-shrink-0" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-rufian-text">{post.author.name}</span>
                  {post.author.isVerified && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#e11d48" className="w-4 h-4" title="Clase Consciente">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                    </svg>
                  )}
                  <span className="text-rufian-dim">{post.author.handle}</span>
                  <span className="text-rufian-dim">·</span>
                  <span className="text-rufian-dim hover:underline">{post.timestamp}</span>
                </div>
                
                <p className="mt-1 text-rufian-text leading-tight whitespace-pre-wrap">
                  {post.content}
                </p>

                <div className="flex justify-between mt-3 text-rufian-dim max-w-md">
                   <div className="group flex items-center space-x-1 cursor-pointer hover:text-blue-400">
                     <div className="p-2 group-hover:bg-blue-400/10 rounded-full transition">
                       <MessageCircle size={18} />
                     </div>
                     <span className="text-sm">{post.replies}</span>
                   </div>
                   <div className="group flex items-center space-x-1 cursor-pointer hover:text-green-400">
                     <div className="p-2 group-hover:bg-green-400/10 rounded-full transition">
                       <Repeat2 size={18} />
                     </div>
                     <span className="text-sm">{post.reposts}</span>
                   </div>
                   <div className="group flex items-center space-x-1 cursor-pointer hover:text-rufian-accent">
                     <div className="p-2 group-hover:bg-rufian-accent/10 rounded-full transition">
                       <Heart size={18} />
                     </div>
                     <span className="text-sm">{post.likes}</span>
                   </div>
                   <div className="group flex items-center space-x-1 cursor-pointer hover:text-blue-400">
                     <div className="p-2 group-hover:bg-blue-400/10 rounded-full transition">
                       <BarChart2 size={18} />
                     </div>
                     <span className="text-sm">2k</span>
                   </div>
                    <div className="group flex items-center space-x-1 cursor-pointer hover:text-blue-400">
                     <div className="p-2 group-hover:bg-blue-400/10 rounded-full transition">
                       <Share size={18} />
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
      
      {/* Infinite scroll placeholder */}
      {!loading && (
          <div className="py-8 text-center text-rufian-dim border-b border-rufian-border">
              Has llegado al final, camarada. Vuelve al trabajo.
          </div>
      )}
    </div>
  );
};

export default Feed;