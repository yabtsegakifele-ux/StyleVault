# StyleVault: A Web-Based Fashion Discovery and Style Inspiration Platform

## Academic Submission Overview

- **Official Project Title:** StyleVault: A Web-Based Fashion Discovery and Style Inspiration Platform
- **Course:** Internet and Web Programming I — Group Mini Project
- **GitHub Repository Link:** `[Insert GitHub Repository URL Here]`
- **Group Members (5 Collaborators):**
  1. `[Insert Group Member 1 Name & Student ID]`
  2. `[Insert Group Member 2 Name & Student ID]`
  3. `[Insert Group Member 3 Name & Student ID]`
  4. `[Insert Group Member 4 Name & Student ID]`
  5. `[Insert Group Member 5 Name & Student ID]`

---

## 1. Project Introduction & Purpose

**StyleVault** is a frontend web-based fashion discovery and style inspiration platform designed to help users explore curated clothing collections, seasonal fashion trends, outfit photography, and practical styling advice. Rather than operating as an e-commerce store with shopping carts or checkout flows, StyleVault focuses on editorial presentation, wardrobe education, and visual style inspiration.

### Problem Statement
Many people interested in fashion struggle to find calm, structured outfit inspiration online because most websites are either cluttered e-commerce stores pushing purchases or unorganized image feeds without styling explanations. Users need a clear, accessible space where clothing collections, outfit photographs, and combination tips work together to explain *why* an outfit looks cohesive.

### Intended Users
- Students and everyday visitors seeking practical outfit ideas for casual, formal, urban, or cultural occasions.
- Fashion enthusiasts exploring seasonal color harmonies, capsule wardrobe planning, and fabric pairing tips.
- Anyone looking for structured style inspiration across desktop and mobile devices.

---

## 2. Main Website Features

1. **Responsive Luxury Editorial Design:** Cohesive visual identity built around Black (`#111111`), Cream (`#F5F0E6`), Champagne Gold (`#C6A15B`), White (`#FFFFFF`), and Dark Gray (`#333333`), paired with `Playfair Display` headings and `Inter` body text.
2. **Five Connected Semantic HTML5 Pages:** Seamless navigation across Home, Collections, Style Gallery, Fashion Journal, and About & Contact.
3. **Live Collection Search & Category Filtering (`collections.html`):** Filter 8 curated collections by category (`All`, `Casual`, `Formal`, `Streetwear`, `Traditional`) or search dynamically by collection name, fabric, or keyword, with live result counts and an empty-state reset button.
4. **Interactive Style Gallery Lightbox (`gallery.html`):** Responsive outfit grid with category filtering and an accessible modal viewer displaying full look imagery, outfit descriptions, styling notes, and `Previous` / `Next` navigation.
5. **Validated Contact Form (`contact.html`):** Client-side validation for required fields and email format with accessible inline error messages and a clear submission confirmation banner.
6. **Accessible Mobile Navigation (`js/main.js`):** Responsive hamburger menu toggle with `aria-expanded` state management and keyboard `Escape` support.

---

## 3. Technologies Used & Role of Each Layer

This project uses **only** core web standards required for Internet and Web Programming I:

- **HTML5 (`index.html`, `collections.html`, `gallery.html`, `journal.html`, `contact.html`):**
  Provides semantic document structure using `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`, headings (`<h1>`–`<h4>`), paragraphs, unordered/ordered lists, accessible skip links, descriptive `alt` text for every image, and properly labeled form controls (`<label for="...">`).
- **CSS3 (`css/style.css`):**
  Controls presentation via an external stylesheet using CSS custom properties (`:root`), typography rules, color contrast, box-model spacing (`padding`, `margin`, `border`), Flexbox, CSS Grid, subtle hover transitions, and responsive `@media` breakpoints (`992px` and `768px`) for tablet and mobile screens.
- **Vanilla JavaScript (`js/main.js`, `js/collections.js`, `js/gallery.js`, `js/contact.js`):**
  Adds client-side interactivity without external frameworks or libraries:
  - `js/main.js`: Controls the mobile navigation toggle, link-click closing, Escape key closing, and resize cleanup.
  - `js/collections.js`: Filters collection cards by category, performs real-time keyword search, supports `?category=` URL parameters from the Home page, updates live counts, and handles empty-state resets.
  - `js/gallery.js`: Filters gallery looks and manages the interactive modal viewer (`open`, `close`, `Previous`, `Next`, backdrop click, and arrow/Escape keys).
  - `js/contact.js`: Validates required fields and email format on submission, manages `aria-invalid` and inline error text, and displays success/error feedback banners.

---

## 4. Website Pages & Folder Structure

```text
StyleVault/
|-- index.html          # Home page: hero, introduction, featured collections, trends, inspiration, CTA
|-- collections.html    # Collections page: Casual, Formal, Streetwear, Traditional + search & filters
|-- gallery.html        # Style Gallery page: outfit grid, category filter, interactive lightbox modal
|-- journal.html        # Fashion Journal page: editorial articles, trends, styling & combination tips
|-- contact.html        # About & Contact page: mission, contact details, validated inquiry form
|-- css/
|   |-- style.css       # Shared external stylesheet for layout, typography, theme, and responsiveness
|-- js/
|   |-- main.js         # Shared mobile navigation toggle
|   |-- collections.js  # Search and category filtering logic
|   |-- gallery.js      # Gallery category filter and interactive modal viewer
|   |-- contact.js      # Contact form validation and status feedback
|-- images/             # Curated fashion photography assets
|-- .gitignore          # Standard exclusions for OS, editor, and temporary files
|-- README.md           # Project overview, submission guide, and Git collaboration workflow
|-- TESTING.md          # Complete testing log and verification results
```

---

## 5. How to Run the Website Locally

You can open the site directly or serve it with a lightweight local HTTP server (recommended):

### Option A: Using Python (Recommended)
1. Open a terminal inside the `StyleVault/` project folder.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and visit `http://localhost:8000/index.html`.

### Option B: Direct Browser Preview / VS Code Live Server
- Open `index.html` in any modern web browser, or right-click `index.html` in VS Code and choose **Open with Live Server**.

---

## 6. Git & GitHub Collaboration Guide (5 Group Members)

> **Environment Note:** `git` was not installed on the workstation `PATH` during local file creation, so no Git repository or fabricated commits were created automatically. Follow the steps below on a machine with Git installed so each group member records genuine commits.

### Step 1: Suggested Division of Work Among 5 Members
1. **Member 1 — Project Lead, Shared Layout & Home Page:** Initializes repository, builds `css/style.css` design system, `js/main.js`, and `index.html`.
2. **Member 2 — Collections Page & Search/Filter Logic:** Builds `collections.html` and `js/collections.js`.
3. **Member 3 — Style Gallery & Modal Viewer:** Builds `gallery.html` and `js/gallery.js`.
4. **Member 4 — Fashion Journal & Editorial Content:** Builds `journal.html` and curates styling tips and article copy.
5. **Member 5 — About & Contact Page, Form Validation & QA:** Builds `contact.html`, `js/contact.js`, and coordinates `TESTING.md` and `README.md`.

### Step 2: Create the Shared GitHub Repository & Push `main`
1. Sign in to GitHub and create a **New Repository** named `StyleVault` (do not add an extra README if pushing this folder).
2. In the local `StyleVault` directory, initialize Git and establish `main`:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initialize StyleVault project structure and base files"
   git remote add origin https://github.com/<your-username>/StyleVault.git
   git push -u origin main
   ```

### Step 3: Invite All Five Group Members as Collaborators
1. On GitHub, open the `StyleVault` repository.
2. Go to **Settings -> Collaborators -> Add people**.
3. Invite all five group members by their GitHub usernames or emails, and ensure each member accepts the invitation.

### Step 4: Branching, Committing & Pushing Individual Work
Each member clones the repository and works on a dedicated feature branch—never directly on `main`:
```bash
git clone https://github.com/<your-username>/StyleVault.git
cd StyleVault
git checkout -b feature/collections-filter   # Example branch name per member/feature
```
After making edits, stage, commit with a meaningful message, and push:
```bash
git status
git add collections.html js/collections.js
git commit -m "Add live keyword search and category filtering to collections page"
git push -u origin feature/collections-filter
```

### Step 5: Pull Requests, Code Review & Merging
1. On GitHub, open the **Pull Requests** tab and click **New pull request**.
2. Set `base: main` and `compare: feature/<your-branch>`.
3. Add a clear summary of what was implemented and tested, and assign at least one teammate as a reviewer.
4. After review approval, click **Merge pull request** into `main`, then pull the latest `main` locally:
   ```bash
   git checkout main
   git pull origin main
   ```

### Step 6: Resolving Merge Conflicts (If Encountered)
If two branches edit the same lines (for example, in `css/style.css`):
1. Update your branch with the latest `main`:
   ```bash
   git checkout feature/<your-branch>
   git fetch origin
   git merge origin/main
   ```
2. Open the conflicted file(s) and look for conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3. Keep the intended combined code, remove the conflict markers, and test the site in the browser.
4. Stage, commit, and push the resolution:
   ```bash
   git add css/style.css
   git commit -m "Resolve stylesheet merge conflict with main"
   git push
   ```

---

## 7. Final Demonstration Checklist

Use this checklist when presenting StyleVault to your instructor:

- [ ] **Run Locally:** Start `python -m http.server 8000` (or Live Server) and open `http://localhost:8000/index.html`.
- [ ] **Demonstrate All 5 Pages:** Walk through `index.html`, `collections.html`, `gallery.html`, `journal.html`, and `contact.html` using the navigation bar.
- [ ] **Explain HTML Structure:** Show semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`), image `alt` attributes, and form `<label>` associations.
- [ ] **Explain CSS Design:** Highlight `css/style.css` custom properties (color palette `#111111`, `#F5F0E6`, `#C6A15B`, `#FFFFFF`, `#333333`), `Playfair Display` + `Inter` fonts, Grid/Flexbox layouts, and mobile `@media` breakpoints.
- [ ] **Demonstrate JavaScript Features:**
  - Filter and search collections on `collections.html` (including empty state & reset).
  - Open the gallery modal, cycle with `Next Look`, and close on `gallery.html`.
  - Trigger empty/invalid validation errors and then a valid submission on `contact.html`.
  - Resize to mobile width and toggle the `.nav-toggle` menu.
- [ ] **Show GitHub Repository:** Display the live GitHub repo showing all 5 collaborators, feature branches, meaningful commit messages, and merged pull requests.
- [ ] **Explain Individual Contributions:** Have each group member walk through their own commits and explain the HTML, CSS, or JavaScript they authored.
