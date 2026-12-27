import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogCard from '../components/BlogCard';
import { blogPosts } from '../data/blog';
import { useParams, Link } from 'react-router-dom';

export default function Category() {
  const { category } = useParams();
  const categoryName = category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const posts = blogPosts.filter(
    (post) => post.category.toLowerCase().replace(' ', '-') === category
  );

  if (posts.length === 0) {
    return (
      <>
        <Navbar />
        <main className="blog-post">
          <div className="container">
            <section className="blog-not-found" aria-label="Category not found">
              <h1 className="section-header">Category Not Found</h1>
              <p>The category you&rsquo;re looking for doesn&rsquo;t exist.</p>
              <Link to="/blog" className="btn-primary">
                Back to Insights
              </Link>
            </section>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="blog-hub">
        <section className="blog-hero" aria-labelledby="blog-category-heading">
          <div className="container">
            <div className="blog-hub-controls">
              <h1 id="blog-category-heading" className="blog-hub-title">{categoryName}</h1>
              <span className="blog-hub-subtitle">{posts.length} article{posts.length !== 1 ? 's' : ''}</span>
              <Link to="/blog" className="btn-outline blog-hub-back">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginRight: '0.5rem' }}>
                  <path d="M19 12H5M12 5l-7 7 7 7" />
                </svg>
                All Insights
              </Link>
            </div>
          </div>
        </section>

        <div className="blog-layout container">
          <div className="blog-main">
            <div className="blog-grid">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} variant="default" />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
