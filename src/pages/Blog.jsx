import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogHero from '../components/BlogHero';
import BlogCard from '../components/BlogCard';
import BlogSidebar from '../components/BlogSidebar';
import CategoryPills from '../components/CategoryPills';
import { blogPosts } from '../data/blog';

export default function Blog() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const featured = blogPosts.find((p) => p.featured);
  const secondary = blogPosts
    .filter((p) => !p.featured)
    .filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        post.category.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || post.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

  return (
    <>
      <Navbar />
      <main className="blog-hub">
        <section className="blog-hero" aria-labelledby="blog-hub-heading">
          <div className="container">
            {featured && <BlogHero post={featured} />}
            <div className="blog-hub-controls">
              <div className="blog-hub-top">
                <div>
                  <span className="blog-hub-eyebrow">Editorial Playbook</span>
                  <h2 id="blog-hub-heading" className="blog-hub-title">
                    Insights <span className="blog-hub-count">({secondary.length})</span>
                  </h2>
                </div>
                <div className="blog-search-wrap">
                  <svg
                    className="blog-search-icon"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search playbooks, hooks, casting..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="blog-search-input"
                    aria-label="Search articles"
                  />
                  {search && (
                    <button
                      type="button"
                      className="blog-search-clear"
                      onClick={() => setSearch('')}
                      aria-label="Clear search"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
              <div className="blog-hub-actions">
                <CategoryPills onFilterChange={setCategoryFilter} />
              </div>
            </div>
          </div>
        </section>

        <div className="blog-layout container">
          <div className="blog-main">
            <div className="blog-grid">
              {secondary.map((post) => (
                <BlogCard key={post.slug} post={post} variant="default" />
              ))}
              {secondary.length === 0 && (
                <div className="blog-empty">
                  <p>No articles found matching your filters.</p>
                </div>
              )}
            </div>
          </div>
          <aside className="blog-sidebar-wrap">
            <BlogSidebar />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
