# Inspiring Corner — Website

A clean, modern, mobile-responsive React website for Inspiring Corner, built with React + Tailwind CSS.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed ([download](https://nodejs.org))

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `build/` folder — ready to deploy on Netlify, Vercel, or any static host.

---

## 📁 Folder Structure

```
src/
├── data/
│   └── content.js          ← ✏️  ALL website text, links & config lives here
├── assets/
│   ├── images/             ← Drop your images here
│   └── videos/             ← Drop your videos here
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── PageLayout.jsx
│   ├── sections/           ← Reusable page sections
│   │   ├── HeroSection.jsx
│   │   ├── AboutIntroSection.jsx
│   │   ├── ProgramsSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   └── CTABanner.jsx
│   └── ui/                 ← Small reusable components
│       ├── Button.jsx
│       ├── SectionHeader.jsx
│       ├── PageHero.jsx
│       └── WhatsAppButton.jsx
└── pages/                  ← One file per page/route
    ├── HomePage.jsx
    ├── AboutPage.jsx
    ├── ProgramsPage.jsx
    ├── MediaPage.jsx
    ├── TeamPage.jsx
    ├── BlogPage.jsx
    ├── JoinPage.jsx
    ├── DonatePage.jsx
    ├── ContactPage.jsx
    └── PrivacyPage.jsx
```

---

## ✏️ How to Customize Content

**All content (text, images, links) is in one file:**

```
src/data/content.js
```

### Changing Text
Open `content.js` and edit the relevant section. For example:
```js
export const siteConfig = {
  name: "Inspiring Corner",       // ← Change site name
  email: "hello@yourorg.org",     // ← Change email
  whatsapp: "91XXXXXXXXXX",       // ← Change WhatsApp number
  ...
};
```

### Replacing Images
1. Place your images in `src/assets/images/`
2. Import and use them in `content.js`:
```js
import myPhoto from '../assets/images/my-photo.jpg';

export const heroContent = {
  backgroundImage: myPhoto,   // ← replace the Unsplash URL
  ...
};
```

Or simply replace Unsplash URLs with your own hosted image URLs.

### Replacing Videos
In `content.js`, update the YouTube video ID:
```js
export const featuredVideo = {
  youtubeId: "YOUR_YOUTUBE_VIDEO_ID",  // ← just the ID, not full URL
  ...
};
```

### Adding New Team Members
```js
export const team = {
  core: [
    {
      name: "Your Name",
      role: "Your Role",
      bio: "Short bio...",
      image: "https://...",           // photo URL or import
      social: { instagram: "#", linkedin: "#" },
    },
    // ...
  ],
};
```

### Adding New Blog Posts
```js
export const blogPosts = [
  {
    id: 4,
    title: "Your Post Title",
    excerpt: "Short summary...",
    date: "June 1, 2025",
    author: "Author Name",
    image: "https://...",
    category: "Category",
  },
];
```

---

## 🎨 Changing Colors / Theme

Edit `tailwind.config.js` to change brand colors:
```js
colors: {
  yellow: {
    500: '#FFCC00',   // ← Primary brand yellow
    600: '#F5B800',   // ← Hover states
  },
  charcoal: '#1a1a1a',  // ← Dark text/backgrounds
}
```

---

## 📝 Connect Forms

The Join and Contact forms are ready-built but need a backend. Easy options:

**Option A — Formspree (free, no backend needed):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your form ID
3. In `JoinPage.jsx` and `ContactPage.jsx`, replace the `handleSubmit` function:
```js
const handleSubmit = async (e) => {
  e.preventDefault();
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  setSubmitted(true);
};
```

**Option B — EmailJS (sends directly to your email):**
Visit [emailjs.com](https://emailjs.com) for setup guide.

---

## 🗺️ Add Google Maps

In `ContactPage.jsx`, find the map placeholder section and replace it with:
```jsx
<iframe
  src="https://maps.google.com/maps?q=YOUR+LOCATION&output=embed"
  width="100%"
  height="200"
  style={{ border: 0 }}
  loading="lazy"
  className="rounded-2xl"
/>
```

---

## 🌐 Deploying

### Netlify (recommended — free)
1. Run `npm run build`
2. Drag the `build/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Vercel
```bash
npm install -g vercel
vercel
```

---

## 📦 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| React Router | 6 | Page routing |
| Tailwind CSS | 3 | Styling |
| Lucide React | latest | Icons |

---

Made with 💛 for Inspiring Corner
