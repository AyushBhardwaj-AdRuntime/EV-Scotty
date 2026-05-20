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
  logo: "/assets/logo.svg",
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
      icon: "💰",
      title: "Save ₹40,000+ Per Year",
      description:
        "Charging costs just ₹15–20 for a full charge vs ₹150+ for a petrol tank. No oil changes, no engine servicing. Your wallet will thank you.",
    },
    {
      icon: "🔌",
      title: "Charge at Home",
      description:
        "No more long rides to the petrol pump. Plug in at home using any standard socket. Wake up to a fully charged ride every morning.",
    },
    {
      icon: "🌿",
      title: "Zero Pollution",
      description:
        "Zero tailpipe emissions and near-silent operation. Contribute to cleaner air for your family and your neighbourhood.",
    },
    {
      icon: "🏍️",
      title: "Low Maintenance",
      description:
        "No engine oil, no spark plugs, no clutch plates. Electric motors have fewer moving parts, meaning fewer trips to the mechanic.",
    },
    {
      icon: "🏙️",
      title: "Perfect for City Traffic",
      description:
        "Instant torque, lightweight design, and compact size make EVs unbeatable in stop-and-go city traffic and tight parking spots.",
    },
    {
      icon: "🏡",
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
    name: "Trevon City Glide",
    tagline: "Your Urban Companion",
    price: "₹64,999",
    emi: "₹1,899/mo",
    image: "/assets/scooter-mint.png", // Mint Green Scooter
    range: "85 km",
    topSpeed: "55 km/h",
    battery: "2.5 kWh",
    chargingTime: "3.5 hrs",
    segment: "urban",
    features: [
      "LED DRL headlamp",
      "Digital speedometer",
      "Mobile app connectivity",
      "Under-seat storage 22L",
      "Anti-theft alarm",
    ],
  },
  {
    id: 2,
    name: "Trevon Terra Max",
    tagline: "Conquer Every Terrain",
    price: "₹84,999",
    emi: "₹2,499/mo",
    image: "/assets/scooter-bronze.png", // Bronze/Silver Scooter
    range: "120 km",
    topSpeed: "70 km/h",
    battery: "3.2 kWh",
    chargingTime: "4 hrs",
    segment: "rural",
    features: [
      "Heavy-duty suspension",
      "Removable battery",
      "Rugged alloy wheels",
      "Side-stand engine cut-off",
      "USB charging port",
    ],
  },
  {
    id: 3,
    name: "Trevon Aero Pro",
    tagline: "Performance Redefined",
    price: "₹1,09,999",
    emi: "₹3,199/mo",
    image: "/assets/scooter-grey.png", // Dark Grey Sporty Scooter
    range: "110 km",
    topSpeed: "80 km/h",
    battery: "3.8 kWh",
    chargingTime: "3 hrs",
    segment: "premium",
    features: [
      "Regenerative braking",
      "Cruise control",
      "Reverse mode",
      "Geo-fencing & tracking",
      "Dual-disc brakes",
    ],
  },
  {
    id: 4,
    name: "Trevon Retro",
    tagline: "Classic Looks, Modern Tech",
    price: "₹94,999",
    emi: "₹2,799/mo",
    image: "/assets/scooter-black.png", // Black Retro Scooter
    range: "95 km",
    topSpeed: "65 km/h",
    battery: "3.0 kWh",
    chargingTime: "3.5 hrs",
    segment: "classic",
    features: [
      "Vintage metal body",
      "Round LED headlight",
      "Premium leather seat",
      "Bluetooth audio",
      "Keyless ignition",
    ],
  },
  {
    id: 5,
    name: "Trevon Lite",
    tagline: "Smart. Simple. Affordable.",
    price: "₹49,999",
    emi: "₹1,399/mo",
    image: "/assets/scooter-purple.png", // Purple Scooter
    range: "75 km",
    topSpeed: "45 km/h",
    battery: "1.8 kWh",
    chargingTime: "3 hrs",
    segment: "budget",
    features: [
      "Lightweight frame",
      "Easy step-through design",
      "Tubeless tyres",
      "Boot space 18L",
      "Keyless start",
    ],
  },
];

// ── Services Page ────────────────────────────────────────────
export const services = {
  headline: "Our Services",
  intro:
    "We don't just sell scooters — we build lasting relationships. From the moment you ride your first Trevon to every kilometre after, we've got you covered.",
  items: [
    {
      icon: "🔧",
      title: "Doorstep Service",
      description:
        "Our certified technicians come to you. Schedule a service from the app and we'll be at your doorstep — in the city or the village.",
    },
    {
      icon: "🔋",
      title: "Battery Health Check",
      description:
        "Free battery diagnostics every 6 months. We monitor cell health, charging cycles, and performance to keep your ride at peak efficiency.",
    },
    {
      icon: "🛡️",
      title: "3-Year Warranty",
      description:
        "Every Trevon scooter comes with a comprehensive 3-year warranty on motor and electronics, and a 5-year warranty on the battery pack.",
    },
    {
      icon: "📱",
      title: "Trevon App",
      description:
        "Track your ride stats, locate charging stations, schedule service, and get OTA (over-the-air) software updates — all from your phone.",
    },
    {
      icon: "🔄",
      title: "Battery Swap Network",
      description:
        "Running low? Swap your battery at any Trevon partner station in under 60 seconds and keep going. No waiting, no charging delays.",
    },
    {
      icon: "📞",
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
      icon: "🛵",
    },
    {
      step: "02",
      title: "Book Online or Visit a Dealer",
      description:
        "Reserve your scooter with a small booking amount online. Or walk into any authorised Trevon dealership for a hands-on experience and test ride.",
      icon: "📝",
    },
    {
      step: "03",
      title: "Easy Financing",
      description:
        "We've partnered with leading banks and NBFCs to offer low-interest EMI plans starting at just ₹1,399/month. Zero down-payment options available.",
      icon: "💳",
    },
    {
      step: "04",
      title: "Doorstep Delivery",
      description:
        "Once your paperwork is done, we deliver your brand-new Trevon right to your doorstep — fully charged and ready to ride.",
      icon: "🏠",
    },
  ],
  subsidyNote:
    "Under the FAME II & state EV policies, you may be eligible for subsidies up to ₹25,000. Our team will help you claim every rupee you deserve.",
};

// ── Contact & Floating Widget ────────────────────────────────
export const contact = {
  phone: "+91 98765 43210",
  whatsapp: "https://wa.me/919876543210",
  email: "hello@trevonev.in",
  address:
    "Trevon EV Pvt. Ltd., Plot 42, Electronic City Phase 2, Bengaluru, Karnataka 560100",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.9!2d77.66!3d12.84!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUwJzI0LjAiTiA3N8KwMzknMzYuMCJF!5e0!3m2!1sen!2sin!4v1",
  socialLinks: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
    youtube: "#",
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
