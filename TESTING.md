# StyleVault — Testing Checklist & Verification Log

**Course:** Internet and Web Programming I (Group Mini Project)  
**Test Environment:** Local Python HTTP server (`http://127.0.0.1:8091`) inspected in a live Chromium-based browser across Desktop (`1280x800`) and Mobile (`375x812`) viewports.

> Every result recorded below reflects checks actually executed after the final HTML, CSS, JavaScript, and image edits.

---

## 1. Page Loading, Assets & Links

| # | Test Performed | Expected Result | Actual Result | Correction Made |
|---|---|---|---|---|
| 1 | Open `index.html`, `collections.html`, `gallery.html`, `journal.html`, and `contact.html` via local HTTP server | Every HTML page loads cleanly with HTTP `200` and renders full layout | **Passed.** All 5 pages returned HTTP `200` and rendered properly. | None required. |
| 2 | Verify external CSS (`css/style.css`) and Google Fonts (`Playfair Display`, `Inter`) on all pages | External stylesheet loads with HTTP `200` and applies luxury palette and typography across all pages | **Passed.** `css/style.css` returned HTTP `200` and consistent styling applied on every page. | None required. |
| 3 | Verify external JavaScript files (`js/main.js`, `js/collections.js`, `js/gallery.js`, `js/contact.js`) load cleanly | All linked JS scripts return HTTP `200` with no syntax or runtime errors | **Passed.** All 4 scripts loaded HTTP `200` on their respective pages. | None required. |
| 4 | Click every primary navigation link (`Home`, `Collections`, `Style Gallery`, `Fashion Journal`, `About & Contact`) | All 5 pages connect cleanly with zero broken links or 404 responses | **Passed.** All navigation links routed to valid pages with zero 404s. | None required. |
| 5 | Inspect all images across all 5 pages (`hero-editorial.jpg`, `collection-casual.jpg`, `collection-formal.jpg`, `collection-streetwear.jpg`, `collection-traditional.jpg`, `gallery-monochrome.jpg`, `gallery-silk.jpg`, `journal-capsule.jpg`, `journal-atelier.jpg`) | All images load (`HTTP 200`, visible positive bounding box) and include descriptive `alt` attributes | **Passed.** All images loaded (`HTTP 200`, visible positive dimensions) and all `<img>` tags had non-empty descriptive `alt` attributes. | None required. |

---

## 2. JavaScript Interactivity Tests

| # | Test Performed | Expected Result | Actual Result | Correction Made |
|---|---|---|---|---|
| 6 | **Collection Category Filtering (`collections.html`)**: Click `Formal` filter button, then click `All` | Clicking `Formal` displays only the 2 Formal cards and updates `#results-count`; clicking `All` restores all 8 cards | **Passed.** `Formal` showed 2 cards (`Noir Evening Tailoring`, `Champagne Silk Soiree`; `"Showing 2 of 8 collections (Formal)"`); `All` restored 8 cards. | None required. |
| 7 | **Collection Live Search & Empty State (`collections.html`)**: Type `"silk"` into `#collection-search`; then type `"nonexistentxyz"`; then click `#reset-filters` | `"silk"` filters matching cards; `"nonexistentxyz"` displays `#empty-state`; clicking `#reset-filters` clears query and restores all 8 cards | **Passed.** `"silk"` displayed 4 matching cards; `"nonexistentxyz"` displayed 0 cards and revealed `#empty-state`; `#reset-filters` cleared input and restored all 8 cards. | None required. |
| 8 | **Gallery Filtering & Lightbox Modal (`gallery.html`)**: Click `Formal` filter, restore `All Looks`, click first look card, click `Next Look`, then click close (`×`) | Filtering updates visible `<figure>` items; clicking a look opens `#gallery-modal` with image, title, description, and styling note; `Next Look` advances to look #2; close button hides modal | **Passed.** `Formal` showed 2 looks and `All Looks` restored 6; clicking look #1 opened `#gallery-modal` (`"Ivory Ribbed Knit & Linen"`), `Next Look` switched to `"Double-Breasted Satin Tuxedo"`, and `#modal-close` hid the modal. | None required. |
| 9 | **Contact Form — Empty Submit (`contact.html`)**: Submit `#contact-form` with all fields blank | Submission prevented; `#form-status` shows an error banner and inline validation errors appear under required fields | **Passed.** `#form-status` showed `"Please correct the highlighted fields below before submitting your inquiry."` and inline errors appeared. | None required. |
| 10 | **Contact Form — Invalid Email (`contact.html`)**: Enter `"bad-email"` with valid Name, Topic, and Message and submit | Submission prevented; `#email-address-error` displays email format guidance | **Passed.** `#email-address-error` displayed `"Please enter a valid email address (for example, name@example.com)."`. | None required. |
| 11 | **Contact Form — Valid Submit (`contact.html`)**: Enter `"Alex Rivera"`, `"alex@example.com"`, `"Personal Styling Advice"`, and valid message, then submit | `#form-status` shows a personalized success banner, inline errors clear, and form resets | **Passed.** `#form-status` displayed `"Thank you, Alex Rivera. Your inquiry about \"Personal Styling Advice\" passed validation and has been submitted successfully."` and all fields reset. | None required. |
| 12 | **Mobile Navigation Toggle (`index.html` at `375x812`)**: Click `.nav-toggle` to open, then click `.nav-toggle` to close | Menu opens with `aria-expanded="true"` and visible links; second click closes menu with `aria-expanded="false"` | **Passed.** First click set `aria-expanded="true"` and revealed all 5 links; second click set `aria-expanded="false"` and hid the menu. | None required. |

---

## 3. Responsiveness, Layout & Console Checks

| # | Test Performed | Expected Result | Actual Result | Correction Made |
|---|---|---|---|---|
| 13 | **Desktop Layout & Overflow (`1280x800`)** across all 5 pages | Clean grid alignment with zero horizontal overflow (`scrollWidth <= clientWidth`) | **Passed.** Document `html`/`body` width measured `1265px` (within `1280px` viewport minus scrollbar) with 0 overflowing elements on all 5 pages. | None required. |
| 14 | **Mobile Layout & Overflow (`375x812`)** across all 5 pages | Stacked responsive single-column layout with zero horizontal overflow | **Passed.** Document `html`/`body` width measured `360px` (within `375px` viewport minus scrollbar) with 0 overflowing elements on all 5 pages. | None required. |
| 15 | **Browser Developer Tools Console & Network Audit** across all 5 pages | Zero JavaScript console errors and zero failed local asset requests | **Passed.** 0 console errors and 0 404/network errors observed across all 5 pages. | None required. |
