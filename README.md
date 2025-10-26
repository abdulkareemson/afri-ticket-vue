````markdown
# AfriTicket — Multi-Framework Ticket Web App

AfriTicket is a modern, responsive, and fully functional ticket management web application. It allows users to manage events, track tickets, and update ticket statuses seamlessly. This project is implemented in **three frontend frameworks**: React, Vue.js, and Twig (PHP templates), maintaining **consistent design and functionality** across all versions.

---

## Table of Contents

- [Features](#features)
- [Framework Implementations](#framework-implementations)
- [Setup & Installation](#setup--installation)
- [Folder Structure](#folder-structure)
- [Authentication & Protected Routes](#authentication--protected-routes)
- [Ticket Management](#ticket-management)
- [Design & Layout](#design--layout)
- [Accessibility](#accessibility)
- [Test User Credentials](#test-user-credentials)
- [Notes](#notes)

---

## Features

- Landing page with **hero section, wavy SVG background, and decorative circles**
- Authentication: Login & Signup with validation and error messages
- Dashboard with ticket summary: total, open, in-progress, and closed tickets
- Ticket Management (CRUD): create, read, update, delete tickets
- Session management using **localStorage** (React & Vue) / JSON storage (Twig)
- Responsive design for mobile, tablet, and desktop
- Toast notifications and inline validation feedback
- Consistent design across all frameworks

---

## Framework Implementations

| Framework | Directory / Repo    | Status                |
| --------- | ------------------- | --------------------- |
| React     | `afri-ticket-react` | ✅ Complete           |
| Vue.js    | `afri-ticket-vue`   | ✅ Complete           |
| Twig      | `afri-ticket-twig`  | ⚙️ In progress / next |

---

## Setup & Installation

### React Version

```bash
git clone <react-repo-link>
cd afri-ticket-react
npm install
npm run dev
```
````

### Vue Version

```bash
git clone <vue-repo-link>
cd afri-ticket-vue
npm install
npm run dev
```

### Twig Version

```bash
git clone <twig-repo-link>
cd afri-ticket-twig
composer install
php -S localhost:8000
```

> All versions are responsive and follow the same **max-width 1440px** layout.

---

## Folder Structure (Vue / React Example)

```
src/
├─ assets/          # Images, SVGs, logos
├─ components/      # Reusable components: Navbar, Footer, Buttons
├─ pages/           # Page-level components: Landing, Login, Dashboard
├─ context/         # React only: AuthContext
├─ stores/          # Vue only: Pinia stores
├─ utils/           # Helpers: validation, storage, fake API
├─ App.jsx / App.vue
├─ main.jsx / main.js
```

Twig version follows a **`templates/` + `public/` + `data/`** structure.

---

## Authentication & Protected Routes

- Login / Signup validation ensures correct email & password formats.
- Only authenticated users can access **Dashboard** and **Ticket Management**.
- Logging out clears session and redirects to the landing page.

---

## Ticket Management

- Tickets have fields: `title`, `description`, `priority`, `status`.
- Statuses: `open`, `in_progress`, `closed`
- Priorities: `low`, `medium`, `high`
- CRUD operations simulate API behavior using **localStorage** (React/Vue) or JSON (Twig).
- Validation prevents empty or invalid entries.
- Clear feedback via toast notifications or inline messages.

---

## Design & Layout

- Max-width: 1440px, centered horizontally
- Hero section includes:

  - Wavy SVG at bottom
  - At least one decorative circle overlapping
  - Call-to-action buttons: **Login** & **Get Started**

- Card-style boxes for tickets, stats, and features
- Responsive: mobile stacked layout, desktop multi-column grid
- Colors:

  - `open` → Green
  - `in_progress` → Amber
  - `closed` → Gray

---

## Accessibility

- Semantic HTML & proper alt text for images
- Visible focus states for interactive elements
- Sufficient color contrast for text and UI components

---

## Test User Credentials

| Name      | Email                                       | Password |
| --------- | ------------------------------------------- | -------- |
| Test User | [test@example.com](mailto:test@example.com) | test1234 |

> You can also create new users via Signup forms.

---

## Notes

- All three framework implementations **share identical UI and layout**
- Vue uses **Pinia** for state management
- React uses **Context API**
- Twig version uses PHP templates and JSON storage
- Toast notifications:
