/**
 * Centralized configuration and constants for Vision Of Christ Fitness.
 * Follows strong engineering practices for maintainability.
 */

export const BRAND_INFO = {
  name: "Vision Of Christ Fitness",
  tagline: "Built for high performers in Bengaluru. Trusted by those who demand excellence.",
  hero_description: "Built for high performers in Bengaluru. Trusted by those who demand excellence.",
  performance_description: "Every piece of equipment, every program, and every coach is chosen with one goal in mind to unlock your full potential.",
  locations_intro: "Strategically located performance hubs across Bengaluru, each built to the same elite standard.",
  join_now_title: "JOIN NOW!",
  join_now_id: "join-the-elite",
};

export const NAV_LINKS = [
  { label: "Classes", href: "#classes" },
  { label: "Trainers", href: "#trainers" },
  { label: "Branches", href: "#locations" },
  { label: "Membership", href: "#join-the-elite" },
];

export const PROGRAMS = [
  {
    title: "Strength",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "CrossFit",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "Mobility",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200"
  },
];

export const PERFORMANCE_FEATURES = [
  "Elite Equipment",
  "Science-Backed Programs",
  "Optimized Recovery",
];

export const TRAINERS = [
  { name: "Vijay", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800" },
  { name: "Abhishek", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800" },
  { name: "Santhu", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800" },
  { name: "Ravish", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800" }
];

export const LOCATIONS = [
  { name: "Laggere", rating: 4.2, link: "https://maps.app.goo.gl/ZgvQFx3cz6cSXshL9" },
  { name: "Nagarbhavi", rating: 4.5, link: "https://maps.app.goo.gl/f5Wrr8DnDks7s7P28" },
  { name: "Anjananagar", rating: 4.4, link: "https://maps.app.goo.gl/zRwsxSMUmkgyJJz98" },
  { name: "Mudalapalya", rating: 4.4, link: "https://maps.app.goo.gl/fzgiiNSMgyT3peng7" }
];

export const PRICING_PLANS = [
  {
    name: "Monthly",
    price: "1200",
    duration: "/mo",
    features: ["Access to top trainers", "Basic consulting of diet, recovery, and training"]
  },
  {
    name: "Yearly",
    price: "6000",
    duration: "/year",
    features: [
      "Everything included in Monthly",
      "Access to sauna and cold plunge",
      "Top-tier advice by trainers and coaches"
    ],
    popular: true
  },
  {
    name: "3 Months Plan",
    price: "5000",
    duration: "",
    features: ["3 Months Access"]
  }
];

export const CONTACT_INFO = {
  email: "visionofchristfitness@gmail.com",
  phone: "+91 866 070 3667",
  phone_link: "tel:+918660703667",
  address: "Bengaluru, India",
  instagram: "https://www.instagram.com/visionofchrist.fitness/",
};
