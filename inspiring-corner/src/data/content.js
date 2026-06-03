// ============================================================
// INSPIRING CORNER — CONTENT DATA
// Replace text, links, and image/video paths here easily.
// All images should be placed in /src/assets/images/
// All videos should be placed in /src/assets/videos/
// ============================================================

export const siteConfig = {
  name: "Inspiring Corner",
  tagline: "Ignite. Learn. Grow.",
  description:
    "A community-driven initiative nurturing curiosity, creativity, and connection through meaningful programs and shared experiences.",
  email: "hello@inspiringcorner.org",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  location: "Kashmir, India",
  socialLinks: {
    instagram: "https://instagram.com/inspiringcorner",
    facebook: "https://facebook.com/inspiringcorner",
    youtube: "https://youtube.com/inspiringcorner",
    twitter: "https://twitter.com/inspiringcorner",
  },
};

// ─── HERO ────────────────────────────────────────────────────
export const heroContent = {
  headline: "Where Curiosity Meets Community",
  subheadline:
    "Inspiring Corner is a space where young minds gather to read, learn, explore, and grow together — through sessions, workshops, trips, and more.",
  ctaPrimary: { label: "Join a Session", href: "/join" },
  ctaSecondary: { label: "Explore Programs", href: "/programs" },
  // Replace with your actual hero image path
  backgroundImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80",
};

// ─── STATS ───────────────────────────────────────────────────
export const stats = [
  { value: "500+", label: "Members" },
  { value: "120+", label: "Sessions Held" },
  { value: "30+", label: "Workshops" },
  { value: "15+", label: "Trips & Events" },
];

// ─── ABOUT ───────────────────────────────────────────────────
export const aboutContent = {
  story:
    "Inspiring Corner was born from a simple belief: every young person deserves a safe space to explore ideas, ask questions, and be inspired. What started as a small reading circle has grown into a vibrant community of learners and changemakers.",
  vision:
    "To build a generation of curious, empathetic, and empowered individuals who lead with purpose.",
  mission:
    "To create accessible, engaging, and impactful learning experiences that spark curiosity and foster community bonds.",
  values: [
    { icon: "🌟", title: "Curiosity", desc: "We celebrate questions over answers." },
    { icon: "🤝", title: "Community", desc: "We grow stronger together." },
    { icon: "📚", title: "Learning", desc: "Education is a lifelong journey." },
    { icon: "💛", title: "Empathy", desc: "We lead with kindness and understanding." },
    { icon: "🌱", title: "Growth", desc: "Every step forward matters." },
    { icon: "🎯", title: "Purpose", desc: "We act with intention and impact." },
  ],
  // Replace with actual image
  image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
};

// ─── PROGRAMS ────────────────────────────────────────────────
export const programs = [
  {
    id: "offline-sessions",
    title: "Offline Sessions",
    icon: "🏫",
    description:
      "Regular in-person gatherings where members engage in discussions, activities, and collaborative learning.",
    // Replace image path
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
    frequency: "Weekly",
  },
  {
    id: "reading-sessions",
    title: "Reading Sessions",
    icon: "📖",
    description:
      "Curated book clubs and reading circles that open new worlds and spark meaningful conversations.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
    frequency: "Bi-weekly",
  },
  {
    id: "workshops",
    title: "Workshops",
    icon: "🛠️",
    description:
      "Skill-building workshops on writing, public speaking, design thinking, and more — led by passionate facilitators.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    frequency: "Monthly",
  },
  {
    id: "trips",
    title: "Trips & Excursions",
    icon: "🗺️",
    description:
      "Learning journeys to cultural, historical, and natural sites that broaden perspective and deepen bonds.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80",
    frequency: "Quarterly",
  },
  {
    id: "special-series",
    title: "Special Series",
    icon: "✨",
    description:
      "Themed program series diving deep into topics like entrepreneurship, mental health, environment, and arts.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    frequency: "Seasonal",
  },
  {
    id: "events-archive",
    title: "Events Archive",
    icon: "📁",
    description:
      "Explore our library of past events, photos, write-ups, and memories from Inspiring Corner's journey.",
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&q=80",
    frequency: "Archive",
  },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────
export const testimonials = [
  {
    name: "Aisha Bhat",
    role: "Member since 2022",
    quote:
      "Inspiring Corner changed the way I see the world. The reading sessions opened my mind and the community gave me a second family.",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Faisal Mir",
    role: "Workshop Participant",
    quote:
      "The workshops here are unlike anything I've attended. Practical, engaging, and led by people who genuinely care about your growth.",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Zara Khan",
    role: "Volunteer Coordinator",
    quote:
      "Volunteering with Inspiring Corner has been the most fulfilling experience of my life. The team's passion is truly contagious.",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
  {
    name: "Omar Sheikh",
    role: "Trip Participant",
    quote:
      "The trip to Sonamarg was magical — not just because of the landscape, but because of the friendships and reflections it inspired.",
    avatar: "https://i.pravatar.cc/100?img=18",
  },
];

// ─── TEAM ─────────────────────────────────────────────────────
export const team = {
  core: [
    {
      name: "Bilal Hussain",
      role: "Founder & Director",
      bio: "Passionate educator and community builder with a vision to inspire youth through meaningful experiences.",
      image: "https://i.pravatar.cc/200?img=51",
      social: { instagram: "#", linkedin: "#" },
    },
    {
      name: "Sana Qureshi",
      role: "Program Lead",
      bio: "Designs and delivers transformative programs that blend learning with joy and creativity.",
      image: "https://i.pravatar.cc/200?img=45",
      social: { instagram: "#", linkedin: "#" },
    },
    {
      name: "Imran Wani",
      role: "Community Manager",
      bio: "The heartbeat of our community — connecting members, organizing events, and keeping the energy alive.",
      image: "https://i.pravatar.cc/200?img=59",
      social: { instagram: "#", linkedin: "#" },
    },
    {
      name: "Nida Farooq",
      role: "Content & Media",
      bio: "Captures and shares the magic of Inspiring Corner through stories, visuals, and creative content.",
      image: "https://i.pravatar.cc/200?img=44",
      social: { instagram: "#", linkedin: "#" },
    },
  ],
  contributors: [
    { name: "Adnan Malik", role: "Workshop Facilitator", image: "https://i.pravatar.cc/100?img=33" },
    { name: "Rukhsar Ahmed", role: "Reading Circle Lead", image: "https://i.pravatar.cc/100?img=41" },
    { name: "Tariq Lone", role: "Trip Coordinator", image: "https://i.pravatar.cc/100?img=22" },
    { name: "Hina Bashir", role: "Design Volunteer", image: "https://i.pravatar.cc/100?img=36" },
    { name: "Waseem Raja", role: "Photography", image: "https://i.pravatar.cc/100?img=15" },
    { name: "Amna Dar", role: "Social Media", image: "https://i.pravatar.cc/100?img=48" },
  ],
};

// ─── GALLERY ─────────────────────────────────────────────────
// Replace these with your actual photos
export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80", alt: "Community gathering", category: "Events" },
  { src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80", alt: "Reading session", category: "Reading" },
  { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80", alt: "Workshop in progress", category: "Workshops" },
  { src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80", alt: "Group trip", category: "Trips" },
  { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80", alt: "Team session", category: "Sessions" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", alt: "Special event", category: "Events" },
  { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80", alt: "Learning together", category: "Sessions" },
  { src: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&q=80", alt: "Community moment", category: "Events" },
  { src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80", alt: "Workshop activity", category: "Workshops" },
];

// ─── BLOG POSTS ──────────────────────────────────────────────
export const blogPosts = [
  {
    id: 1,
    title: "How Reading Circles Are Changing Lives in Kashmir",
    excerpt: "Our bi-weekly reading sessions have become more than just book clubs — they're safe spaces for reflection, dialogue, and growth.",
    date: "May 20, 2025",
    author: "Sana Qureshi",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
    category: "Reading",
  },
  {
    id: 2,
    title: "Lessons from Our Sonamarg Trip",
    excerpt: "Nature has a way of teaching what textbooks can't. Here's what our group discovered on our journey to Sonamarg.",
    date: "April 10, 2025",
    author: "Imran Wani",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80",
    category: "Trips",
  },
  {
    id: 3,
    title: "5 Skills Every Young Person Should Develop",
    excerpt: "From public speaking to empathy, our workshop series has helped hundreds of young people build foundational life skills.",
    date: "March 5, 2025",
    author: "Bilal Hussain",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    category: "Workshops",
  },
];

// ─── VIDEO (demo) ─────────────────────────────────────────────
// Replace with your actual video embed URLs (YouTube, Vimeo, etc.)
export const featuredVideo = {
  title: "A Day at Inspiring Corner",
  youtubeId: "dQw4w9WgXcQ", // Replace with actual YouTube video ID
  thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
};

// ─── JOIN PAGE ────────────────────────────────────────────────
export const joinContent = {
  membershipGuidelines: [
    "Be respectful and kind to all members.",
    "Attend sessions regularly and participate actively.",
    "Contribute positively to the community.",
    "Uphold the values of Inspiring Corner.",
    "No membership fee — we believe in open access to learning.",
  ],
  volunteerRoles: [
    { role: "Session Facilitator", desc: "Lead discussions and activities during sessions." },
    { role: "Workshop Trainer", desc: "Share your skills through workshops." },
    { role: "Content Creator", desc: "Document and share community stories." },
    { role: "Event Organizer", desc: "Help plan and coordinate events and trips." },
    { role: "Mentor", desc: "Guide and support newer members." },
  ],
};

// ─── DONATION ─────────────────────────────────────────────────
export const donationContent = {
  headline: "Support the Mission",
  description:
    "Your contribution helps us run free sessions, fund trips, organize workshops, and keep Inspiring Corner accessible to all.",
  impactItems: [
    { amount: "₹500", impact: "Provides books for one reading session" },
    { amount: "₹2,000", impact: "Sponsors one workshop slot" },
    { amount: "₹5,000", impact: "Funds one community trip" },
    { amount: "₹10,000", impact: "Runs a full program series" },
  ],
  // Add payment links/QR codes here
  upiId: "inspiringcorner@upi",
};
