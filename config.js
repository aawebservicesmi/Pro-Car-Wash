// ============================================================
// BUSINESS CONFIG — PRO CAR WASH
// ============================================================

const CONFIG = {
  theme: "automotive",
  business: {
    name: "Pro Car Wash",
    shortName: "ProWash",
    tagline: "Your Car Deserves the Best",
    description:
      "Pro Car Wash is a dedicated car wash facility in Troy, Michigan, offering comprehensive exterior and interior vehicle cleaning services from basic express washes to full-service packages.",
    type: "service",
    founded: "",
  },
  branding: {
    primaryColor: "#0a1628",
    secondaryColor: "#1e3a5f",
    accentColor: "#3b82f6",
    textDark: "#0f172a",
    textLight: "#f0f9ff",
    bgLight: "#e0f2fe",
    fontHeading: "Bebas Neue",
    fontBody: "Lato",
  },
  contact: {
    phone: "(248) 555-0200",
    phoneRaw: "2485550200",
    email: "info@procarwash.com",
    address: {
      street: "Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { days: "Saturday", time: "8:00 AM – 6:00 PM" },
    { days: "Sunday", time: "9:00 AM – 5:00 PM" },
  ],
  assets: { heroVideo: "" },
  preloader: {
    text: "Getting your shine on...",
    logoText: "PCW",
  },
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],
  hero: {
    taglineWords: ["Premium", "Car", "Wash", "Detailing"],
    title: "Pro Car Wash",
    titleEmoji: "🚗",
    description:
      "Troy's trusted car wash for comprehensive exterior and interior cleaning. From express washes to full-service detailing, we make your vehicle shine.",
    stats: [
      { number: 98, label: "Reviews" },
      { number: 17, label: "Search Rank" },
    ],
    primaryBtn: { label: "Get a Wash", href: "#contact" },
    secondaryBtn: { label: "Our Packages", href: "#services" },
    scrollText: "Scroll to learn more",
  },
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Complete Car Care Packages",
    description:
      "From basic exterior washes to full-service packages, Pro Car Wash has your vehicle covered.",
    ctaLabel: "Get Started →",
    ctaHref: "#contact",
    items: [
      {
        name: "Express Exterior Wash",
        description: "Quick, high-quality exterior wash with hand-dry finish.",
        badge: "Most Popular",
      },
      {
        name: "Full-Service Wash",
        description:
          "Exterior wash plus interior vacuuming, window cleaning, and tire shine.",
        badge: "Best Value",
      },
      {
        name: "Detailing Package",
        description:
          "Complete interior and exterior detailing for a like-new finish.",
        badge: "Premium",
      },
    ],
  },
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Quality Care for Your Vehicle",
    badgeNumber: "01",
    badgeText: "Trusted Service",
    imageAlt: "Car being detailed",
    features: [
      {
        icon: "💧",
        title: "Premium Products",
        description:
          "We use only the highest quality soaps, waxes, and cleaning solutions.",
      },
      {
        icon: "🧽",
        title: "Hand-Finished",
        description:
          "Every wash includes careful hand drying for a spot-free shine.",
      },
      {
        icon: "🧹",
        title: "Interior Care",
        description:
          "Thorough vacuuming and interior cleaning for a fresh cabin.",
      },
      {
        icon: "✨",
        title: "Tire & Wheel",
        description:
          "Complete wheel cleaning and tire dressing for that showroom look.",
      },
    ],
  },
  story: {
    enabled: true,
    subtitle: "About Us",
    heading: "Troy's Trusted Car Wash",
    paragraphs: [
      "Pro Car Wash has been serving the Troy community with reliable, high-quality car care. With 98 reviews and a strong local presence, we've built our reputation on consistent quality and customer satisfaction.",
      "Our team takes pride in every vehicle that comes through our doors. Whether it's a quick express wash or a full detail, we treat your car like our own.",
    ],
    quote: "'A clean car reflects the care you put into everything.'",
    quoteTranslation: "We make every visit count.",
    pullQuote:
      "We don't just wash cars—we restore that new-car feeling every time.",
    pullQuoteAuthor: "Pro Car Wash Team",
    ctaLabel: "Visit Us Today",
    ctaHref: "#contact",
  },
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Wash & Detail Packages",
    cards: [
      {
        emoji: "🚿",
        title: "Express Wash",
        body: "Fast, affordable exterior wash for a quick clean.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "✨",
        title: "Full Service",
        body: "Complete interior and exterior cleaning package.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "🛡️",
        title: "Protection Plans",
        body: "Wax, sealant, and ceramic coating for lasting protection.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
    ],
  },
  pressQuote: {
    enabled: true,
    quote:
      "Always a great experience! My car looks brand new every time I visit.",
    source: "Regular Customer",
    stars: 5,
  },
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      { label: "Unlimited Monthly Pass", detail: "Wash as often as you like" },
      { label: "First Visit", detail: "10% off your first wash" },
    ],
  },
  footer: {
    tagline: "Pro Car Wash — Your Car Deserves the Best",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};
