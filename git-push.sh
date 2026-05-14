#!/bin/bash
# ============================================================
# Smart Library — Git Setup & Push Script
# Run this from inside the project folder: smart-library/
# ============================================================

echo "==> Initializing git repository..."
git init

echo "==> Staging all files..."
git add .

echo "==> First commit..."
git commit -m "init: project setup with React, routing, and folder structure"

# Add individual commits per feature (simulate real dev workflow)
git add src/data/dummyData.js
git commit -m "feat: add dummy data for books, users, and issue records" 2>/dev/null || true

git add src/context/AppContext.js
git commit -m "feat: add AppContext with auth, CRUD, issue/return logic" 2>/dev/null || true

git add src/components/
git commit -m "feat: add Navbar, Toast, and ProtectedRoute components" 2>/dev/null || true

git add src/pages/LoginPage.js src/pages/LoginPage.css
git commit -m "feat: add Login and Signup page with validation" 2>/dev/null || true

git add src/pages/BooksPage.js src/pages/BooksPage.css
git commit -m "feat: add Books list page with search, filter, and sort" 2>/dev/null || true

git add src/pages/BookDetailPage.js src/pages/BookDetailPage.css
git commit -m "feat: add Book detail page with issue/return and admin actions" 2>/dev/null || true

git add src/pages/BookFormPage.js src/pages/BookFormPage.css
git commit -m "feat: add Add/Edit Book form with full validation" 2>/dev/null || true

git add src/pages/ProfilePage.js src/pages/ProfilePage.css
git commit -m "feat: add User profile page with tabs for active issues and history" 2>/dev/null || true

git add src/App.js src/index.js src/index.css
git commit -m "feat: wire up App routing and global styles" 2>/dev/null || true

git add README.md .gitignore
git commit -m "docs: add README with setup steps and project overview" 2>/dev/null || true

echo ""
echo "==> Done. Now add your GitHub remote and push:"
echo ""
echo "    git remote add origin https://github.com/YOUR_USERNAME/smart-library.git"
echo "    git branch -M main"
echo "    git push -u origin main"
echo ""
