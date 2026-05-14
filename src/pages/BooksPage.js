import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/dummyData';
import './BooksPage.css';

function BookCard({ book }) {
  const stars = Math.round(book.rating);

  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div
        className="book-cover"
        style={{ background: getCoverColor(book.category) }}
      >
        <span className="cover-initials">
          {book.title
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 3)
            .toUpperCase()}
        </span>
        <div className={`avail-badge ${book.available ? 'avail' : 'unavail'}`}>
          {book.available ? 'Available' : 'Issued'}
        </div>
      </div>
      <div className="book-info">
        <span className="book-cat">{book.category}</span>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <div className="book-footer">
          <span className="book-stars">{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
          <span className="book-copies">{book.availableCopies}/{book.totalCopies} copies</span>
        </div>
      </div>
    </Link>
  );
}

const COVER_COLORS = {
  Fiction: 'linear-gradient(135deg, #2d5a4a, #4a8a6a)',
  'Non-Fiction': 'linear-gradient(135deg, #4a3a2a, #7a5a3a)',
  Science: 'linear-gradient(135deg, #2a3a5a, #3a5a8a)',
  History: 'linear-gradient(135deg, #5a3a2a, #8a5a3a)',
  Technology: 'linear-gradient(135deg, #1a2a3a, #3a4a5a)',
  Biography: 'linear-gradient(135deg, #5a2a3a, #8a3a4a)',
  Philosophy: 'linear-gradient(135deg, #3a2a5a, #5a3a8a)',
  Mystery: 'linear-gradient(135deg, #2a2a2a, #4a4a4a)',
  'Self-Help': 'linear-gradient(135deg, #2a5a3a, #4a8a5a)',
};

function getCoverColor(category) {
  return COVER_COLORS[category] || 'linear-gradient(135deg, #3a3a3a, #5a5a5a)';
}

export default function BooksPage() {
  const { books, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('title');
  const [filterAvail, setFilterAvail] = useState('all');

  const filtered = useMemo(() => {
    let list = [...books];

    if (activeCategory !== 'All') {
      list = list.filter((b) => b.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.includes(q)
      );
    }

    if (filterAvail === 'available') {
      list = list.filter((b) => b.available);
    } else if (filterAvail === 'issued') {
      list = list.filter((b) => !b.available);
    }

    list.sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'author') return a.author.localeCompare(b.author);
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'year') return b.year - a.year;
      return 0;
    });

    return list;
  }, [books, search, activeCategory, sortBy, filterAvail]);

  return (
    <div className="books-page fade-in">
      <div className="books-header">
        <div className="books-header-inner">
          <div>
            <h1 className="books-heading">Library Collection</h1>
            <p className="books-sub">
              {books.length} books across {CATEGORIES.length - 1} categories
            </p>
          </div>
          {currentUser?.role === 'admin' && (
            <Link to="/add-book" className="add-book-btn">
              + Add Book
            </Link>
          )}
        </div>
      </div>

      <div className="books-content">
        {/* Sidebar */}
        <aside className="books-sidebar">
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul className="category-list">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                    <span className="cat-count">
                      {cat === 'All'
                        ? books.length
                        : books.filter((b) => b.category === cat).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section">
            <h3>Availability</h3>
            <ul className="filter-list">
              {[
                { val: 'all', label: 'All Books' },
                { val: 'available', label: 'Available' },
                { val: 'issued', label: 'Issued Out' },
              ].map((opt) => (
                <li key={opt.val}>
                  <button
                    className={`cat-btn ${filterAvail === opt.val ? 'active' : ''}`}
                    onClick={() => setFilterAvail(opt.val)}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main */}
        <main className="books-main">
          <div className="search-bar-row">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by title, author, or ISBN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              {search && (
                <button className="clear-search" onClick={() => setSearch('')}>
                  ×
                </button>
              )}
            </div>
            <div className="sort-wrap">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="title">Sort: Title</option>
                <option value="author">Sort: Author</option>
                <option value="rating">Sort: Rating</option>
                <option value="year">Sort: Year</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">📭</p>
              <h3>No books found</h3>
              <p>Try adjusting your search or filter.</p>
            </div>
          ) : (
            <>
              <p className="results-count">{filtered.length} books found</p>
              <div className="books-grid">
                {filtered.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
