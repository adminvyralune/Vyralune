import { Link } from 'react-router-dom';
import { blogPosts, categories } from '../data/blog';

export default function BlogSidebar() {
  const popularPosts = blogPosts.slice(1, 4);

  return (
    <aside className="blog-sidebar" aria-label="Blog sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">Categories</h3>
        <ul className="sidebar-category-list">
          {categories.map((cat) => (
            <li key={cat.name} className="sidebar-category-item">
              <Link to={`/blog/category/${cat.name.toLowerCase().replace(' ', '-')}`} className="sidebar-category-link">
                {cat.name}
                <span className="sidebar-category-count">{cat.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Popular Insights</h3>
        <ul className="sidebar-post-list">
          {popularPosts.map((post) => (
            <li key={post.slug} className="sidebar-post-item">
              <Link to={`/blog/${post.slug}`} className="sidebar-post-link">
                <span className="sidebar-post-number">{blogPosts.indexOf(post) + 1}</span>
                <div className="sidebar-post-info">
                  <span className="sidebar-post-title">{post.title}</span>
                  <span className="sidebar-post-date">{post.date}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-section sidebar-newsletter">
        <h3 className="sidebar-title">Weekly Insights</h3>
        <p className="sidebar-newsletter-text">
          Get UGC strategy, platform breakdowns, and case studies in your inbox once a week.
        </p>
        <form className="sidebar-newsletter-form" noValidate onSubmit={(e) => {
          e.preventDefault();
          e.target.reset();
        }}>
          <input
            type="email"
            placeholder="you@brand.com"
            className="sidebar-newsletter-input"
            required
          />
          <button type="submit" className="btn-primary sidebar-newsletter-btn">
            Subscribe
          </button>
        </form>
      </div>
    </aside>
  );
}
