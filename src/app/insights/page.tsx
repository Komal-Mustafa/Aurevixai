'use client';

import { useState } from 'react';
import { Search, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const blogPosts = [
  {
    slug: 'future-of-ai-powered-business',
    title: 'The Future of AI-Powered Business',
    category: 'AI Strategy',
    excerpt: 'Explore how generative AI is shifting from a novelty to a core component of enterprise strategy.',
    date: 'Oct 12, 2023',
    readTime: '5 min read'
  },
  {
    slug: 'dashboards-are-not-enough',
    title: 'Why Dashboards Are Not Enough',
    category: 'Business Intelligence',
    excerpt: 'Moving beyond static charts: The transition to predictive and prescriptive analytics.',
    date: 'Sep 28, 2023',
    readTime: '7 min read'
  },
  {
    slug: 'building-decision-intelligence',
    title: 'Building Decision Intelligence Systems',
    category: 'Innovation',
    excerpt: 'How leading organizations are augmenting human judgment with AI-driven models.',
    date: 'Sep 15, 2023',
    readTime: '6 min read'
  },
  {
    slug: 'ai-transformation-roadmap',
    title: 'AI Transformation: A Strategic Roadmap',
    category: 'AI Strategy',
    excerpt: 'A step-by-step guide to successfully integrating AI across your entire organization.',
    date: 'Aug 30, 2023',
    readTime: '8 min read'
  },
  {
    slug: 'rise-of-automated-analytics',
    title: 'The Rise of Automated Analytics',
    category: 'Technology',
    excerpt: 'How RPA and AI are combining to automate the data analysis pipeline end-to-end.',
    date: 'Aug 14, 2023',
    readTime: '4 min read'
  },
  {
    slug: 'data-driven-culture',
    title: 'Data-Driven Culture: Beyond the Buzzword',
    category: 'Business Intelligence',
    excerpt: 'Practical steps to ensure your team actually uses the intelligence tools you build.',
    date: 'Jul 22, 2023',
    readTime: '6 min read'
  }
];

const categories = ['All', 'AI Strategy', 'Business Intelligence', 'Innovation', 'Technology'];

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col w-full min-h-screen">
      <section className="pt-32 pb-20 bg-burgundy text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">Insights</h1>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Expert perspectives on AI, strategy, and the future of enterprise technology.
          </p>
        </div>
      </section>

      <section className="py-12 bg-cream dark:bg-[#1A1A1A] border-b border-burgundy/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat 
                      ? 'bg-burgundy text-white dark:bg-gold dark:text-burgundy-dark' 
                      : 'bg-white text-dark-text dark:bg-burgundy-dark dark:text-cream hover:bg-burgundy/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-burgundy/20 bg-white dark:bg-burgundy-dark dark:border-white/10 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#1A1A1A] flex-grow">
        <div className="container mx-auto px-4">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article key={post.slug} className="group bg-cream dark:bg-burgundy-dark rounded-3xl overflow-hidden border border-burgundy/5 flex flex-col h-full hover:shadow-xl transition-shadow">
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-4 text-xs font-bold text-gold uppercase tracking-wider mb-4">
                      <span>{post.category}</span>
                      <span className="w-1 h-1 rounded-full bg-burgundy dark:bg-cream"></span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="text-2xl font-heading font-bold mb-4 text-dark-text dark:text-white group-hover:text-burgundy dark:group-hover:text-gold transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-dark-text/70 dark:text-cream/70 mb-6 flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-burgundy/10 dark:border-white/10">
                      <div className="flex items-center text-sm text-dark-text/60 dark:text-cream/60">
                        <Clock className="w-4 h-4 mr-2" /> {post.readTime}
                      </div>
                      <Link href={`/insights/${post.slug}`} className="text-burgundy dark:text-gold font-semibold group-hover:underline flex items-center">
                        Read <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-2xl font-heading font-bold text-dark-text dark:text-white">No articles found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
