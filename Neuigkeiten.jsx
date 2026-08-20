import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Pin, Tag, CalendarDays, ChevronDown, ChevronUp } from 'lucide-react';

import db from '@/lib/base44Client';
import Navbar from './Navbar';
import Footer from './Footer';
import AgeVerification from './AgeVerification';

const CATEGORY_COLORS = {
  Lizenz: 'bg-accent/20 text-accent border-accent/30',
  Allgemein: 'bg-primary/10 text-primary border-primary/20',
  Veranstaltung: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Anbau: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Mitglieder: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
};

const STATIC_NEWS_POSTS = [
  {
    id: 'static-lizenz-zum-anbau-beantragt',
    title: 'Lizenz zum Anbau beantragt',
    content: `Wir freuen uns, euch mitteilen zu k\u00f6nnen, dass der CSC Nordhessen e.V. am 21. Mai 2026 offiziell die Lizenz zum gemeinschaftlichen Cannabisanbau beantragt hat.

Dies ist ein bedeutender Meilenstein f\u00fcr unseren Verein und ein gro\u00dfer Schritt in Richtung eines legalen und sicheren Angebots f\u00fcr unsere Mitglieder. Wir werden euch \u00fcber den weiteren Verlauf des Verfahrens regelm\u00e4\u00dfig informieren.

Vielen Dank f\u00fcr eure Geduld und euer Vertrauen - wir sind auf einem guten Weg!`,
    category: 'Lizenz',
    published_date: '2026-05-21',
    view_count: 10,
    is_pinned: true,
    isStatic: true,
  },
  {
    id: 'static-verein-gegruendet',
    title: 'Verein gegr\u00fcndet \u2013 CSC Nordhessen e.V. offiziell eingetragen',
    content: `Es ist so weit! Der CSC Nordhessen e.V. wurde am 04. Mai 2026 offiziell ins Vereinsregister eingetragen. Mit diesem wichtigen Schritt ist unser Verein nun auch rechtlich gegr\u00fcndet.

Wir freuen uns sehr \u00fcber diesen Meilenstein und bedanken uns bei allen, die uns bis hierhin unterst\u00fctzt haben. Jetzt k\u00f6nnen wir die n\u00e4chsten Schritte f\u00fcr unsere Community mit voller Kraft angehen.`,
    category: 'Allgemein',
    published_date: '2026-05-04',
    view_count: 5,
    is_pinned: false,
    isStatic: true,
  },
];

function formatDate(dateStr) {
  if (!dateStr) return '';

  return new Date(dateStr).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function sortPosts(posts) {
  return [...posts].sort((a, b) => {
    if (a.is_pinned && !b.is_pinned) return -1;
    if (!a.is_pinned && b.is_pinned) return 1;
    return new Date(b.published_date) - new Date(a.published_date);
  });
}

function mergePosts(dynamicPosts = []) {
  const merged = [...STATIC_NEWS_POSTS];
  const seen = new Set(
    STATIC_NEWS_POSTS.map((post) => `${post.title}|${post.published_date}`)
  );

  for (const post of dynamicPosts) {
    const key = `${post.title}|${post.published_date}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(post);
    }
  }

  return sortPosts(merged);
}

export default function Neuigkeiten() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);

    try {
      const data = await db.entities.NewsPost.list('-published_date', 50);
      setPosts(mergePosts(data));
    } catch {
      setPosts(sortPosts(STATIC_NEWS_POSTS));
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (post) => {
    const isOpening = expandedId !== post.id;
    setExpandedId(isOpening ? post.id : null);

    if (isOpening && !post.isStatic) {
      const storageKey = `viewed_post_${post.id}`;
      if (!localStorage.getItem(storageKey)) {
        localStorage.setItem(storageKey, 'true');
        const newCount = (post.view_count || 0) + 1;
        setPosts((prev) =>
          prev.map((entry) =>
            entry.id === post.id ? { ...entry, view_count: newCount } : entry
          )
        );
        await db.entities.NewsPost.update(post.id, { view_count: newCount });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AgeVerification />
      <Navbar />

      <div className="pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">
              Aktuell
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              Neuigkeiten
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
              Aktuelle Informationen rund um den CSC Nordhessen e.V.
            </p>
          </motion.div>

          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-32 rounded-2xl bg-card border border-border animate-pulse"
                />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground font-body">
              Noch keine Beitr\u00e4ge vorhanden.
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post, index) => (
                <NewsCard
                  key={post.id}
                  post={post}
                  index={index}
                  isExpanded={expandedId === post.id}
                  onToggle={() => handleToggle(post)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

function NewsCard({ post, index, isExpanded, onToggle }) {
  const categoryStyle = CATEGORY_COLORS[post.category] || CATEGORY_COLORS.Allgemein;
  const previewLength = 120;
  const hasMore = post.content && post.content.length > previewLength;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden"
    >
      <div className="p-6 md:p-7">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3 flex-wrap">
            {post.is_pinned && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/30 font-body">
                <Pin className="w-3 h-3" />
                Angeheftet
              </span>
            )}
            {post.category && (
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border font-body ${categoryStyle}`}
              >
                <Tag className="w-3 h-3" />
                {post.category}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground flex-shrink-0">
            <Eye className="w-4 h-4" />
            <span className="font-body text-sm tabular-nums">
              {(post.view_count || 0).toLocaleString('de-DE')}
            </span>
          </div>
        </div>

        <h2 className="font-heading text-lg md:text-xl font-bold text-foreground mb-2">
          {post.title}
        </h2>

        <div className="font-body text-muted-foreground leading-relaxed mb-4 relative">
          <AnimatePresence initial={false}>
            {isExpanded ? (
              <motion.p
                key="full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="whitespace-pre-line"
              >
                {post.content}
              </motion.p>
            ) : (
              <div className="relative">
                <p className="line-clamp-2">
                  {hasMore ? `${post.content.slice(0, previewLength)}...` : post.content}
                </p>

                {post.is_pinned && hasMore && (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer rounded-lg"
                    style={{
                      backdropFilter: 'blur(6px)',
                      background:
                        'linear-gradient(to bottom, transparent 0%, hsl(var(--card)/0.7) 40%, hsl(var(--card)/0.95) 100%)',
                    }}
                    onClick={onToggle}
                  >
                    <div className="flex flex-col items-center gap-1.5 mt-6">
                      <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                      </div>
                      <span className="text-xs font-body font-semibold text-primary">
                        Zum Lesen anklicken
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-border/50 pt-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="w-4 h-4" />
            <span className="font-body text-sm">{formatDate(post.published_date)}</span>
          </div>

          {hasMore && (
            <button
              onClick={onToggle}
              className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-primary hover:text-primary/80 transition-colors"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Weniger anzeigen
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  Mehr lesen
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
