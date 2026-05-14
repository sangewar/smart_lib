import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './BookDetailPage.css';

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, currentUser, issueBook, returnBook, getUserIssues, deleteBook } = useApp();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const book = books.find((b) => b.id === parseInt(id));
  if (!book) {
    return (
      <div className="not-found">
        <h2>Book not found</h2>
        <Link to="/books">← Back to Books</Link>
      </div>
    );
  }

  const userIssues = currentUser ? getUserIssues(currentUser.id) : [];
  const activeIssue = userIssues.find(
    (i) => i.bookId === book.id && i.status !== 'returned'
  );

  const handleIssue = () => {
    issueBook(book.id);
  };

  const handleReturn = () => {
    if (activeIssue) returnBook(activeIssue.id);
  };

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    deleteBook(book.id);
    navigate('/books');
  };

  const isOverdue = activeIssue && new Date(activeIssue.dueDate) < new Date() && activeIssue.status !== 'returned';

  const stars = Math.round(book.rating);

  return (
    <div className="detail-page fade-in">
      <div className="detail-inner">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/books">Books</Link>
          <span> / </span>
          <span>{book.category}</span>
          <span> / </span>
          <span>{book.title}</span>
        </div>

        <div className="detail-grid">
          {/* Book Cover */}
          <div className="detail-left">
            <div
              className="detail-cover"
              style={{ background: getCoverGradient(book.category) }}
            >
              <span className="detail-initials">
                {book.title
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 3)
                  .toUpperCase()}
              </span>
            </div>
            <div className={`detail-avail-badge ${book.available ? 'avail' : 'unavail'}`}>
              {book.available
                ? `✓ Available (${book.availableCopies} copies)`
                : `✕ All copies issued`}
            </div>

            {/* Admin actions */}
            {currentUser?.role === 'admin' && (
              <div className="admin-actions">
                <Link to={`/edit-book/${book.id}`} className="edit-btn">
                  ✎ Edit Book
                </Link>
                <button
                  className={`delete-btn ${confirmDelete ? 'confirm' : ''}`}
                  onClick={handleDelete}
                >
                  {confirmDelete ? '⚠ Confirm Delete' : '🗑 Delete Book'}
                </button>
                {confirmDelete && (
                  <button
                    className="cancel-btn"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Book Info */}
          <div className="detail-right">
            <span className="detail-category">{book.category}</span>
            <h1 className="detail-title">{book.title}</h1>
            <p className="detail-author">by {book.author}</p>

            <div className="detail-rating">
              <span className="stars">{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
              <span className="rating-num">{book.rating} / 5</span>
            </div>

            <p className="detail-description">{book.description}</p>

            {/* Meta */}
            <div className="meta-grid">
              <div className="meta-item">
                <span className="meta-label">Publisher</span>
                <span className="meta-value">{book.publisher}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Year</span>
                <span className="meta-value">{book.year}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Pages</span>
                <span className="meta-value">{book.pages}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">ISBN</span>
                <span className="meta-value">{book.isbn}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Total Copies</span>
                <span className="meta-value">{book.totalCopies}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Available</span>
                <span className="meta-value">{book.availableCopies}</span>
              </div>
            </div>

            {/* Issue/Return for members */}
            {currentUser && currentUser.role !== 'admin' && (
              <div className="issue-section">
                {activeIssue ? (
                  <div className="issue-info">
                    <div className={`issue-status ${isOverdue ? 'overdue' : 'issued'}`}>
                      {isOverdue ? '⚠ Overdue' : '📖 Currently Issued'}
                    </div>
                    <p className="issue-dates">
                      Issued: <strong>{activeIssue.issuedDate}</strong> &nbsp;|&nbsp;
                      Due: <strong className={isOverdue ? 'text-red' : ''}>{activeIssue.dueDate}</strong>
                    </p>
                    <button className="return-btn" onClick={handleReturn}>
                      Return Book
                    </button>
                  </div>
                ) : (
                  <button
                    className="issue-btn"
                    disabled={!book.available}
                    onClick={handleIssue}
                  >
                    {book.available ? 'Issue This Book' : 'Not Available'}
                  </button>
                )}
                {book.available && !activeIssue && (
                  <p className="issue-note">
                    * Books are issued for 14 days
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const GRADIENTS = {
  Fiction: 'linear-gradient(160deg, #2d5a4a, #4a8a6a)',
  'Non-Fiction': 'linear-gradient(160deg, #4a3a2a, #7a5a3a)',
  Science: 'linear-gradient(160deg, #2a3a5a, #3a5a8a)',
  History: 'linear-gradient(160deg, #5a3a2a, #8a5a3a)',
  Technology: 'linear-gradient(160deg, #1a2a3a, #3a4a5a)',
  Biography: 'linear-gradient(160deg, #5a2a3a, #8a3a4a)',
  Philosophy: 'linear-gradient(160deg, #3a2a5a, #5a3a8a)',
  Mystery: 'linear-gradient(160deg, #2a2a2a, #4a4a4a)',
  'Self-Help': 'linear-gradient(160deg, #2a5a3a, #4a8a5a)',
};

function getCoverGradient(category) {
  return GRADIENTS[category] || 'linear-gradient(160deg, #3a3a3a, #5a5a5a)';
}
