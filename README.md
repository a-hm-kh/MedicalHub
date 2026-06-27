# 🏥 MedicalHub — Multilingual Medical Booking Platform

A full-featured medical center website where patients can browse doctors, book appointments, and leave reviews — available in three languages with full RTL support.

---

## 📁 Project Structure

```
MedicalHub/
├── index.html   ← Page structure (HTML)
├── styles.css   ← Design and animations (CSS)
├── script.js    ← Logic, data, and interactivity (JavaScript)
└── README.md    ← Project documentation
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🌍 **Multilingual** | Arabic / English / German with instant switching |
| ↔️ **RTL/LTR Support** | Dynamic layout direction based on selected language |
| 👨‍⚕️ **20 Doctors** | 5 specializations with unique images and data |
| 📅 **Appointment Booking** | Booking form with a printable receipt |
| 💬 **Reviews** | Comment system per doctor (session-based) |
| 🎨 **Animated Design** | Hero animations + hover effects + gradients |
| 📱 **Fully Responsive** | Works on mobile, tablet, and desktop |
| 🖨️ **Receipt Printing** | `window.print()` support with dedicated print styles |

---

## 🛠️ Technologies Used

- **HTML5** — Page structure and UI elements
- **CSS3** — Animations, Keyframes, custom scrollbar
- **Tailwind CSS** (CDN) — Utility-first styling with custom color config
- **JavaScript (Vanilla)** — App logic, data handling, language switching
- **Font Awesome 6** — Medical icons
- **Google Fonts (Cairo)** — Arabic-friendly typeface
- **RandomUser API** — Dynamic doctor profile images

---

## 🚀 How to Run

No installation or server required. Simply:

1. Make sure all three files are in the **same folder**:
   ```
   index.html  |  styles.css  |  script.js
   ```
2. Open `index.html` directly in any modern browser.
3. An internet connection is needed to load Tailwind, Font Awesome, and doctor images.

---

## 🗂️ File Descriptions

### `index.html`
Contains the full page structure divided into clear sections:
- Navbar with language switcher
- Sidebar navigation
- Hero section
- Doctor cards grid
- Doctor details modal (booking + reviews)
- Booking receipt modal
- Info modals (About / Privacy)

### `styles.css`
Contains:
- Animated gradient background
- `float-slow / float-med / float-fast` for floating icon animations
- `zoom-in-up` for entrance animation
- Doctor card hover effects
- Custom scrollbar styling
- Print media query

### `script.js`
Contains:
- **`dictionary`** — All UI text in Arabic, English, and German
- **`baseProfiles`** — Core doctor data (5 doctors × 3 languages)
- **`renderDoctors()`** — Renders the doctor card grid
- **`changeLang(lang)`** — Switches language and updates all elements
- **`toggleSidebar()`** — Opens/closes the sidebar
- **`openDoctorModal() / closeDoctorModal()`** — Doctor modal management
- **`handleBooking() / closeReceipt()`** — Booking and receipt logic
- **`renderComments() / addComment()`** — Review system
- **`openInfoModal() / closeInfoModal()`** — About and privacy pages

> **⚠️ Transparency Note:** The JavaScript logic in `script.js` was partially built with the assistance of AI tools. This project is part of my learning journey, and I chose to be upfront about it rather than present everything as purely self-written.

---

## 👤 Developer

Ahmad Khalil — Freelance Web Developer  
Syrian Virtual University — Computer Information Engineering

---
