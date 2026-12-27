import { useState } from 'react';
import { blogPosts } from '../data/blog';

export default function CategoryPills({ onFilterChange }) {
  const categories = [...new Set(blogPosts.map((p) => p.category))];
  const [active, setActive] = useState('all');

  const countFor = (cat) =>
    cat === 'all' ? blogPosts.length : blogPosts.filter((p) => p.category === cat).length;

  const handleSelect = (cat) => {
    setActive(cat);
    onFilterChange(cat);
  };

  return (
    <div className="category-pills" role="tablist" aria-label="Filter by category">
      <button
        role="tab"
        aria-selected={active === 'all'}
        className={`category-pill ${active === 'all' ? 'active' : ''}`}
        onClick={() => handleSelect('all')}
      >
        <span>All</span>
        <span className="category-pill-count">{countFor('all')}</span>
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          role="tab"
          aria-selected={active === cat}
          className={`category-pill ${active === cat ? 'active' : ''}`}
          onClick={() => handleSelect(cat)}
        >
          <span>{cat}</span>
          <span className="category-pill-count">{countFor(cat)}</span>
        </button>
      ))}
    </div>
  );
}
