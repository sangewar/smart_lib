import React, { createContext, useContext, useState, useEffect } from 'react';
import { DUMMY_BOOKS, DUMMY_USERS, DUMMY_ISSUES } from '../data/dummyData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [books, setBooks] = useState(DUMMY_BOOKS);
  const [issues, setIssues] = useState(DUMMY_ISSUES);
  const [users] = useState(DUMMY_USERS);
  const [toast, setToast] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('libraryUser');
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem('libraryUser');
      }
    }
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      const userToStore = { ...found };
      delete userToStore.password;
      setCurrentUser(userToStore);
      localStorage.setItem('libraryUser', JSON.stringify(userToStore));
      showToast(`Welcome back, ${found.name.split(' ')[0]}!`);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  const signup = (name, email, password) => {
    const exists = users.find((u) => u.email === email);
    if (exists) {
      return { success: false, error: 'This email is already registered.' };
    }
    const newUser = {
      id: users.length + 1,
      name,
      email,
      role: 'member',
      phone: '',
      address: '',
      joinedDate: new Date().toISOString().split('T')[0],
      membershipId: `LIB-2025-00${users.length + 1}`,
      avatar: null,
    };
    setCurrentUser(newUser);
    localStorage.setItem('libraryUser', JSON.stringify(newUser));
    showToast(`Welcome to Smart Library, ${name.split(' ')[0]}!`);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('libraryUser');
    showToast('You have been logged out.', 'info');
  };

  const addBook = (bookData) => {
    const newBook = {
      ...bookData,
      id: books.length + 1,
      available: parseInt(bookData.availableCopies) > 0,
      totalCopies: parseInt(bookData.totalCopies),
      availableCopies: parseInt(bookData.availableCopies),
      rating: 0,
      cover: `https://via.placeholder.com/200x280/7c5c3a/fff?text=${bookData.title
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 3)}`,
    };
    setBooks((prev) => [...prev, newBook]);
    showToast(`"${bookData.title}" added successfully!`);
    return newBook;
  };

  const updateBook = (id, bookData) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              ...bookData,
              available: parseInt(bookData.availableCopies) > 0,
              totalCopies: parseInt(bookData.totalCopies),
              availableCopies: parseInt(bookData.availableCopies),
            }
          : b
      )
    );
    showToast('Book updated successfully!');
  };

  const deleteBook = (id) => {
    const book = books.find((b) => b.id === id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
    showToast(`"${book?.title}" has been removed.`, 'info');
  };

  const issueBook = (bookId) => {
    const book = books.find((b) => b.id === bookId);
    if (!book || book.availableCopies < 1) {
      showToast('No copies available to issue.', 'error');
      return false;
    }

    const alreadyIssued = issues.find(
      (i) =>
        i.bookId === bookId &&
        i.userId === currentUser.id &&
        i.status !== 'returned'
    );
    if (alreadyIssued) {
      showToast('You already have this book issued.', 'error');
      return false;
    }

    const today = new Date();
    const due = new Date(today);
    due.setDate(due.getDate() + 14);

    const newIssue = {
      id: issues.length + 1,
      bookId,
      userId: currentUser.id,
      bookTitle: book.title,
      issuedDate: today.toISOString().split('T')[0],
      dueDate: due.toISOString().split('T')[0],
      returnedDate: null,
      status: 'issued',
    };

    setIssues((prev) => [...prev, newIssue]);
    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId
          ? {
              ...b,
              availableCopies: b.availableCopies - 1,
              available: b.availableCopies - 1 > 0,
            }
          : b
      )
    );
    showToast(`"${book.title}" issued! Due on ${due.toDateString()}.`);
    return true;
  };

  const returnBook = (issueId) => {
    const issue = issues.find((i) => i.id === issueId);
    if (!issue) return;

    const today = new Date().toISOString().split('T')[0];
    setIssues((prev) =>
      prev.map((i) =>
        i.id === issueId
          ? { ...i, returnedDate: today, status: 'returned' }
          : i
      )
    );
    setBooks((prev) =>
      prev.map((b) =>
        b.id === issue.bookId
          ? {
              ...b,
              availableCopies: b.availableCopies + 1,
              available: true,
            }
          : b
      )
    );
    showToast(`"${issue.bookTitle}" returned successfully!`);
  };

  const getUserIssues = (userId) => {
    return issues.filter((i) => i.userId === userId);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        books,
        issues,
        toast,
        login,
        signup,
        logout,
        addBook,
        updateBook,
        deleteBook,
        issueBook,
        returnBook,
        getUserIssues,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
