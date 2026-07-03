export interface Business {
  id: string;
  name: string;
  slug: string;
  category: string;
  city: string;
  county: string;
  description: string;
  address: string;
  phone: string;
  website: string;
  image: string;
  featured: boolean;
  premium: boolean;
  tags: string[];
  hours: string;
}

// Category display names and icons
export const CATEGORIES = [
  "Restaurants & Food",
  "Shopping & Retail",
  "Services",
  "Healthcare",
  "Automotive",
  "Home & Garden",
  "Entertainment",
  "Professional Services",
] as const;

export type Category = (typeof CATEGORIES)[number];

// Cities in West Georgia
export const CITIES = [
  "Carrollton",
  "LaGrange",
  "Kennesaw",
  "Columbus",
  "Newnan",
  "Douglasville",
  "Villa Rica",
  "Cartersville",
  "Rome",
  "Bremen",
  "Dallas",
  "Temple",
  "Bowdon",
  "Buchanan",
  "Tallapoosa",
] as const;

export type City = (typeof CITIES)[number];

export const businesses: Business[] = [
  {
    id: "1",
    name: "The Local Smokehouse",
    slug: "the-local-smokehouse",
    category: "Restaurants & Food",
    city: "Carrollton",
    county: "Carroll",
    description:
      "Family-owned BBQ joint serving up slow-smoked brisket, pulled pork, and homemade sides since 2012. Known for our signature sweet & tangy sauce and Friday night live music.",
    address: "1423 Maple Street, Carrollton, GA 30117",
    phone: "(770) 555-0142",
    website: "https://thelocalsmokehouse.com",
    image: "",
    featured: true,
    premium: true,
    tags: ["bbq", "american", "live music", "family-friendly"],
    hours: "Tue-Sat 11am-9pm, Sun 12pm-6pm",
  },
  {
    id: "2",
    name: "Kennesaw Boutique",
    slug: "kennesaw-boutique",
    category: "Shopping & Retail",
    city: "Kennesaw",
    county: "Cobb",
    description:
      "Curated women's boutique featuring locally-made jewelry, apparel, and home decor. We specialize in finding unique pieces you won't see anywhere else.",
    address: "2892 North Main Street, Kennesaw, GA 30144",
    phone: "(678) 555-0198",
    website: "https://kennesawboutique.com",
    image: "",
    featured: true,
    premium: true,
    tags: ["women's clothing", "jewelry", "local artisans", "gifts"],
    hours: "Mon-Sat 10am-7pm, Sun 12pm-5pm",
  },
  {
    id: "3",
    name: "West Georgia Hardware & Supply",
    slug: "west-georgia-hardware-supply",
    category: "Home & Garden",
    city: "LaGrange",
    county: "Troup",
    description:
      "Your hometown hardware store for over 40 years. Tools, lumber, plumbing, electrical, and expert advice — we help you get the job done right.",
    address: "874 Bull Street, LaGrange, GA 30240",
    phone: "(706) 555-0034",
    website: "https://wghardware.com",
    image: "",
    featured: false,
    premium: false,
    tags: ["hardware", "tools", "lumber", "home improvement"],
    hours: "Mon-Fri 7am-6pm, Sat 8am-5pm, Sun 10am-3pm",
  },
  {
    id: "4",
    name: "Villa Rica Family Dental",
    slug: "villa-rica-family-dental",
    category: "Healthcare",
    city: "Villa Rica",
    county: "Carroll",
    description:
      "Comprehensive dental care for the whole family. General dentistry, cleanings, fillings, crowns, and cosmetic dentistry in a comfortable, welcoming environment.",
    address: "567 Mirror Lake Boulevard, Villa Rica, GA 30180",
    phone: "(770) 555-0078",
    website: "https://villarica-dental.com",
    image: "",
    featured: false,
    premium: true,
    tags: ["dentist", "family", "cosmetic", "cleanings"],
    hours: "Mon-Thu 8am-5pm, Fri 8am-1pm",
  },
  {
    id: "5",
    name: "Rome Pizza Co.",
    slug: "rome-pizza-co",
    category: "Restaurants & Food",
    city: "Rome",
    county: "Floyd",
    description:
      "Wood-fired Neapolitan pizza made with fresh, local ingredients. Our brick oven is the heart of the kitchen, and our patio is the best spot in Rome.",
    address: "412 Broad Street, Rome, GA 30161",
    phone: "(706) 555-0210",
    website: "https://romepizzaco.com",
    image: "",
    featured: true,
    premium: true,
    tags: ["pizza", "italian", "wood-fired", "patio"],
    hours: "Mon-Thu 11am-9:30pm, Fri-Sat 11am-10:30pm, Sun 12pm-8pm",
  },
  {
    id: "6",
    name: "Newnan Automotive Repair",
    slug: "newnan-automotive-repair",
    category: "Automotive",
    city: "Newnan",
    county: "Coweta",
    description:
      "Trusted auto repair and maintenance since 2005. Oil changes, brakes, engines, transmissions, and diagnostics. ASE-certified mechanics, fair prices.",
    address: "234 Jackson Street, Newnan, GA 30263",
    phone: "(770) 555-0167",
    website: "https://newnanautorepair.com",
    image: "",
    featured: false,
    premium: false,
    tags: ["auto repair", "maintenance", "mechanics", "tires"],
    hours: "Mon-Fri 7:30am-6pm, Sat 8am-12pm",
  },
  {
    id: "7",
    name: "Dogwood Yoga Studio",
    slug: "dogwood-yoga-studio",
    category: "Services",
    city: "Douglasville",
    county: "Douglas",
    description:
      "A peaceful studio offering yoga, meditation, and wellness classes for all levels. Hot yoga, gentle flow, restorative, and meditation sessions six days a week.",
    address: "7891 Fairburn Road, Douglasville, GA 30134",
    phone: "(770) 555-0253",
    website: "https://dogwoodyoga.com",
    image: "",
    featured: false,
    premium: false,
    tags: ["yoga", "wellness", "meditation", "fitness"],
    hours: "Mon-Sat 6am-8pm, Sun 8am-12pm",
  },
  {
    id: "8",
    name: "Bremen Feed & Seed",
    slug: "bremen-feed-seed",
    category: "Home & Garden",
    city: "Bremen",
    county: "Haralson",
    description:
      "Serving farmers and gardeners since 1964. Feed, seed, fertilizer, farm supplies, and a friendly smile. We know your name when you walk in.",
    address: "102 Alabama Avenue, Bremen, GA 30110",
    phone: "(770) 555-0108",
    website: "",
    image: "",
    featured: false,
    premium: false,
    tags: ["farm supply", "feed", "seed", "garden"],
    hours: "Mon-Fri 7am-5:30pm, Sat 7am-2pm",
  },
  {
    id: "9",
    name: "Carter's Lake Marina",
    slug: "carters-lake-marina",
    category: "Entertainment",
    city: "Cartersville",
    county: "Bartow",
    description:
      "Full-service marina on Lake Allatoona offering boat rentals, fishing supplies, bait, snacks, and boat storage. Launch your adventure here!",
    address: "5500 Marina Drive, Cartersville, GA 30121",
    phone: "(770) 555-0321",
    website: "https://carterslakemarina.com",
    image: "",
    featured: true,
    premium: true,
    tags: ["boating", "fishing", "rentals", "lake"],
    hours: "Daily 6am-8pm (seasonal)",
  },
  {
    id: "10",
    name: "Columbus Book Nook",
    slug: "columbus-book-nook",
    category: "Shopping & Retail",
    city: "Columbus",
    county: "Muscogee",
    description:
      "Independent bookstore with new, used, and rare titles. Monthly book clubs, author events, and a cozy reading nook with the best coffee in town.",
    address: "1243 Broadway, Columbus, GA 31901",
    phone: "(706) 555-0095",
    website: "https://columbusbooknook.com",
    image: "",
    featured: true,
    premium: false,
    tags: ["books", "coffee", "book club", "events"],
    hours: "Mon-Sat 9am-8pm, Sun 11am-5pm",
  },
  {
    id: "11",
    name: "Tallapoosa Antique Mall",
    slug: "tallapoosa-antique-mall",
    category: "Shopping & Retail",
    city: "Tallapoosa",
    county: "Haralson",
    description:
      "Two floors of vintage treasures! Furniture, glassware, vinyl records, vintage clothing, and collectibles from over 50 dealers under one roof.",
    address: "301 Main Street, Tallapoosa, GA 30176",
    phone: "(770) 555-0412",
    website: "",
    image: "",
    featured: false,
    premium: false,
    tags: ["antiques", "vintage", "collectibles", "furniture"],
    hours: "Wed-Sat 10am-5pm, Sun 12pm-5pm",
  },
  {
    id: "12",
    name: "Carrollton Law Group",
    slug: "carrollton-law-group",
    category: "Professional Services",
    city: "Carrollton",
    county: "Carroll",
    description:
      "Experienced attorneys serving West Georgia in family law, real estate, estate planning, and business formation. Free initial consultation.",
    address: "525 Newnan Road, Carrollton, GA 30117",
    phone: "(770) 555-0330",
    website: "https://carrolltonlaw.com",
    image: "",
    featured: false,
    premium: true,
    tags: ["legal", "attorney", "family law", "estate planning"],
    hours: "Mon-Fri 8:30am-5:30pm",
  },
  {
    id: "13",
    name: "The Garden Path Florist",
    slug: "the-garden-path-florist",
    category: "Services",
    city: "LaGrange",
    county: "Troup",
    description:
      "Beautiful floral arrangements for every occasion — weddings, birthdays, anniversaries, or just because. We deliver throughout Troup County.",
    address: "678 Vernon Road, LaGrange, GA 30240",
    phone: "(706) 555-0156",
    website: "https://thegardenpathflorist.com",
    image: "",
    featured: false,
    premium: false,
    tags: ["florist", "flowers", "weddings", "delivery"],
    hours: "Mon-Sat 9am-6pm",
  },
  {
    id: "14",
    name: "Bowdon Family Medicine",
    slug: "bowdon-family-medicine",
    category: "Healthcare",
    city: "Bowdon",
    county: "Carroll",
    description:
      "Comprehensive primary care for patients of all ages. Same-day appointments available. Dr. Emily Hayes and her team have served Bowdon for over 20 years.",
    address: "101 College Street, Bowdon, GA 30108",
    phone: "(770) 555-0387",
    website: "",
    image: "",
    featured: false,
    premium: false,
    tags: ["primary care", "family medicine", "doctor", "health"],
    hours: "Mon-Fri 8am-5pm",
  },
  {
    id: "15",
    name: "Dallas Family Restaurant",
    slug: "dallas-family-restaurant",
    category: "Restaurants & Food",
    city: "Dallas",
    county: "Paulding",
    description:
      "Home-style cooking served daily. Meat-and-three, fresh vegetables, homemade desserts, and the friendliest service in Paulding County. Breakfast served all day!",
    address: "345 US-278, Dallas, GA 30132",
    phone: "(770) 555-0294",
    website: "",
    image: "",
    featured: false,
    premium: false,
    tags: ["southern", "home cooking", "breakfast", "family"],
    hours: "Mon-Sat 6am-9pm, Sun 7am-3pm",
  },
];

// Helper functions
export function getBusinessBySlug(slug: string): Business | undefined {
  return businesses.find((b) => b.slug === slug);
}

export function getCities(): string[] {
  const unique = new Set(businesses.map((b) => b.city));
  return [...unique].sort();
}

export function getCategories(): string[] {
  const unique = new Set(businesses.map((b) => b.category));
  return [...unique].sort();
}

export function filterBusinesses(params: {
  category?: string;
  city?: string;
  search?: string;
}): Business[] {
  return businesses.filter((b) => {
    if (params.category && b.category !== params.category) return false;
    if (params.city && b.city !== params.city) return false;
    if (params.search) {
      const q = params.search.toLowerCase();
      const matchesName = b.name.toLowerCase().includes(q);
      const matchesDesc = b.description.toLowerCase().includes(q);
      const matchesTags = b.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCity = b.city.toLowerCase().includes(q);
      if (!matchesName && !matchesDesc && !matchesTags && !matchesCity)
        return false;
    }
    return true;
  });
}

export function getFeaturedBusinesses(): Business[] {
  return businesses.filter((b) => b.featured);
}

export function getPremiumBusinesses(): Business[] {
  return businesses.filter((b) => b.premium);
}
