import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogPosts } from '../data/blog';
import { useParams, Link } from 'react-router-dom';
import NewsletterSignup from '../components/NewsletterSignup';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="blog-post">
          <div className="container">
            <section className="blog-not-found" aria-label="Blog post not found">
              <h1 className="section-header">Post Not Found</h1>
              <p>The blog post you&rsquo;re looking for doesn&rsquo;t exist.</p>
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
      <main className="blog-post">
        <section className="blog-post-hero">
          <div className="container">
            <div className="blog-post-hero-content">
              <span className="blog-post-eyebrow">{post.category}</span>
              <h1 className="blog-post-title">{post.title}</h1>
              <div className="blog-post-meta">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
                <span>{post.author}</span>
              </div>
              <p className="blog-post-lead" dangerouslySetInnerHTML={{ __html: post.excerpt }} />
            </div>
            <div className="blog-post-hero-image">
              <img src={post.featuredImage} alt="" className="blog-post-featured-image" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="blog-post-body" aria-labelledby="blog-post-content-heading">
          <div className="container">
            <div className="blog-post-layout">
              <article className="blog-post-article">
                <div
                  className="blog-post-content"
                  id="blog-post-content-heading"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
                <div className="blog-post-actions">
                  <Link to="/book" className="btn-primary blog-post-cta">
                    Discuss Your UGC Strategy
                  </Link>
                  <Link to="/blog" className="btn-outline blog-post-cta-secondary">
                    Back to Insights
                  </Link>
                </div>
              </article>

              <aside className="blog-post-sidebar">
                <NewsletterSignup />
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
