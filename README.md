# Smart Library Management System

A frontend-only React application for managing a library — books, members, issue/return tracking, and more. Built with React 18 and React Router v6. All data is stored in-memory using dummy JSON (no backend required).

---

## Features

- **Authentication** — Login and Signup with basic validation. Two roles: `member` and `admin`.
- **Books List** — Browse all books with category filters, availability filter, search by title/author/ISBN, and sort options.
- **Book Details** — Full book info including meta, description, copies. Members can issue/return from this page.
- **Add Book** — Admin-only form with full validation to add a new book.
- **Edit Book** — Admin-only form to update any existing book's details.
- **Delete Book** — Admin can remove a book with a confirm step.
- **Issue & Return** — Members can issue available books and return them. Due date is set to 14 days from issue.
- **Overdue Detection** — Overdue status shows automatically based on due date.
- **User Profile** — Displays personal details, active issues, and borrowing history in tabs.
- **Toast Notifications** — Non-intrusive feedback for all major actions.
- **Responsive Design** — Works on mobile and desktop.

---

## Tech Stack

| Layer       | Choice                     |
|-------------|----------------------------|
| Frontend    | React 18                   |
| Routing     | React Router v6            |
| State       | React Context + useState   |
| Persistence | localStorage (user session)|
| Data        | In-memory dummy JSON       |
| Styling     | Plain CSS with CSS Variables|
| Fonts       | Playfair Display + DM Sans |

---

## Demo Credentials

| Role   | Email                  | Password    |
|--------|------------------------|-------------|
| Member | srikanth@example.com      | password123 |
| Admin  | admin@library.com      | admin123    |

Admins can add, edit, and delete books. Members can issue and return books.

---

## Project Structure

```
src/
├── context/
│   └── AppContext.js       # Global state — books, users, issues, auth
├── data/
│   └── dummyData.js        # All dummy books, users, issue records
├── components/
│   ├── Navbar.js / .css
│   ├── Toast.js / .css
│   └── ProtectedRoute.js
├── pages/
│   ├── LoginPage.js / .css
│   ├── BooksPage.js / .css
│   ├── BookDetailPage.js / .css
│   ├── BookFormPage.js / .css
│   └── ProfilePage.js / .css
├── App.js
├── index.js
└── index.css
```

---

## Steps to Run

### Prerequisites
- Node.js v16+ installed
- npm or yarn

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/smart-library.git
cd smart-library
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm start
```

The app will open at `http://localhost:3000`.

### 4. Build for production

```bash
npm run build
```

---

## Pages Overview

| Route            | Page            | Access       |
|------------------|-----------------|--------------|
| `/login`         | Login / Signup  | Public       |
| `/books`         | Books List      | All users    |
| `/books/:id`     | Book Details    | All users    |
| `/add-book`      | Add Book Form   | Admin only   |
| `/edit-book/:id` | Edit Book Form  | Admin only   |
| `/profile`       | User Profile    | All users    |

---

## Notes

- This is a frontend-only project. No backend or database is used.
- All data resets on page refresh (except login session, which persists via localStorage).
- To add a persistent backend later, replace the context functions with API calls.

---

## Screenshots

> Login page, Books list, Book details, Add book form, and Profile page screenshots — see `/screenshots` folder or the demo video linked below.
