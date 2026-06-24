# BBC English Academy — Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [File Structure](#file-structure)
3. [Technologies Used](#technologies-used)
4. [How to Deploy to GitHub Pages](#how-to-deploy-to-github-pages)
5. [Website Sections — Detailed Breakdown](#website-sections--detailed-breakdown)
6. [Admin Dashboard — Full Guide](#admin-dashboard--full-guide)
7. [Google Sheets Integration — Step by Step](#google-sheets-integration--step-by-step)
8. [How to Customize](#how-to-customize)
9. [How to Add New Courses](#how-to-add-new-courses)
10. [How to Add New Teachers](#how-to-add-new-teachers)
11. [How to Add Gallery Images](#how-to-add-gallery-images)
12. [How to Add Testimonials](#how-to-add-testimonials)
13. [How to Add FAQ Questions](#how-to-add-faq-questions)
14. [How to Change Colors & Branding](#how-to-change-colors--branding)
15. [How to Change Admin Credentials](#how-to-change-admin-credentials)
16. [How to Update Contact Information](#how-to-update-contact-information)
17. [How to Update Pricing](#how-to-update-pricing)
18. [Performance & Mobile](#performance--mobile)
19. [Troubleshooting](#troubleshooting)

---

## Project Overview

BBC English Academy is a premium, front-end-only educational platform built with HTML, CSS, and Vanilla JavaScript. It features Three.js 3D animations, glassmorphism effects, a custom cursor, particle backgrounds, scroll reveal animations, an administrator dashboard, and Google Sheets integration for student registration management.

The website is designed to feel like a world-class international English academy while remaining fully compatible with GitHub Pages hosting (no server or database required).

---

## File Structure

```
BBC-Enhanced/
├── index.html        → Main website (homepage + all sections)
├── style.css         → All styling, animations, responsive design
├── script.js         → All interactivity, Three.js, particles, forms
├── admin.html        → Admin dashboard page
├── admin.css         → Admin dashboard styling
├── admin.js          → Admin dashboard logic, auth, CRUD
├── .nojekyll         → Required for GitHub Pages (prevents Jekyll processing)
└── README.md         → This documentation file
```

---

## Technologies Used

| Technology | Purpose | Source |
|---|---|---|
| HTML5 | Page structure | Built-in |
| CSS3 | Styling, animations, glassmorphism, responsive | Built-in |
| Vanilla JavaScript | Interactivity, DOM manipulation | Built-in |
| Three.js (r128) | 3D floating elements, rotating globe, hero animation | CDN: `cdnjs.cloudflare.com` |
| Google Fonts (Inter, Playfair Display) | Typography | CDN: `fonts.googleapis.com` |
| localStorage | Student data storage, admin session, credentials | Browser API |
| Google Sheets API | Persistent data storage (optional) | Google Apps Script |

No build tools, no Node.js, no frameworks. Pure front-end.

---

## How to Deploy to GitHub Pages

### Step 1: Create the Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `bbcacadmy` (or any name you prefer)
3. Set to **Public**
4. Do NOT initialize with README
5. Click **Create repository**

### Step 2: Upload Files

**Option A — Using Git in Terminal:**

```bash
cd "/home/idkrealyyea/Desktop/bbbc/New Folder/BBC-Enhanced"
git add -A
git commit -m "Initial commit - BBC English Academy Premium Edition"
git remote add origin https://github.com/idkrealyyea1/bbcacadmy.git
git branch -M main
git push -u origin main
```

**Option B — Using GitHub Web Interface:**

1. Go to your repo: `https://github.com/idkrealyyea1/bbcacadmy`
2. Click **Add file** → **Upload files**
3. Drag and drop ALL files from the `BBC-Enhanced` folder
4. Add commit message: "Initial commit"
5. Click **Commit changes**

### Step 3: Enable GitHub Pages

1. Go to your repo settings: `https://github.com/idkrealyyea1/bbcacadmy/settings/pages`
2. Under **Source**, select **Deploy from a branch**
3. Branch: `main` / Folder: `/ (root)`
4. Click **Save**
5. Wait 1-3 minutes
6. Your website will be live at: `https://idkrealyyea1.github.io/bbcacadmy/`

### Step 4: Verify

Open `https://idkrealyyea1.github.io/bbcacadmy/` in your browser.
Open the admin at `https://idkrealyyea1.github.io/bbcacadmy/admin.html`

---

## Website Sections — Detailed Breakdown

### 1. Loading Screen (`#loader`)

- Displays "BBC" logo with glowing red animation
- Shows a progress bar that fills over 2.4 seconds
- Includes a Three.js rotating torus knot animation
- Automatically fades out and reveals the website
- **File to edit:** `index.html` (lines inside `#loader` div), `style.css` (search `#loader`), `script.js` (search `LOADING SCREEN`)

### 2. Custom Cursor (`.custom-cursor`, `.cursor-follower`)

- Small red dot follows mouse precisely
- Larger circle follows with slight delay (smooth trailing effect)
- Both grow larger when hovering over interactive elements (links, buttons, cards)
- Automatically hidden on touch/mobile devices
- **File to edit:** `style.css` (search `CUSTOM CURSOR`), `script.js` (search `CUSTOM CURSOR`)

### 3. Navbar (`#navbar`)

- Fixed at top with glassmorphism backdrop blur
- Logo: "BBC" in red with glow effect + "English Academy" subtitle
- Navigation links: Home, About, Courses, Teachers, Success Stories, Pricing, Gallery, Contact, Admin
- Admin link has a special red-tinted background
- Active link gets an animated red underline
- On scroll: background becomes more opaque
- Mobile: hamburger menu with animated 3-line → X transformation
- **File to edit:** `index.html` (search `NAVBAR`), `style.css` (search `NAVBAR`)

### 4. Hero Section (`#home`)

Components:
- **Particle Canvas**: 150 interactive particles (60 on mobile) that react to mouse movement, connected by red lines
- **Three.js 3D Scene**: Floating 3D boxes (representing books/letters), a wireframe rotating globe, all with subtle float animations
- **Floating HTML Letters**: A, B, C, ✦, ❝, E, N floating gently in background
- **Glow Orbs**: Two large blurred red gradient circles that drift up and down
- **Hero Content**: Badge, title with glowing "Unlock Your Future" accent, subtitle, two CTA buttons, animated stat counters
- **Stats**: 10K+ Students, 95% Success Rate, 50+ Teachers, 20+ Courses (animates from 0 to target)
- **Scroll Indicator**: Animated mouse icon at bottom
- **Parallax**: Hero content moves up and fades out as user scrolls

**To change the hero slogan:** In `index.html`, find `hero-title` and edit the text. The `<span class="hero-accent">` part gets the red glow.

**To change hero stats:** In `index.html`, find `hero-stats` and edit the `data-target` values on `.stat-counter` elements.

### 5. About Section (`#about`)

- Two-column layout: content on left, stat cards on right
- Stat cards have glassmorphism effect and glow on hover
- Animated counters: 10,000 Students, 500 Graduates/Year, 98% Satisfaction, 15 Years
- Feature checklist with red diamond icons
- **File to edit:** `index.html` (search `ABOUT SECTION`)

### 6. Why Choose Us Section (`#why`)

- 6 cards in a 3-column grid
- Each card has a 3D tilt effect on hover (follows mouse position)
- Red gradient line appears on top edge on hover
- Emoji icons: 🎓 💡 🕐 🗣️ 🌍 🤝
- **File to edit:** `index.html` (search `WHY CHOOSE US`)

### 7. Courses Section (`#courses`)

Components:
- **Search Bar**: Real-time text search filtering courses
- **Filter Buttons**: All, General, Exam Prep, Specialist
- **Course Cards**: 9 cards with image placeholder, level badge, duration, description, price, and Enroll Now button
- **Animations**: Cards slide and fade in when filtered, 3D hover tilt, image zoom on hover
- **Level Badges**: Color-coded (Beginner=green, Intermediate=orange, Advanced=red, Business=blue, Exam=pink)
- **Enroll Button**: Clicking pre-selects the course in the contact form

**To add a new course:** See [How to Add New Courses](#how-to-add-new-courses)

### 8. Teachers Section (`#teachers`)

- 4 teacher cards with 3D tilt effect (8-degree max rotation)
- Photo area with gradient placeholders
- Hover reveals a dark overlay with "Contact" button
- Professional info: name, role, experience, specialization
- Skill tags with red-tinted badges
- **File to edit:** `index.html` (search `TEACHERS SECTION`)

### 9. Testimonials Section (`#testimonials`)

- Glassmorphism card design
- Auto-sliding carousel (5-second intervals)
- 5-star ratings
- Student avatars with gradient placeholders
- Navigation: prev/next arrows + dot indicators
- Touch/swipe support on mobile
- **File to edit:** `index.html` (search `TESTIMONIALS`)

### 10. Pricing Section (`#pricing`)

- 3 pricing tiers: Basic ($49/mo), Professional ($99/mo), Premium ($179/mo)
- "Professional" card is featured with red border, "Most Popular" badge, and pulsing glow
- All cards have 3D tilt hover effect
- Checkmark/cross feature lists
- **File to edit:** `index.html` (search `PRICING`)

### 11. Gallery Section (`#gallery`)

- 6-item masonry-style grid (some items span 2 rows)
- Gradient placeholders with red highlights
- Hover: scale effect + overlay with label
- Click to open lightbox with navigation (prev/next, keyboard arrows, Escape to close)
- **File to edit:** `index.html` (search `GALLERY SECTION`)

### 12. FAQ Section (`#faq`)

- Accordion-style expandable questions
- Red `+` icon rotates to `×` when open
- Only one open at a time
- **File to edit:** `index.html` (search `FAQ SECTION`)

### 13. Contact Section (`#contact`)

Components:
- Contact info cards (address, phone, email, office hours)
- **WhatsApp Button**: Green button linking to `wa.me/442079460000`
- Social media icons: Facebook, Instagram, X/Twitter, YouTube, LinkedIn
- **Registration Form**: Name, Email, Phone, Course dropdown, Message
- Form data is saved to:
  1. `localStorage` (always)
  2. Google Sheets (if script URL is configured in admin settings)
- Success message with slide-up animation
- **File to edit:** `index.html` (search `CONTACT SECTION`)

### 14. Footer

- 4-column grid: Brand + socials, Quick Links, Programmes, Contact info
- Social media links with hover effects
- Bottom bar: copyright + policy links
- **File to edit:** `index.html` (search `FOOTER`)

### 15. Back to Top Button

- Fixed bottom-right red circle button
- Appears after scrolling 400px
- Smooth scrolls to top on click

### 16. Mouse Glow Effect

- Large subtle red radial gradient follows mouse cursor
- Creates ambient lighting effect on the page

---

## Admin Dashboard — Full Guide

### Accessing the Dashboard

1. Open `admin.html` (or click "Admin" in the navbar)
2. Login with default credentials:
   - **Username:** `admin`
   - **Password:** `bbc2025`

**IMPORTANT:** Change these credentials immediately after first login (see below).

### Dashboard Pages

#### Overview Page

- **Total Students**: Count of all registered students
- **New Registrations**: Count of registrations from the past 7 days
- **Total Courses**: Static number (20)
- **Success Rate**: Static number (95%)
- **Recent Activity**: List of last 8 registrations with name, course, and date

#### Students Page

- **Search**: Real-time filtering by name, email, or course
- **Sort**: Click column headers (Name, Email, Course, Date) to sort ascending/descending
- **Delete**: Remove individual student records
- **Export CSV**: Downloads all student data as a CSV file compatible with Excel/Google Sheets

#### Courses Page

- Shows registration count per course
- Visual bar chart showing relative enrollment

#### Settings Page

- **Google Script URL**: Set the Google Apps Script Web App URL for Google Sheets integration
- **Admin Username**: Change the admin username
- **New Password**: Change the admin password (leave blank to keep current)
- **Google Sheets Integration Guide**: Complete step-by-step instructions with code

### How Admin Authentication Works

- Credentials are stored in `localStorage` under the key `bbc_admin_creds`
- Session is stored in `sessionStorage` under the key `bbc_admin_session`
- Closing the browser tab logs you out
- To stay logged in, keep the tab open
- This is client-side protection only — it prevents casual access but is NOT cryptographically secure

### How Student Data is Stored

- By default (without Google Sheets): All form submissions are stored in `localStorage` under the key `bbc_registrations`
- localStorage is browser-specific — data submitted on one device/browser will NOT appear on another
- With Google Sheets: Data is sent to BOTH localStorage AND Google Sheets, allowing multi-device access
- To view localStorage data: Open browser DevTools > Application > Local Storage > your domain

---

## Google Sheets Integration — Step by Step

This allows student registration data to be stored permanently in a Google Sheet, accessible from any device.

### Step 1: Create a Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it "BBC English Academy - Registrations"
4. In row 1, add these headers:
   - A1: `Name`
   - B1: `Email`
   - C1: `Phone`
   - D1: `Course`
   - E1: `Message`
   - F1: `Timestamp`

### Step 2: Create the Google Apps Script

1. In your Google Sheet, go to **Extensions** > **Apps Script**
2. Delete any default code
3. Paste this code:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.name,
    data.email,
    data.phone,
    data.course,
    data.message,
    data.timestamp
  ]);
  return ContentService.createTextOutput(
    JSON.stringify({status: 'success'})
  ).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  var headers = data.shift();
  var result = data.map(function(row) {
    var obj = {};
    headers.forEach(function(h, i) { obj[h] = row[i]; });
    return obj;
  });
  return ContentService.createTextOutput(
    JSON.stringify(result)
  ).setMimeType(ContentService.MimeType.JSON);
}
```

### Step 3: Deploy as Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon next to "Select type" → Choose **Web app**
3. Settings:
   - **Description:** "BBC Registration Handler"
   - **Execute as:** Me (your Google account)
   - **Who has access:** Anyone
4. Click **Deploy**
5. Authorize the script when prompted (click Advanced > Go to script)
6. **Copy the Web App URL** — this is what you'll paste into the admin settings

### Step 4: Connect to Your Website

1. Open your admin dashboard: `https://idkrealyyea1.github.io/bbcacadmy/admin.html`
2. Login
3. Go to **Settings** page
4. Paste the Web App URL in the "Google Sheets Script URL" field
5. Click **Save Settings**

### Step 5: Test

1. Go to the main website
2. Fill out the contact/registration form
3. Check your Google Sheet — a new row should appear within seconds
4. Check the admin dashboard Students page — the new registration should appear

### Important Notes

- The Google Sheets integration uses `mode: 'no-cors'` which means the browser cannot read the response, but the data IS sent successfully
- Data is always saved to localStorage as a backup, even with Google Sheets connected
- If Google Sheets is unavailable, the form still works (data saved locally)
- You must keep the Apps Script deployment active (don't delete it)
- If you update the script code, you must create a NEW deployment (the old URL becomes invalid)

---

## How to Customize

### How to Add New Courses

In `index.html`, find the `courses-grid` div and add a new card:

```html
<div class="course-card reveal" data-category="general" data-name="your course name">
  <div class="course-img">
    <div class="course-img-placeholder ci-X"></div>
    <span class="course-level level-beginner">Beginner</span>
  </div>
  <div class="course-body">
    <span class="course-duration">⏱ 3 Months</span>
    <h4>Your Course Name</h4>
    <p>Course description goes here.</p>
    <div class="course-price">$49/month</div>
    <a href="#contact" class="btn btn-primary btn-full enroll-btn" data-course="Your Course Name">Enroll Now</a>
  </div>
</div>
```

**To customize:**
- `data-category`: must be `general`, `exam`, or `specialist` (matches filter buttons)
- `data-name`: lowercase name for search functionality
- `ci-X`: choose a number 1-10 for the gradient placeholder, or create a new one in CSS
- `level-beginner`: change to `level-intermediate`, `level-advanced`, `level-business`, or `level-exam`
- `data-course`: must match exactly what you want in the contact form dropdown

**Also add the course to the contact form dropdown:**

In `index.html`, find the `<select id="cf-course">` and add:

```html
<option>Your Course Name</option>
```

### How to Add New Teachers

In `index.html`, find the `teachers-grid` div and add:

```html
<div class="teacher-card reveal tilt-card-3d">
  <div class="teacher-photo tp-X">
    <div class="teacher-overlay">
      <a href="#contact" class="btn btn-primary btn-small" data-teacher="Teacher Name">Contact</a>
    </div>
  </div>
  <div class="teacher-info">
    <h4>Teacher Name</h4>
    <span class="teacher-role">Role Title</span>
    <p>Experience details and certifications</p>
    <div class="teacher-tags"><span>Tag1</span><span>Tag2</span><span>Tag3</span></div>
  </div>
</div>
```

**To add a teacher photo placeholder gradient:** In `style.css`, add a new `.tp-X` class:

```css
.tp-5 { background: linear-gradient(160deg,#0a0a1a,#1a1a2a,#0a0a10); }
.tp-5::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at 50% 30%, rgba(214,0,0,0.1) 0%, transparent 60%);
  z-index: 1;
}
```

For real photos, replace the gradient with:

```css
.tp-5 { background: url('path/to/photo.jpg'); background-size: cover; background-position: center top; }
```

### How to Add Gallery Images

In `index.html`, find the `gallery-grid` div and add:

```html
<div class="gallery-item gi-X" data-index="6"><div class="gallery-overlay"><span>Image Label</span></div></div>
```

Then in `style.css`, add a gradient placeholder:

```css
.gi-7 { background: linear-gradient(160deg,#1a0a00,#401500,#200800); }
```

For real images, replace with:

```css
.gi-7 { background: url('images/gallery-7.jpg'); background-size: cover; background-position: center; }
```

**Important:** Also update the `labels` and `gradients` arrays in `script.js` inside the Gallery Lightbox section.

In `script.js`, find the lightbox section and update:

```javascript
var labels = ['Modern Classrooms','Speaking Labs','Student Workshops','Graduation Ceremony','Group Activities','Library & Study Hub','Your New Label'];
var gradients = [
  'linear-gradient(160deg,#3d0000,#800000,#500000)',
  // ... existing gradients ...
  'linear-gradient(160deg,#1a0a00,#401500,#200800)'  // your new gradient
];
```

### How to Add Testimonials

In `index.html`, find the `testimonial-track` div and add:

```html
<div class="testimonial-card glass-effect">
  <div class="testi-stars">★★★★★</div>
  <p class="testi-text">"Your testimonial text here."</p>
  <div class="testi-author">
    <div class="testi-avatar ta-X"></div>
    <div><strong>Student Name</strong><span>Achievement or Course</span></div>
  </div>
</div>
```

Add a new avatar gradient in `style.css`:

```css
.ta-6 { background: linear-gradient(135deg,#002200,#004400); }
```

### How to Add FAQ Questions

In `index.html`, find the `faq-list` div and add:

```html
<div class="faq-item">
  <button class="faq-question">Your question here? <span class="faq-icon">+</span></button>
  <div class="faq-answer"><p>Your answer here.</p></div>
</div>
```

---

## How to Change Colors & Branding

All colors are defined as CSS variables at the top of `style.css` and `admin.css`:

```css
:root {
  --bg:        #0A0A0A;      /* Main background */
  --bg-2:      #111111;      /* Alternating section background */
  --bg-3:      #181818;      /* Tertiary background */
  --bg-card:   #141414;      /* Card backgrounds */
  --red:       #D60000;      /* Primary brand color */
  --red-bright:#FF2D2D;      /* Lighter red for gradients */
  --red-glow:  rgba(214,0,0,0.25); /* Red glow for shadows */
  --white:     #FFFFFF;      /* Text color */
  --gray:      #CCCCCC;      /* Secondary text */
  --gray-dim:  #888888;      /* Tertiary text */
  --border:    rgba(255,255,255,0.07); /* Card borders */
}
```

**To change the primary color from red to blue, for example:**

```css
--red:       #0044CC;
--red-bright:#2266FF;
--red-glow:  rgba(0,68,204,0.25);
```

You also need to update the hardcoded rgba values throughout the CSS. Search for `214,0,0` and replace with your new RGB values.

**Particle colors** are in `script.js` — search for `#D60000` and `214,0,0`.

**Three.js colors** are in `script.js` — search for `0xD60000` and `0xFF2D2D`.

**To change fonts:** Update the Google Fonts link in `index.html` and change these variables:

```css
--font-sans: 'Inter', system-ui, sans-serif;
--font-serif:'Playfair Display', Georgia, serif;
```

---

## How to Change Admin Credentials

### Method 1: Through the Dashboard (Recommended)

1. Login to the admin dashboard
2. Go to **Settings**
3. Update the username and/or password
4. Click **Save Settings**

### Method 2: In the Code

In `admin.js`, find these lines:

```javascript
var DEFAULT_USER = 'admin';
var DEFAULT_PASS = 'bbc2025';
```

Change to your preferred credentials. This only affects the default — if credentials are already saved in localStorage, those take priority. To reset: clear localStorage, or change through the dashboard.

---

## How to Update Contact Information

In `index.html`, search for and edit:

| Information | Search term in HTML |
|---|---|
| Address | `12 Academy Square, London` |
| Phone number | `+44 (0) 20 7946 0000` |
| Email | `admissions@bbcenglishacademy.com` |
| Office hours | `Mon–Fri: 8am–8pm` |
| WhatsApp link | `https://wa.me/442079460000` |
| Social media links | `social-link` href values |

The WhatsApp link uses the format: `https://wa.me/COUNTRYCODE+NUMBER` with no spaces or dashes.

---

## How to Update Pricing

In `index.html`, find the `pricing-grid` section. For each price card:

1. Edit the plan name in `<h4>Basic</h4>`
2. Edit the price: `<span class="currency">$</span>49<span class="period">/mo</span>`
3. Edit features in the `<ul class="price-features">` list
4. Use `<li class="disabled">✗ Feature name</li>` for unavailable features

---

## Performance & Mobile

### Performance Optimizations

- Three.js is disabled on mobile (detected via `window.innerWidth < 768`)
- Particle count is reduced on mobile (60 vs 150)
- Custom cursor is hidden on touch devices
- CSS animations use `transform` and `opacity` only (GPU-accelerated)
- Three.js pixel ratio is capped at 2
- Smooth scroll uses `scroll-behavior: smooth` with JS fallback
- Intersection Observer for lazy reveal animations (only animates visible elements)

### Mobile Breakpoints

| Breakpoint | Changes |
|---|---|
| `≤1024px` | 2-column grids, condensed padding |
| `≤768px` | Single column layouts, hamburger menu, no 3D scene, simplified animations |
| `≤480px` | Stacked hero buttons, single column everything |

### To Disable Specific Animations

- **Custom cursor:** Add `display: none` to `.custom-cursor, .cursor-follower` in CSS
- **Three.js:** Remove the `<script src="...three.min.js">` tag from HTML + delete the Three.js section in script.js
- **Particles:** Remove or comment out the Particle Canvas section in script.js
- **Mouse glow:** Remove the Mouse Glow section in script.js
- **3D tilt:** Remove `tilt-card` classes from HTML elements

---

## Troubleshooting

### Website doesn't load on GitHub Pages

1. Check that `.nojekyll` file exists in the root
2. Check GitHub Pages is enabled: Settings > Pages > Source must be `main`
3. Wait 1-3 minutes after pushing changes
4. Try hard refresh (Ctrl+Shift+R)

### Three.js scene doesn't appear

1. Check browser console for errors (F12 > Console)
2. Three.js requires WebGL — it won't work in very old browsers
3. On mobile, the 3D scene is intentionally disabled
4. CDN might be blocked in some regions — download three.min.js locally

### Contact form doesn't submit

1. Check that `name` and `email` fields are filled (required)
2. Open browser console for JavaScript errors
3. Data is always saved to localStorage — check DevTools > Application > Local Storage

### Google Sheets not receiving data

1. Verify the script URL is correct in admin Settings
2. Make sure the Apps Script is deployed as "Anyone" access
3. Test the URL directly in a browser — it should return JSON data
4. If you updated the script, you need a NEW deployment URL
5. Check that your Google Sheet has the correct column headers

### Admin dashboard shows no students

1. Students are stored in localStorage — it's browser-specific
2. Try submitting a new registration from the main site first
3. Clear localStorage and resubmit

### Admin login doesn't work

1. Default credentials: `admin` / `bbc2025`
2. If you changed them and forgot: open DevTools > Application > Local Storage > delete `bbc_admin_creds`
3. This resets to default credentials

### Animations are laggy

1. Reduce particle count in script.js: change `150` to `80`
2. Disable Three.js by removing the CDN script tag
3. Add `will-change: transform` to animated elements in CSS
4. Test in Chrome/Edge (best animation performance)

### Custom cursor not working

1. Custom cursor only shows on non-touch devices (desktops with a mouse)
2. It's hidden by CSS media query `@media (pointer: coarse)`
3. If your device has both touch and mouse, the cursor may be hidden

---

## Quick Reference — File Locations

| What you want to change | File | Search for |
|---|---|---|
| Hero slogan | `index.html` | `hero-title` |
| Hero stats | `index.html` | `stat-counter` |
| About text | `index.html` | `about-content` |
| Why Us cards | `index.html` | `why-grid` |
| Course list | `index.html` | `courses-grid` |
| Course dropdown | `index.html` | `cf-course` |
| Teacher list | `index.html` | `teachers-grid` |
| Testimonials | `index.html` | `testimonial-track` |
| Pricing | `index.html` | `pricing-grid` |
| Gallery | `index.html` | `gallery-grid` |
| FAQ | `index.html` | `faq-list` |
| Contact info | `index.html` | `contact-info` |
| WhatsApp link | `index.html` | `wa.me` |
| Social links | `index.html` | `social-link` |
| Footer | `index.html` | `footer-grid` |
| Colors | `style.css` + `admin.css` | `:root` |
| Fonts | `style.css` | `--font-sans`, `--font-serif` |
| Particle count | `script.js` | `COUNT =` |
| 3D elements | `script.js` | `THREE.JS` |
| Admin credentials | `admin.js` | `DEFAULT_USER`, `DEFAULT_PASS` |
| Google Sheets URL | Admin dashboard Settings | or `localStorage` key `bbc_google_script_url` |

---

## Default Credentials

| Service | Username | Password |
|---|---|---|
| Admin Dashboard | `admin` | `bbc2025` |

**Change these immediately after first deployment.**

---

Built with passion for BBC English Academy.
