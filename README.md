# 📚 Library Management System

A role-based library management app built with **Vanilla JavaScript** and **Tailwind CSS**. Users can switch between Admin and Member views to manage and interact with books.

## Features

- 🔐 **Role-based views** — Admin and Member modes
- ➕ **Add books** — Admins can add new books with title, author, and genre
- 📖 **Borrow books** — Members can borrow available books
- 🔄 **Return books** — Members can return borrowed books
- 💾 **Persistent storage** — Books and borrowed state saved via localStorage

## Tech Stack

- HTML5
- Tailwind CSS
- Vanilla JavaScript (ES6 Modules)
- localStorage API

## Project Structure

```
src/
├── main.js
├── models/
│   ├── User.js
│   ├── Admin.js
│   ├── Member.js
│   └── Book.js
└── services/
    └── LibraryService.js
```

## Getting Started

```bash
# Clone the repo
git clone https://github.com/reqee99/library-management-system.git

# Navigate into the project
cd library-management-system

# Install dependencies
npm install

# Start the dev server
npm run dev
```

## OOP Concepts Used

- **Classes & Inheritance** — `User` → `Admin`, `Member`
- **Encapsulation** — Private fields (`#books`) in `LibrarySystem`
- **WeakMap** — Used for private borrowed books per member
- **ES6 Modules** — Separated concerns across files

## Author

Built as a practice project to learn OOP in JavaScript.
  