// Site content from the La Casa Decors content brief (collected 5 December 2026).
// Reviews are summaries, not the customers' own words: replace them with the
// exact text from the Google Business profile before launch.

export const brand = {
  name: "La Casa Decors",
  shortName: "La Casa",
  tagline: "Furniture and interiors, crafted in Nepal",
  description:
    "La Casa Decors makes sofas, beds and furniture to order in Nepal and designs homes, restaurants and clinics from first sketch to installation.",
  vision:
    "Furniture that matches imported brands on quality while it supports local artisans and Nepal's economy.",
  strengths: [
    { title: "Made to your size", text: "Size, fabric and colour are chosen with you, then the piece is built in 7 to 10 days." },
    { title: "Hardwood and Sisau", text: "Frames are solid hardwood on Sisau (sheesham) legs, with seats of high-density foam wrapped in fibre." },
    { title: "Fair prices", text: "Workshop prices, without import duty and shipping from abroad." },
    { title: "Support after delivery", text: "Our own team delivers, installs and comes back if anything is not right." },
  ],
};

export const contact = {
  email: "hello@lacasadecors.com",
  whatsapp: "+9779801136644",
  whatsappDisplay: "+977 980 113 6644",
  instagram: { handle: "@lacasadecors.np", url: "https://www.instagram.com/lacasadecors.np/" },
  facebook: { handle: "lacasadecorsnepal", url: "https://www.facebook.com/lacasadecorsnepal" },
  // From the checkout page of the current site (6 December 2026).
  bank: {
    name: "NIC Asia Bank Ltd",
    accountName: "Feather Ventures Private Limited",
    accountNumber: "2494150063929002",
  },
  hours: [
    { days: "Sunday to Friday", time: "10:30 AM to 7:00 PM" },
    { days: "Saturday", time: "11:00 AM to 6:00 PM" },
  ],
  showrooms: [
    {
      city: "Kathmandu",
      address: "32 Subidhanagar, Tinkune, Kathmandu",
      // Owner to confirm: the Contact page also lists +977 9801888551.
      phones: ["+977 980 113 6644", "+977 980 188 8553"],
      map: "https://www.google.com/maps/search/?api=1&query=Subidhanagar%2C+Tinkune%2C+Kathmandu",
    },
    {
      city: "Pokhara",
      address: "05 Malepatan, Pokhara–Baglung Highway, Pokhara",
      phones: ["+977 980 188 8550", "+977 985 141 4026", "+977 970 913 9392"],
      map: "https://www.google.com/maps/search/?api=1&query=Malepatan%2C+Pokhara",
    },
  ],
};

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Interior design" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit us" },
];

export type ProjectKind = "Residential" | "Commercial" | "Hospitality" | "Exterior";

export type Project = {
  slug: string;
  /** Folder name in public/media/projects */
  folder: string;
  name: string;
  kinds: ProjectKind[];
  location?: string;
  scope: string;
  story: string;
};

export const projects: Project[] = [
  {
    slug: "khumaltar-residence",
    folder: "khumaltar-residence-lalitpur",
    name: "Khumaltar Residence",
    kinds: ["Residential"],
    location: "Khumaltar, Lalitpur",
    scope: "Full interiors over two floors",
    story:
      "A family home designed room by room: living room, lobby, guest room, bar, kitchen, dining, puja room, deck, family room, a son's room, a study and a master suite with a walk-in closet.",
  },
  {
    slug: "sanglaa-residence",
    folder: "sanglaa-residence-tarkeshwor-kathmandu",
    name: "Sanglaa Residence",
    kinds: ["Residential"],
    location: "Tarkeshwor, Kathmandu",
    scope: "Full interiors",
    story:
      "Living and dining rooms, four bedrooms, a family room and bathrooms, planned together from the first-floor layout up.",
  },
  {
    slug: "dear-skin",
    folder: "dear-skin",
    name: "Dear Skin",
    kinds: ["Commercial"],
    scope: "Full-floor clinic fit-out, 10 rooms",
    story:
      "A beauty and skin clinic in sand-toned plaster, fluted timber and pale stone, from reception and consultation rooms to the laser room and head spa.",
  },
  {
    slug: "ayla-fine-dining",
    folder: "ayla-fine-dining-restaurant",
    name: "Ayla Fine Dining",
    kinds: ["Commercial", "Hospitality"],
    scope: "Restaurant interior concept",
    story:
      "A dining room built around a backlit mandala screen, with wood, rattan and bamboo, and a floor of timber and pebbles under warm light.",
  },
  {
    slug: "bara-exterior",
    folder: "exterior-design-bara-nepal",
    name: "House in Bara",
    kinds: ["Exterior", "Residential"],
    location: "Bara",
    scope: "House exterior, 3D design",
    story:
      "White render, timber slat screens, stone and a roof terrace, shown in 3D views by day and evening.",
  },
  {
    slug: "birgunj-exterior",
    folder: "exterior-design-birgunj-nepal",
    name: "House in Birgunj",
    kinds: ["Exterior", "Residential"],
    location: "Birgunj",
    scope: "Three-storey house exterior, 3D design",
    story: "White render with brick banding, metal railings and a roof terrace.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const services = [
  { name: "Interior design", image: "/media/services/service-interior-design.jpg", example: "khumaltar-residence", text: "Whole homes planned around how each room is used, with furniture made to fit." },
  { name: "Modern design", image: "/media/services/service-modern-design.jpg", example: "sanglaa-residence", text: "Clean, calm rooms in natural materials, built to stay easy to live with." },
  { name: "Commercial design", image: "/media/services/service-commercial-design.jpg", example: "ayla-fine-dining", text: "Restaurants, clinics and offices that work for staff and feel right to guests." },
  { name: "Exterior design", image: "/media/services/service-exterior-design.jpg", example: "bara-exterior", text: "Facades, terraces and screens, shown in 3D before anything is built." },
];

export const process = [
  { title: "Site visit", text: "We measure every room and talk through how the space will be used, so doorways, storage depth and work lighting come out right." },
  { title: "Layout, samples and quote", text: "You see the layout, hold the material samples and get a written quote with no hidden extras." },
  { title: "Approval, then making", text: "Once you approve, pieces are made in our workshop or sourced, in materials chosen for Nepal's humidity and temperature swings." },
  { title: "Delivery and installation", text: "Our own team delivers and installs, unpacks, and checks every drawer, hinge and cushion." },
  { title: "Return visit", text: "We come back to fix anything that is not right." },
];

export const clients = [
  { name: "Dhulikhel Hospital", file: "dhulikhel-hospital.png" },
  { name: "Siddhartha Vilasa", file: "siddhartha-vilasa.png" },
  { name: "Naxalaya", file: "naxalaya.png" },
  { name: "Shangri-La Hospitality Group", file: "shangri-la-hospitality-group.png" },
  { name: "SASTHM", file: "sasthm.png" },
  { name: "infiCare Technologies", file: "inficare-technologies.png" },
  { name: "Anova Skin & Hair Clinic", file: "anova-skin-hair-clinic.png" },
  { name: "Everest Manla Resort", file: "everest-manla-resort.png" },
  { name: "Dear Skin", file: "dear-skin.png" },
  { name: "Lincoln International College", file: "lincoln-int-l-college.png" },
  { name: "dZi Foundation", file: "dzi-foundation.png" },
  { name: "International School of Design", file: "international-school-of-design.png" },
  { name: "The Soaltee", file: "the-soaltee.png" },
  { name: "Hyatt Regency Kathmandu", file: "hyatt-regency-kathmandu.png" },
  { name: "Jazeera Airways", file: "jazeera-airways.png" },
  { name: "MEZZE by Roadhouse", file: "mezze-by-roadhouse.png" },
];

export const reviews = [
  { name: "Ashma Sharma", text: "My custom sofa arrived on time, with regular updates along the way. I would order again." },
  { name: "Daria Trudler", text: "After six years in Nepal, the service stood out. A custom armchair at a fair price, delivered on time." },
  { name: "Raju Ram", text: "I doubted a Nepali brand at first. The quality and the after-sales service changed my mind." },
  { name: "Shreetika Bista", text: "Friendly staff, top finishing and on-time delivery." },
  { name: "Jugal Raj Shrestha", text: "The bed's finish was better than I expected. I plan to buy again." },
  { name: "Aastha Sharma", text: "Two beds and mattresses on a combo offer. Happy with the finish, and ordering online was easy." },
];
