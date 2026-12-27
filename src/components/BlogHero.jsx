import { Link } from 'react-router-dom';

export default function BlogHero({ post }) {
  return (
    <section className="blog-hero-section" aria-labelledby="blog-hero-heading">
      <div className="container">
        <div className="blog-hero-grid">
          <article className="blog-hero-card">
            <div className="blog-hero-badge">Featured</div>
            <Link to={`/blog/${post.slug}`} className="blog-hero-link" aria-label={`Read ${post.title}`}>
              <div className="blog-hero-image-wrapper">
                <img
                  src={post.featuredImage}
                  alt=""
                  className="blog-hero-image"
                  loading="lazy"
                />
                <span className="blog-hero-category">{post.category}</span>
              </div>
              <div className="blog-hero-content">
                <div className="blog-hero-meta">
                  <span className="blog-hero-date">{post.date}</span>
                  <span className="blog-hero-read-time">{post.readTime}</span>
                </div>
                <h1 id="blog-hero-heading" className="blog-hero-title">{post.title}</h1>
                <p className="blog-hero-excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
              </div>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
