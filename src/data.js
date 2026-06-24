/*
 * ============================================================
 *  TREVON EV — SITE DATA (Easy to Update)
 * ============================================================
 *  To update any content on the website, simply edit the
 *  values below.  No HTML or CSS knowledge required.
 * ============================================================
 */

// ── Brand ────────────────────────────────────────────────────
export const brand = {
  name: "Trevon EV",
  tagline: "Drive the Future",
  description:
    "India's next-generation electric two-wheeler company — engineered for the city hustle and the village heart.",
  logo: "/assets/logo.png",
};

// ── Navigation Links ─────────────────────────────────────────
export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Why EV?", path: "/why-ev" },
  { label: "Models", path: "/models" },
  { label: "Services", path: "/services" },
  { label: "How to Buy", path: "/how-to-buy" },
  { label: "Contact", path: "/contact" },
];

// ── Hero Section ─────────────────────────────────────────────
export const hero = {
  headline: "Ride Electric.\nRide India.",
  subheadline:
    "Affordable, powerful, and built for every Indian road — from city streets to village paths.",
  ctaPrimary: "Pre-book Now",
  ctaSecondary: "Explore Models",
};

// ── Why EV Page ──────────────────────────────────────────────
export const whyEV = {
  headline: "Why Go Electric?",
  intro:
    "Electric scooters aren't just the future — they're the smartest choice you can make today. Whether you live in a bustling city or a peaceful village, switching to EV saves you money, time, and the environment.",
  benefits: [
    {
      icon: "savings",
      title: "Save ₹40,000+ Per Year",
      description:
        "Charging costs just ₹15–20 for a full charge vs ₹150+ for a petrol tank. No oil changes, no engine servicing. Your wallet will thank you.",
    },
    {
      icon: "plug",
      title: "Charge at Home",
      description:
        "No more long rides to the petrol pump. Plug in at home using any standard socket. Wake up to a fully charged ride every morning.",
    },
    {
      icon: "leaf",
      title: "Zero Pollution",
      description:
        "Zero tailpipe emissions and near-silent operation. Contribute to cleaner air for your family and your neighbourhood.",
    },
    {
      icon: "wrench",
      title: "Low Maintenance",
      description:
        "No engine oil, no spark plugs, no clutch plates. Electric motors have fewer moving parts, meaning fewer trips to the mechanic.",
    },
    {
      icon: "city",
      title: "Perfect for City Traffic",
      description:
        "Instant torque, lightweight design, and compact size make EVs unbeatable in stop-and-go city traffic and tight parking spots.",
    },
    {
      icon: "village",
      title: "Built for Village Roads",
      description:
        "Rugged suspension and reliable motors handle kutcha roads, gravel paths, and uneven terrain with ease.",
    },
  ],
  stats: [
    { value: "₹0.15/km", label: "Running Cost" },
    { value: "80-120 km", label: "Range Per Charge" },
    { value: "3-4 hrs", label: "Full Charge Time" },
    { value: "₹40,000+", label: "Annual Savings" },
  ],
};

// ── Product Models ───────────────────────────────────────────
export const models = [
  {
    id: 1,
    name: "Trevon EON",
   tagline: "Single Light",
      image: "/assets/Single_Light-EON.jpeg", 
  },
  {
    id: 2,
    name: "Trevon NEXO",
     tagline: "Double Light", 
      image: "/assets/Double_Light-NEXO.jpeg", 
  },
  {
    id: 3,
    name: "Trevon Voltex",
    tagline: "CS",
  image: "/assets/CS-Voltex-.jpeg", 
  },
  {
    id: 4,
    name: "Trevon Vortex",
    tagline: "CS-2",
  image: "/assets/CS2-Vortex.jpeg", 
  },
  {
    id: 5,
    name: "Trevon BMW",
    tagline: "Smart. Simple. Affordable.",
     image: "/assets/BMW-.jpeg", 
  },
  {
    id: 6,
    name: "Trevon Nova",
    tagline: "Smart. Simple. Affordable.",
     image: "/assets/Nova.jpg", 
  },
  {
    id: 7,
    name: "Trevon Nova Pro",
    tagline: "Smart. Simple. Affordable.",
     image: "/assets/Nova Pro.jpg", 
  },
  {
    id: 8,
    name: "Trevon VELO",
    tagline: "E4",
     image: "/assets/E4-VELO.jpg", 
  },
  {
    id: 9,
    name: "Trevon NEO",
    tagline: "ZL8",
     image: "/assets/ZL8 - NEO.jpg", 
  },
  {
    id: 10,
    name: "Trevon ELITE",
    tagline: "ZL9",
     image: "/assets/ZL9-ELITE.jpg", 
  },
];

// ── Services Page ────────────────────────────────────────────
export const services = {
  headline: "Our Services",
  intro:
    "We don't just sell scooters — we build lasting relationships. From the moment you ride your first Trevon to every kilometre after, we've got you covered.",
  items: [
    {
      icon: "doorstep",
      title: "Doorstep Service",
      description:
        "Our certified technicians come to you. Schedule a service from the app and we'll be at your doorstep — in the city or the village.",
    },
    {
      icon: "battery",
      title: "Battery Health Check",
      description:
        "Free battery diagnostics every 6 months. We monitor cell health, charging cycles, and performance to keep your ride at peak efficiency.",
    },
    {
      icon: "shield",
      title: "3-Year Warranty",
      description:
        "Every Trevon scooter comes with a comprehensive 3-year warranty on motor and electronics, and a 5-year warranty on the battery pack.",
    },
    {
      icon: "smartphone",
      title: "Trevon App",
      description:
        "Track your ride stats, locate charging stations, schedule service, and get OTA (over-the-air) software updates — all from your phone.",
    },
    {
      icon: "refresh",
      title: "Battery Swap Network",
      description:
        "Running low? Swap your battery at any Trevon partner station in under 60 seconds and keep going. No waiting, no charging delays.",
    },
    {
      icon: "headphones",
      title: "24/7 Roadside Assistance",
      description:
        "Stranded? Our dedicated helpline and nearest service partner will reach you within 45 minutes, anywhere in the network coverage area.",
    },
  ],
};

// ── How to Buy Page ──────────────────────────────────────────
export const howToBuy = {
  headline: "How to Buy",
  intro:
    "Getting your Trevon EV is as easy as 1-2-3. We've simplified the entire process so you can focus on what matters — the ride.",
  steps: [
    {
      step: "01",
      title: "Choose Your Model",
      description:
        "Browse our lineup, compare features, and pick the Trevon that fits your life. Use our website or visit a dealership near you.",
      icon: "scooter",
    },
    {
      step: "02",
      title: "Book Online or Visit a Dealer",
      description:
        "Reserve your scooter with a small booking amount online. Or walk into any authorised Trevon dealership for a hands-on experience and test ride.",
      icon: "clipboard",
    },
    {
      step: "03",
      title: "Easy Financing",
      description:
        "We've partnered with leading banks and NBFCs to offer low-interest EMI plans starting at just ₹1,399/month. Zero down-payment options available.",
      icon: "creditCard",
    },
    {
      step: "04",
      title: "Doorstep Delivery",
      description:
        "Once your paperwork is done, we deliver your brand-new Trevon right to your doorstep — fully charged and ready to ride.",
      icon: "truck",
    },
  ],
  subsidyNote:
    "Under the FAME II & state EV policies, you may be eligible for subsidies up to ₹25,000. Our team will help you claim every rupee you deserve.",
};

// ── Contact & Floating Widget ────────────────────────────────
export const contact = {
  phone: "+91 8433283550",
  whatsapp: "https://wa.me/9720603131",
  email: "contact@trevonev.com",
  address:
    `

KH No. 466, Village Khodna Khurd
Greater Noida, Gautam Buddha Nagar
Uttar Pradesh - 201306 ,
India`,
  mapEmbedUrl:
    "https://maps.google.com/maps?q=28.533861,77.505409&z=17&output=embed",
  socialLinks: {
    instagram: "https://www.instagram.com/trevon_ev",
    facebook: "https://www.facebook.com/share/17d7FXdBvJ",
    
  },
};

// ── Dealership Form Fields ───────────────────────────────────
export const dealershipFormFields = [
  { name: "fullName", label: "Full Name", type: "text", required: true },
  { name: "phone", label: "Phone Number", type: "tel", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "city", label: "City / Town", type: "text", required: true },
  { name: "state", label: "State", type: "text", required: true },
  {
    name: "investment",
    label: "Investment Capacity (₹)",
    type: "select",
    required: true,
    options: [
      "Select range",
      "₹10–25 Lakhs",
      "₹25–50 Lakhs",
      "₹50 Lakhs – 1 Crore",
      "₹1 Crore+",
    ],
  },
  {
    name: "experience",
    label: "Previous Dealership Experience",
    type: "select",
    required: false,
    options: ["Select", "Yes — Automobile", "Yes — Other", "No"],
  },
  {
    name: "message",
    label: "Why do you want to partner with Trevon?",
    type: "textarea",
    required: false,
  },
];
