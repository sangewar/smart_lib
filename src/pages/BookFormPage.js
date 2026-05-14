import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/dummyData';
import './BookFormPage.css';

const EMPTY_FORM = {
  title: '',
  author: '',
  category: 'Fiction',
  isbn: '',
  publisher: '',
  year: '',
  pages: '',
  description: '',
  totalCopies: '',
  availableCopies: '',
};

export default function BookFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, addBook, updateBook } = useApp();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit) {
      const book = books.find((b) => b.id === parseInt(id));
      if (book) {
        setForm({
          title: book.title,
          author: book.author,
          category: book.category,
          isbn: book.isbn,
          publisher: book.publisher,
          year: String(book.year),
          pages: String(book.pages),
          description: book.description,
          totalCopies: String(book.totalCopies),
          availableCopies: String(book.availableCopies),
        });
      }
    }
  }, [id, isEdit, books]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (!form.author.trim()) errs.author = 'Author is required.';
    if (!form.isbn.trim()) errs.isbn = 'ISBN is required.';
    if (!form.publisher.trim()) errs.publisher = 'Publisher is required.';
    if (!form.year || isNaN(form.year) || +form.year < 1000 || +form.year > new Date().getFullYear()) {
      errs.year = 'Enter a valid publication year.';
    }
    if (!form.pages || isNaN(form.pages) || +form.pages < 1) {
      errs.pages = 'Enter a valid page count.';
    }
    if (!form.description.trim()) errs.description = 'Description is required.';
    if (!form.totalCopies || isNaN(form.totalCopies) || +form.totalCopies < 1) {
      errs.totalCopies = 'Enter number of total copies.';
    }
    if (
      form.availableCopies === '' ||
      isNaN(form.availableCopies) ||
      +form.availableCopies < 0
    ) {
      errs.availableCopies = 'Enter available copies (0 or more).';
    } else if (+form.availableCopies > +form.totalCopies) {
      errs.availableCopies = 'Cannot exceed total copies.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (isEdit) {
      updateBook(parseInt(id), form);
      navigate(`/books/${id}`);
    } else {
      const newBook = addBook(form);
      navigate(`/books/${newBook.id}`);
    }
  };

  const categoriesWithoutAll = CATEGORIES.filter((c) => c !== 'All');

  return (
    <div className="form-page fade-in">
      <div className="form-inner">
        <div className="form-header">
          <h1 className="form-title">
            {isEdit ? 'Edit Book' : 'Add New Book'}
          </h1>
          <p className="form-sub">
            {isEdit
              ? 'Update the book details below.'
              : 'Fill in the details to add a new book to the library.'}
          </p>
        </div>

        <form className="book-form" onSubmit={handleSubmit} noValidate>
          <div className="form-section">
            <h2 className="section-title">Basic Information</h2>
            <div className="form-row two-col">
              <div className="fg">
                <label>Book Title *</label>
                <input
                  name="title"
                  type="text"
                  placeholder="e.g. The Great Gatsby"
                  value={form.title}
                  onChange={handleChange}
                  className={errors.title ? 'error' : ''}
                />
                {errors.title && <p className="fe">{errors.title}</p>}
              </div>
              <div className="fg">
                <label>Author *</label>
                <input
                  name="author"
                  type="text"
                  placeholder="e.g. F. Scott Fitzgerald"
                  value={form.author}
                  onChange={handleChange}
                  className={errors.author ? 'error' : ''}
                />
                {errors.author && <p className="fe">{errors.author}</p>}
              </div>
            </div>

            <div className="form-row two-col">
              <div className="fg">
                <label>Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  {categoriesWithoutAll.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="fg">
                <label>ISBN *</label>
                <input
                  name="isbn"
                  type="text"
                  placeholder="e.g. 978-0743273565"
                  value={form.isbn}
                  onChange={handleChange}
                  className={errors.isbn ? 'error' : ''}
                />
                {errors.isbn && <p className="fe">{errors.isbn}</p>}
              </div>
            </div>

            <div className="form-row two-col">
              <div className="fg">
                <label>Publisher *</label>
                <input
                  name="publisher"
                  type="text"
                  placeholder="e.g. Scribner"
                  value={form.publisher}
                  onChange={handleChange}
                  className={errors.publisher ? 'error' : ''}
                />
                {errors.publisher && <p className="fe">{errors.publisher}</p>}
              </div>
              <div className="fg">
                <label>Year *</label>
                <input
                  name="year"
                  type="number"
                  placeholder="e.g. 2020"
                  value={form.year}
                  onChange={handleChange}
                  className={errors.year ? 'error' : ''}
                />
                {errors.year && <p className="fe">{errors.year}</p>}
              </div>
            </div>

            <div className="form-row">
              <div className="fg">
                <label>Pages *</label>
                <input
                  name="pages"
                  type="number"
                  placeholder="e.g. 320"
                  value={form.pages}
                  onChange={handleChange}
                  className={errors.pages ? 'error' : ''}
                />
                {errors.pages && <p className="fe">{errors.pages}</p>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Description</h2>
            <div className="fg">
              <label>Book Description *</label>
              <textarea
                name="description"
                placeholder="Write a brief description of the book..."
                rows={5}
                value={form.description}
                onChange={handleChange}
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <p className="fe">{errors.description}</p>}
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Inventory</h2>
            <div className="form-row two-col">
              <div className="fg">
                <label>Total Copies *</label>
                <input
                  name="totalCopies"
                  type="number"
                  min="1"
                  placeholder="e.g. 5"
                  value={form.totalCopies}
                  onChange={handleChange}
                  className={errors.totalCopies ? 'error' : ''}
                />
                {errors.totalCopies && <p className="fe">{errors.totalCopies}</p>}
              </div>
              <div className="fg">
                <label>Available Copies *</label>
                <input
                  name="availableCopies"
                  type="number"
                  min="0"
                  placeholder="e.g. 4"
                  value={form.availableCopies}
                  onChange={handleChange}
                  className={errors.availableCopies ? 'error' : ''}
                />
                {errors.availableCopies && (
                  <p className="fe">{errors.availableCopies}</p>
                )}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-action"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button type="submit" className="submit-action">
              {isEdit ? 'Save Changes' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
