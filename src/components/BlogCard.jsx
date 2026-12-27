import { Link } from 'react-router-dom';

export default function BlogCard({ post, variant = 'default' }) {
  return (
    <article className={`blog-card blog-card--${variant}`}>
      <Link to={`/blog/${post.slug}`} className="blog-card-link" aria-label={`Read ${post.title}`}>
        <div className="blog-card-image-wrapper">
          <img
            src={post.featuredImage}
            alt=""
            className="blog-card-image"
            loading="lazy"
          />
          <span className="blog-card-category">{post.category}</span>
        </div>
        <div className="blog-card-content">
          <div className="blog-card-meta">
            <span className="blog-card-date">{post.date}</span>
            <span className="blog-card-read-time">{post.readTime}</span>
          </div>
          <h3 className="blog-card-title">{post.title}</h3>
          <p className="blog-card-excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
        </div>
      </Link>
    </article>
  );
}
