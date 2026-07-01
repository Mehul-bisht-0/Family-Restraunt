/* ============================================================================
   FAM JAM Family Restaurant — Structured content layer
   Single source of truth for all copy, links, menu, testimonials, etc.
   Edit copy / links here; UI renders from these objects.
   ============================================================================ */

export const SITE = {
  name: "FAM JAM Family Restaurant",
  shortName: "FAM JAM",
  tagline: "Where Family Meets Flavor",
  positioning: "Dwarka's #1 Pure Vegetarian Dining Experience",
  description:
    "100% pure vegetarian family restaurant in Sector 11, Dwarka — North Indian, Indo-Chinese & multicuisine dining, celebrations, takeaway and delivery.",
  url: "https://famjamdwarka.in",
  phoneDisplay: "+91-96257-47426",
  phoneRaw: "+919625747426",
  whatsapp: "919625747426",
  email: "hello@famjamdwarka.in",
  cuisine: ["North Indian", "Chinese", "Indo-Chinese", "Multicuisine"],
  priceRange: "₹₹",
  avgForTwo: "₹800 – ₹1,000",
  hours: "Open Daily · 12 PM – 11 PM",
  hoursFull: "Monday – Sunday · 12:00 PM – 11:00 PM",
  addressShort: "Plot No. 3, Sector 11, Dwarka",
  addressFull:
    "Plot No. 3, First Floor, MLU Manish Twin Plaza-2, Sector 11, Dwarka, New Delhi – 110075",
  geo: { lat: 28.5958533, lng: 77.0504884 },
} as const;

export const LINKS = {
  call: `tel:${SITE.phoneRaw}`,
  whatsapp: `https://wa.me/${SITE.whatsapp}`,
  directions: `https://www.google.com/maps/search/?api=1&query=${SITE.geo.lat},${SITE.geo.lng}`,
  zomato:
    "https://www.zomato.com/ncr/fam-jam-restaurant-sector-11-dwarka-new-delhi",
  swiggy:
    "https://www.swiggy.com/city/delhi/fam-jam-restaurant-sector-11-dwarka-2-rest592495",
  magicpin:
    "https://magicpin.in/New-Delhi/Sector-11/Restaurant/Fam-Jam-Restaurant/store/565063/",
  district: "https://link.district.in/DSTRKT/4jzvamjv",
} as const;

/* Nav ---------------------------------------------------------------------- */
export const NAV = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

/* Hero ratings ------------------------------------------------------------- */
export interface HeroRating {
  platform: string;
  value: string;
  note: string;
  featured?: boolean;
}

export const HERO_RATINGS: HeroRating[] = [
  { platform: "Google", value: "4.4", note: "331+ reviews", featured: true },
  { platform: "Zomato", value: "3.9", note: "Rating" },
  { platform: "Swiggy", value: "", note: "Order now" },
  { platform: "Magicpin", value: "", note: "Offers" },
  { platform: "District", value: "", note: "Bookings" },
];

/* Trust stat cards (About) ------------------------------------------------- */
export const TRUST_CARDS = [
  { label: "100% Pure Veg", icon: "leaf" as const },
  { label: "Family Friendly", icon: "users" as const },
  { label: "Party Venue", icon: "celebration" as const },
  { label: "Dwarka's #1", icon: "trophy" as const },
  { label: "4.4★ on Google", icon: "star" as const },
];

/* Menu --------------------------------------------------------------------- */
export type MenuBadge = "Chef's Pick" | "Bestseller";
export interface MenuItem {
  name: string;
  desc: string;
  category: string;
  badge?: MenuBadge;
}
export interface MenuCategory {
  id: string;
  name: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "soups", name: "Soups" },
  { id: "tandoori", name: "Tandoori" },
  { id: "chinese-starters", name: "Chinese Starters" },
  { id: "indian-mains", name: "Indian Mains" },
  { id: "breads", name: "Breads" },
  { id: "rice-biryani", name: "Rice & Biryani" },
  { id: "thali-sides", name: "Thali & Sides" },
  { id: "chinese-mains", name: "Chinese Mains" },
  { id: "desserts", name: "Desserts & Drinks" },
];

export const MENU_ITEMS: MenuItem[] = [
  // Soups
  {
    name: "Tomato Soup",
    desc: "Rich, creamy tomato soup with a hint of herbs, perfect for a cozy start.",
    category: "soups",
  },
  {
    name: "Sweet Corn Soup",
    desc: "Hearty sweet corn soup with a buttery finish, a family favourite.",
    category: "soups",
    badge: "Bestseller",
  },
  {
    name: "Hot & Sour Soup",
    desc: "Spicy and tangy vegetable hot & sour soup, perfect for spice lovers.",
    category: "soups",
  },
  {
    name: "Veg Clear Soup",
    desc: "Light and refreshing clear soup with fresh seasonal vegetables.",
    category: "soups",
  },
  // Tandoori
  {
    name: "Veg Platter",
    desc: "A lavish assortment of our finest tandoori starters on one platter.",
    category: "tandoori",
    badge: "Bestseller",
  },
  {
    name: "Soya Chaap Achari",
    desc: "Soya chaap marinated in tangy pickled spices, clay-oven roasted.",
    category: "tandoori",
  },
  {
    name: "Soya Chaap Ajwaini",
    desc: "Soya chaap with aromatic ajwain and gentle warm spices.",
    category: "tandoori",
  },
  {
    name: "Soya Chaap Tandoori",
    desc: "The classic — soya chaap in our signature tandoori marinade.",
    category: "tandoori",
    badge: "Chef's Pick",
  },
  {
    name: "Soya Chaap Malai",
    desc: "Creamy, malai-marinated soya chaap, soft and mildly sweet.",
    category: "tandoori",
  },
  {
    name: "Tandoori Aloo",
    desc: "Baby potatoes marinated in spiced yogurt, char-grilled.",
    category: "tandoori",
  },
  {
    name: "Dahi Ke Kebab",
    desc: "Hung-curd kebabs with a crisp golden crust, melt-in-mouth centre.",
    category: "tandoori",
    badge: "Bestseller",
  },
  {
    name: "Bhutte Te Matar De Kebab",
    desc: "Sweet corn & green pea kebabs with gentle Punjabi spices.",
    category: "tandoori",
  },
  {
    name: "Dahi Ke Sholey",
    desc: "Crisp-fried hung-curd rolls, a Delhi heritage favourite.",
    category: "tandoori",
  },
  {
    name: "Veg Seekh Kebab",
    desc: "Skewered, minced-veg kebabs smoked in the tandoor.",
    category: "tandoori",
  },
  {
    name: "Hara Bhara Kebab",
    desc: "Spinach, peas & potato patties, vibrant and wholesome.",
    category: "tandoori",
  },
  {
    name: "Tandoori Mushroom",
    desc: "Button mushrooms in smoky tandoori marinade.",
    category: "tandoori",
  },
  {
    name: "Mushroom Kur-Kure",
    desc: "Crispy, crackling mushrooms with a spiced gram-flour crust.",
    category: "tandoori",
  },
  {
    name: "Paneer Tikka",
    desc: "Cottage cheese cubes in classic tandoori marinade, char-grilled.",
    category: "tandoori",
    badge: "Bestseller",
  },
  {
    name: "Paneer Tikka Haryali",
    desc: "Paneer in a fragrant spinach-mint-coriander marinade.",
    category: "tandoori",
  },
  {
    name: "Paneer Tikka Ajwaini",
    desc: "Paneer with ajwain-led aromatic spices.",
    category: "tandoori",
  },
  {
    name: "Paneer Tikka Achari",
    desc: "Paneer in tangy, pickled-spice marinade.",
    category: "tandoori",
  },
  {
    name: "Paneer Tikka Saslic",
    desc: "Paneer in a smooth, spiced garlic-tomato marinade.",
    category: "tandoori",
  },
  {
    name: "Paneer Malai Tikka",
    desc: "Creamy malai-marinated paneer, mild and rich.",
    category: "tandoori",
  },
  {
    name: "Peri-Peri Paneer Tikka",
    desc: "Paneer in fiery peri-peri marinade for spice lovers.",
    category: "tandoori",
    badge: "Chef's Pick",
  },
  // Chinese Starters
  {
    name: "Veg Manchurian",
    desc: "Crispy veg balls in a tangy Manchurian sauce, a Chinese classic.",
    category: "chinese-starters",
    badge: "Bestseller",
  },
  {
    name: "Paneer Chilli",
    desc: "Crispy paneer tossed in spicy chilli-garlic sauce.",
    category: "chinese-starters",
  },
  {
    name: "Mushroom Chilli",
    desc: "Button mushrooms fried and tossed in spicy chilli sauce.",
    category: "chinese-starters",
  },
  {
    name: "Veg Spring Rolls",
    desc: "Crispy spring rolls filled with fresh vegetables.",
    category: "chinese-starters",
  },
  // Indian Mains
  {
    name: "Paneer Butter Masala",
    desc: "Rich and creamy butter masala with paneer, a crowd favourite.",
    category: "indian-mains",
    badge: "Bestseller",
  },
  {
    name: "Shahi Paneer",
    desc: "Royal shahi paneer in a rich cashew and saffron gravy.",
    category: "indian-mains",
    badge: "Chef's Pick",
  },
  {
    name: "Kadai Paneer",
    desc: "Paneer cooked with capsicum and onions in kadai spices.",
    category: "indian-mains",
  },
  {
    name: "Mix Veg",
    desc: "Seasonal vegetables cooked in traditional North Indian style.",
    category: "indian-mains",
  },
  {
    name: "Dal Makhani",
    desc: "Slow-cooked black dal with butter and cream, rich and indulgent.",
    category: "indian-mains",
    badge: "Bestseller",
  },
  // Breads
  {
    name: "Butter Naan",
    desc: "Soft, fluffy naan brushed with butter.",
    category: "breads",
    badge: "Bestseller",
  },
  {
    name: "Garlic Naan",
    desc: "Naan topped with garlic and butter, aromatic and delicious.",
    category: "breads",
  },
  {
    name: "Tandoori Roti",
    desc: "Whole wheat roti cooked in tandoor.",
    category: "breads",
  },
  {
    name: "Plain Naan",
    desc: "Soft, fluffy plain naan.",
    category: "breads",
  },
  {
    name: "Laccha Paratha",
    desc: "Layered laccha paratha, crispy and flaky.",
    category: "breads",
  },
  // Rice & Biryani
  {
    name: "Veg Biryani",
    desc: "Fragrant basmati rice with vegetables and aromatic biryani spices.",
    category: "rice-biryani",
    badge: "Bestseller",
  },
  {
    name: "Paneer Biryani",
    desc: "Rich paneer biryani with basmati rice and aromatic spices.",
    category: "rice-biryani",
    badge: "Chef's Pick",
  },
  {
    name: "Jeera Rice",
    desc: "Basmati rice tempered with cumin seeds.",
    category: "rice-biryani",
  },
  {
    name: "Veg Pulao",
    desc: "Vegetable pulao with basmati rice and mild spices.",
    category: "rice-biryani",
  },
  // Thali & Sides
  {
    name: "North Indian Thali",
    desc: "Complete North Indian meal with dal, sabzi, rice, roti and dessert.",
    category: "thali-sides",
    badge: "Bestseller",
  },
  {
    name: "Raita",
    desc: "Cucumber raita, perfect to cool down your meal.",
    category: "thali-sides",
  },
  {
    name: "Green Salad",
    desc: "Fresh green salad with cucumber, tomato and onions.",
    category: "thali-sides",
  },
  // Chinese Mains
  {
    name: "Paneer Fried Rice",
    desc: "Wok-tossed paneer fried rice with vegetables and sauces.",
    category: "chinese-mains",
    badge: "Bestseller",
  },
  {
    name: "Veg Fried Rice",
    desc: "Classic vegetable fried rice.",
    category: "chinese-mains",
  },
  {
    name: "Paneer Noodles",
    desc: "Hakka noodles tossed with paneer and vegetables.",
    category: "chinese-mains",
  },
  {
    name: "Veg Noodles",
    desc: "Classic vegetable hakka noodles.",
    category: "chinese-mains",
  },
  {
    name: "Chilli Paneer Gravy",
    desc: "Paneer in spicy chilli gravy, perfect with rice or noodles.",
    category: "chinese-mains",
  },
  // Desserts & Drinks
  {
    name: "Gulab Jamun",
    desc: "Warm gulab jamun in sugar syrup, perfect way to end your meal.",
    category: "desserts",
    badge: "Bestseller",
  },
  {
    name: "Ice Cream",
    desc: "Vanilla ice cream, a classic dessert.",
    category: "desserts",
  },
  {
    name: "Fresh Lime Soda",
    desc: "Refreshing fresh lime soda, sweet or salty.",
    category: "desserts",
  },
  {
    name: "Butterscotch Milkshake",
    desc: "Creamy butterscotch milkshake.",
    category: "desserts",
  },
];

/* Why FAM JAM value cards --------------------------------------------------- */
export const WHY_CARDS = [
  {
    icon: "trophy" as const,
    title: "Dwarka's #1 Pure Veg Restaurant",
    desc: "A neighbourhood favourite trusted by hundreds of Dwarka families for honest, quality vegetarian dining.",
  },
  {
    icon: "leaf" as const,
    title: "100% Pure Vegetarian, Always",
    desc: "Every dish on our menu is purely vegetarian — prepared with the same care we'd serve our own family.",
  },
  {
    icon: "celebration" as const,
    title: "Perfect for Every Celebration",
    desc: "From birthdays and kitty parties to corporate dinners — we host up to 75–80 guests with ease.",
  },
  {
    icon: "plate" as const,
    title: "A World of Pure Flavors",
    desc: "North Indian, Indo-Chinese and multicuisine — a deep, vegetarian-first menu crafted for every palate.",
  },
  {
    icon: "sparkles" as const,
    title: "Vibrant Family Ambiance",
    desc: "Warm lighting, comfortable seating and a welcoming atmosphere built for long, happy family meals.",
  },
  {
    icon: "pin" as const,
    title: "Accessible & Convenient",
    desc: "Dine-in, takeaway, delivery, parking, cards accepted — easy to reach and easy to enjoy.",
  },
];

/* Events ------------------------------------------------------------------- */
export const EVENTS = [
  {
    icon: "cake" as const,
    title: "Birthday Parties",
    desc: "Make their day unforgettable with a celebratory vegetarian feast in a warm, private setting.",
  },
  {
    icon: "coffee" as const,
    title: "Kitty Parties",
    desc: "Spacious, comfortable seating and a crowd-pleasing menu for your monthly get-togethers.",
  },
  {
    icon: "briefcase" as const,
    title: "Corporate Events",
    desc: "Reliable group dining, timely service and dependable quality for your team dinners.",
  },
  {
    icon: "users" as const,
    title: "Family Celebrations",
    desc: "Anniversaries, milestones, Sunday lunches — bring everyone together over great food.",
  },
] as const;

export const EVENT_TESTIMONIAL = {
  quote:
    "Every guest praised the food and service quality. All commitments were fulfilled. Highly recommended for parties.",
  author: "Gaurav Arora",
  source: "Google Review",
  rating: 5,
};

/* Testimonials ------------------------------------------------------------- */
export const TESTIMONIALS = [
  {
    quote:
      "Pure veg, family-friendly and genuinely tasty. The soya chaap and paneer tikka are our favourites — we come back every month.",
    author: "Gaurav Arora",
    source: "Google",
    rating: 5,
  },
  {
    quote:
      "Hosted my daughter's birthday here. The team handled everything and every guest left happy. Highly recommended for parties.",
    author: "Neha Sharma",
    source: "Zomato",
    rating: 4,
  },
  {
    quote:
      "Comfortable, warm ambiance and consistent food quality. Easily one of the best pure-veg family restaurants in Dwarka.",
    author: "Rajesh Verma",
    source: "Google",
    rating: 5,
  },
];

export const RATING_SUMMARY = [
  { platform: "Google", value: "4.4", note: "331 reviews" },
  { platform: "Zomato", value: "3.9", note: "Rating" },
  { platform: "Swiggy", value: "Listed", note: "Order online" },
  { platform: "Restaurant Guru", value: "#90", note: "of 4,499 in Delhi" },
];

/* Gallery ------------------------------------------------------------------ */
export type GalleryCategory =
  | "all"
  | "birthday"
  | "kitty"
  | "corporate"
  | "food"
  | "ambiance";

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "birthday", label: "Birthday Parties" },
  { id: "kitty", label: "Kitty Parties" },
  { id: "corporate", label: "Corporate Events" },
  { id: "food", label: "Food" },
  { id: "ambiance", label: "Ambiance" },
];

export const GALLERY_ITEMS: {
  category: Exclude<GalleryCategory, "all">;
  label: string;
  accent: string;
}[] = [
  { category: "food", label: "Paneer Tikka Platter", accent: "saffron" },
  { category: "birthday", label: "Birthday Celebration", accent: "terracotta" },
  { category: "ambiance", label: "Warm Dining Room", accent: "leaf" },
  { category: "food", label: "Soya Chaap Tandoori", accent: "saffron" },
  { category: "kitty", label: "Kitty Party Setup", accent: "terracotta" },
  { category: "food", label: "Veg Platter Signature", accent: "saffron" },
  { category: "corporate", label: "Corporate Dinner", accent: "leaf" },
  { category: "ambiance", label: "Family Table", accent: "terracotta" },
  { category: "food", label: "Dahi Ke Kebab", accent: "saffron" },
];

/* Amenities ---------------------------------------------------------------- */
export const AMENITIES = [
  "Dine-in",
  "Takeaway",
  "Delivery",
  "Buffet",
  "Party Booking",
  "Parking",
  "Credit Cards Accepted",
];
