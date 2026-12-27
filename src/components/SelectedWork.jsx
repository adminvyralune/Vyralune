import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const base = import.meta.env.BASE_URL;
const media = (slug) => ({
  poster: `${base}posters/${slug}.jpg`,
  previewVideo: `${base}videos/previews/${slug}.mp4`,
  video: `${base}videos/${slug}.mp4`,
});

const workItems = [
  {
    id: 12,
    title: 'Car — Automotive UGC',
    brand: 'Automotive Showcase',
    category: 'Automotive · Featured',
    metric: '1.4M Organic Views',
    context: 'Dynamic handheld exterior & interior shots • Creator voiceover',
    objective: 'Drive showroom inquiries and test-drive bookings through native short-form reels.',
    creativeAngle: 'Creator walkaround highlighting exterior styling, cockpit details, and real-road driving feel.',
    spend: '$4,500 production + $8,000 media',
    results: '1.4M organic views • 3.2x ROAS • 24% lift in test-drive bookings',
    ...media('car'),
    type: 'products',
  },
  {
    id: 1,
    title: 'Tasting Table — Food & Bev UGC',
    brand: 'Tasting Table',
    category: 'Food & Beverage',
    metric: '2.3M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    objective: 'Drive organic reach and affiliate link clicks for a new cookware launch.',
    creativeAngle: 'Authentic "cook with me" reel featuring a home chef using the product in a real kitchen, with burned-in captions for sound-off viewing.',
    spend: '$4,200 production + $8,000 media',
    results: '2.3M organic views • 12% engagement rate • 3.1x ROAS on paid boost',
    ...media('tasting-table'),
    type: 'products',
  },
  {
    id: 2,
    title: 'Elle Early — Cafe UGC',
    brand: 'Elle Early',
    category: 'Food & Beverage',
    metric: '4.1x Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    objective: 'Increase foot traffic and app orders for a new cafe location.',
    creativeAngle: 'Creator visits the cafe, orders the signature drink, and captures the "first sip" moment in native Reels format.',
    spend: '$3,800 production + $5,000 media',
    results: '4.1x ROAS • 2,400 link clicks • 18% increase in weekend foot traffic',
    ...media('elle-early'),
    type: 'products',
  },
  {
    id: 3,
    title: 'Bullet Blues — Apparel UGC',
    brand: 'Bullet Blues',
    category: 'Apparel & Fashion',
    metric: '180K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    objective: 'Reduce return rate and boost conversion on denim product pages.',
    creativeAngle: 'Fit-demo reels showing real body types, with creators voicing honest fit notes and styling tips.',
    spend: '$5,100 production + $12,000 media',
    results: '180K link clicks • 22% lower return rate • 2.9x ROAS',
    ...media('bullet-blues'),
    type: 'products',
  },
  {
    id: 4,
    title: 'Bloom Cake — Food & Bev UGC',
    brand: 'Bloom Cake',
    category: 'Food & Beverage',
    metric: '980K Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    objective: 'Launch a new cake flavor and drive local delivery orders.',
    creativeAngle: 'Behind-the-scenes baking reel with a local food creator, emphasizing texture and "ASMR" audio.',
    spend: '$3,200 production + $4,000 media',
    results: '980K organic views • 34% increase in delivery orders • 1.8x ROAS on boosted posts',
    ...media('bloom-cake-demo-1'),
    type: 'products',
  },
  {
    id: 5,
    title: 'Chitrangada — Beauty UGC',
    brand: 'Chitrangada',
    category: 'Beauty & Skincare',
    metric: '3.4x Paid Social ROAS',
    context: 'Phone-shot aesthetic • Burned-in captions • Before/after structure',
    objective: 'Build trust for a new serum launch with before/after social proof.',
    creativeAngle: '30-day skin challenge reels from verified buyers, showing weekly progress in vertical short-form format.',
    spend: '$4,600 production + $7,500 media',
    results: '3.4x ROAS • 11,000 new email signups • 4.2% conversion rate from ads',
    ...media('chitrangada'),
    type: 'products',
  },
  {
    id: 6,
    title: 'Diamond Gusset — Apparel UGC',
    brand: 'Diamond Gusset',
    category: 'Apparel & Fashion',
    metric: '94K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    objective: 'Drive holiday-season sales for denim and workwear.',
    creativeAngle: 'Durability-test reels — creators wearing the jeans in real work settings, with "torture test" hooks.',
    spend: '$4,900 production + $10,000 media',
    results: '94K link clicks • 3.1x ROAS • 15% increase in holiday revenue',
    ...media('diamond-gusset'),
    type: 'products',
  },
  {
    id: 7,
    title: "Effie's Homemade — Food UGC",
    brand: "Effie's Homemade",
    category: 'Food & Beverage',
    metric: '1.1M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    objective: 'Expand regional distribution through awareness in target markets.',
    creativeAngle: 'Creator cooks a family recipe using the product, ending with a "where to buy" call-to-action.',
    spend: '$3,400 production + $3,500 media',
    results: '1.1M organic views • 8,500 profile visits • 40% increase in retailer inquiries',
    ...media('effies-homemade'),
    type: 'products',
  },
  {
    id: 8,
    title: 'Ginew — Apparel UGC',
    brand: 'Ginew',
    category: 'Apparel & Fashion',
    metric: '67K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    objective: 'Position raw denim brand as premium and drive DTC sales.',
    creativeAngle: 'Craftsmanship-focused reels showing selvedge denim production details and creator wear-tests.',
    spend: '$4,300 production + $6,500 media',
    results: '67K link clicks • 2.7x ROAS • 9% increase in DTC conversion',
    ...media('ginew'),
    type: 'products',
  },
  {
    id: 9,
    title: "Morgenstern's Finest Ice Cream — Food UGC",
    brand: "Morgenstern's Finest Ice Cream",
    category: 'Food & Beverage',
    metric: '1.4M Organic Views',
    context: 'Creator handheld • Real kitchen setting • Native TikTok format',
    objective: 'Drive summer foot traffic to NYC flagship and online pint sales.',
    creativeAngle: 'Creator taste-test reels with exaggerated "first bite" reactions and trending audio.',
    spend: '$3,900 production + $4,800 media',
    results: '1.4M organic views • 12% increase in store visits • 2.1x ROAS on paid',
    ...media('morgenstern'),
    type: 'products',
  },
  {
    id: 10,
    title: 'ORIGIN® — Apparel UGC',
    brand: 'ORIGIN®',
    category: 'Apparel & Fashion',
    metric: '76K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    objective: 'Launch a new activewear line and build brand awareness.',
    creativeAngle: 'Creator workout reels showing the apparel in motion, with stretch and moisture-wicking demos.',
    spend: '$4,700 production + $9,000 media',
    results: '76K link clicks • 2.8x ROAS • 18% increase in new customer acquisition',
    ...media('origin'),
    type: 'products',
  },
  {
    id: 11,
    title: 'Round-House — Apparel UGC',
    brand: 'Round-House',
    category: 'Apparel & Fashion',
    metric: '82K Link Clicks',
    context: 'Authentic fit demo • Outdoor/studio mix • Creator voiceover',
    objective: 'Drive workwear sales ahead of the construction season.',
    creativeAngle: 'Creator "day in the life" reels wearing the workwear on job sites, emphasizing durability.',
    spend: '$4,100 production + $7,200 media',
    results: '82K link clicks • 3.0x ROAS • 11% increase in B2B bulk orders',
    ...media('round-house'),
    type: 'products',
  },
];

const tabs = [
  { id: 'all', label: 'All Work' },
  { id: 'products', label: 'Product Demos' },
];

function WorkCard({ item, onOpenModal }) {
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoError, setVideoError] = useState(false);

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return item.length;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) setDuration(video.duration);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) setCurrentTime(video.currentTime);
  };

  const handleVideoError = () => {
    setVideoError(true);
  };

  const handlePlay = () => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    onOpenModal(item);
  };

  return (
    <article
      className="work-card"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenModal(item); } }}
      aria-label={`View ${item.title} case study`}
    >
      <div className="work-image-wrapper">
        {videoError ? (
          <div className="work-image-fallback">
            <span className="work-type-badge" aria-hidden="true">{item.category}</span>
            <span className="work-metric">{item.metric}</span>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={item.previewVideo}
              poster={item.poster}
              className="work-image"
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onError={handleVideoError}
              aria-label={`${item.title} campaign reel`}
            />
            <span className="work-video-badge" aria-hidden="true">REEL</span>
            <span className="work-length">{formatTime(duration)}</span>
            {duration > 0 && (
              <span className="work-current-time">{formatTime(currentTime)}</span>
            )}
            <span className="work-type-badge" aria-hidden="true">{item.category}</span>
          </>
        )}
        <div className="work-overlay">
          <span className="work-play">Watch Reel</span>
        </div>
      </div>
      <div className="work-info">
        <h3 className="work-title">{item.title}</h3>
        <span className="work-metric">{item.metric}</span>
        <p className="work-context">{item.context}</p>
      </div>
    </article>
  );
}

function VideoModal({ item, onClose, isOpen }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className="video-modal-overlay"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="video-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close video">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="modal-video-wrapper">
          <video
            ref={videoRef}
            src={item.video}
            poster={item.poster}
            className="modal-video"
            controls
            autoPlay
            playsInline
          />
        </div>
        <div className="modal-info">
          <div className="modal-header-meta">
            <span className="modal-brand">{item.brand}</span>
            <span className="modal-category">{item.category}</span>
          </div>
          <h3 id="modal-title" className="modal-title">{item.title}</h3>
          <span className="modal-metric">{item.metric}</span>
          <p className="modal-context">{item.context}</p>

          <div className="case-study-details">
            <div className="case-detail">
              <h4 className="case-detail-title">Objective</h4>
              <p className="case-detail-text">{item.objective}</p>
            </div>
            <div className="case-detail">
              <h4 className="case-detail-title">Creative Angle</h4>
              <p className="case-detail-text">{item.creativeAngle}</p>
            </div>
            <div className="case-detail">
              <h4 className="case-detail-title">Production Spend</h4>
              <p className="case-detail-text">{item.spend}</p>
            </div>
            <div className="case-detail">
              <h4 className="case-detail-title">Results</h4>
              <p className="case-detail-text">{item.results}</p>
            </div>
          </div>

          <Link to="/contact" className="btn-primary modal-cta" onClick={onClose}>
            Discuss Similar Project
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function SelectedWork() {
  const [ref, isVisible] = useScrollAnimation();
  const [activeTab, setActiveTab] = useState('all');
  const [modalItem, setModalItem] = useState(null);

  const filteredItems = activeTab === 'all'
    ? workItems
    : workItems.filter(item => item.type === activeTab);

  const openModal = (item) => setModalItem(item);
  const closeModal = () => setModalItem(null);

  return (
    <section ref={ref} className={`selected-work animate-fade-up ${isVisible ? 'visible' : ''}`} id="work" aria-labelledby="work-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="work-heading" className="section-header">Selected Work</h2>
          <div className="work-tabs" role="tablist" aria-label="Filter work by type">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`tabpanel-${tab.id}`}
                className={`work-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>
        <div className="work-grid" role="tabpanel" id={`tabpanel-${activeTab}`} aria-label={`${activeTab} work`}>
          {filteredItems.map((item) => (
            <WorkCard key={item.id} item={item} onOpenModal={openModal} />
          ))}
        </div>
        {filteredItems.length === 0 && (
          <p className="no-work-message">No projects in this category yet.</p>
        )}
        <VideoModal item={modalItem} isOpen={!!modalItem} onClose={closeModal} />
      </div>
    </section>
  );
}